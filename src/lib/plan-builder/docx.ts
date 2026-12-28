// The plan as a Word file. This is the only file that loads the Word library, and
// the screens import it only when someone presses the button.

import {
  AlignmentType, BorderStyle, Document, ExternalHyperlink, Footer, Header, HeadingLevel, LevelFormat, Packer, PageNumber,
  Paragraph, ShadingType, Table, TableCell, TableLayoutType, TableRow, TextRun, WidthType,
} from "docx";
import { plain, runs } from "./words";
import type { Block, PlanDoc } from "./plan";

const FONT = "Calibri";
const INK = "1A2326";
const QUIET = "525E63";
const ACCENT = "834316";
const LINE = "B9C1BE";
const HEAD_FILL = "EDF0EE";
const BLANK_FILL = "FFF2B3";

const PAGE = { width: 12240, height: 15840 };
const MARGIN = 1080;
const COMPACT_MARGIN = 720;
/** Room for a pen. */
const PEN = { height: { value: 460, rule: "atLeast" as const } };

export async function planToDocx(doc: PlanDoc): Promise<Blob> {
  return Packer.toBlob(planDocument(doc));
}

export function planDocument(doc: PlanDoc): Document {
  const margin = doc.compact ? COMPACT_MARGIN : MARGIN;
  const room = PAGE.width - margin * 2;
  const tight = !!doc.compact;
  const cellSize = tight ? 17 : 19;

  const text = (s: string, style: { size?: number; bold?: boolean; color?: string } = {}) =>
    runs(s).map((r) => new TextRun({ text: r.text, ...style, ...(r.blank ? { shading: { type: ShadingType.CLEAR, fill: BLANK_FILL, color: "auto" }, color: INK } : {}) }));

  const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (s: string, width: number, o: { head?: boolean; bold?: boolean | "first"; keepNext?: boolean } = {}) =>
    new TableCell({
      width: { size: width, type: WidthType.DXA },
      borders,
      margins: { top: tight ? 30 : 60, bottom: tight ? 30 : 60, left: 90, right: 90 },
      ...(o.head ? { shading: { type: ShadingType.CLEAR, fill: HEAD_FILL, color: "auto" } } : {}),
      children: s.split("\n").map((line, i) => new Paragraph({ keepNext: o.keepNext, spacing: { before: i ? 30 : 0, after: 0 }, children: text(line, { size: cellSize, bold: o.head || o.bold === true || (o.bold === "first" && i === 0) }) })),
    });
  /** Shares of the page as whole widths that add up to it exactly. */
  const sizes = (shares: number[]) => {
    const all = shares.reduce((x, y) => x + y, 0);
    const out = shares.map((x) => Math.floor((x / all) * room));
    out[out.length - 1] += room - out.reduce((x, y) => x + y, 0);
    return out;
  };
  const table = (shares: number[], rows: TableRow[]) =>
    new Table({ width: { size: room, type: WidthType.DXA }, columnWidths: sizes(shares), layout: TableLayoutType.FIXED, rows });
  const gap = () => new Paragraph({ spacing: { before: 0, after: tight ? 40 : 120 }, children: [] });

  let breakNext = false;
  let listNumber = 0;
  const draw = (b: Block, i: number): (Paragraph | Table)[] => {
    switch (b.kind) {
      case "heading": {
        const pageBreakBefore = breakNext;
        breakNext = false;
        return [new Paragraph({ heading: b.level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2, keepNext: true, pageBreakBefore, children: text(b.text) })];
      }
      case "text":
        return [new Paragraph({ keepNext: ["facts", "table"].includes(doc.blocks[i + 1]?.kind), children: [...(b.strong ? [new TextRun({ text: `${b.strong} `, bold: true })] : []), ...text(b.text)] })];
      case "note":
        return [new Paragraph({
          spacing: { before: 60, after: 200 },
          border: { left: { style: BorderStyle.SINGLE, size: 24, color: ACCENT, space: 10 } },
          indent: { left: 200 },
          children: text(b.text),
        })];
      case "list": {
        if (b.ordered) listNumber += 1;
        return b.items.map((i) => new Paragraph({
          numbering: b.ordered ? { reference: "steps", level: 0, instance: listNumber } : { reference: "dots", level: 0 },
          spacing: { after: 60 },
          children: text(i),
        }));
      }
      case "facts": {
        const shares = [24, 76];
        const [left, right] = sizes(shares);
        return [table(shares, b.rows.map(([k, v], n) => {
          const keepNext = n < b.rows.length - 1;
          return new TableRow({ cantSplit: true, ...(b.pen ? PEN : {}), children: [cell(k, left, { head: true, keepNext }), cell(v, right, { keepNext })] });
        })), gap()];
      }
      case "table": {
        const w = sizes(b.widths);
        const tall = b.pen || b.rows.some((r) => r.every((x) => x === ""));
        return [
          table(b.widths, [
            new TableRow({ tableHeader: true, cantSplit: true, children: b.head.map((h, i) => cell(h, w[i], { head: true, keepNext: true })) }),
            ...b.rows.map((r) => new TableRow({
              cantSplit: true,
              // Rows for writing by hand need room for a pen.
              ...(tall ? PEN : {}),
              children: r.map((x, i) => cell(x, w[i], { bold: i === 0 && x !== "" && (b.lead ? "first" : true) })),
            })),
          ]),
          // A gap at the foot of a full page would make an empty one.
          ...(doc.blocks[i + 1]?.kind === "pageBreak" ? [] : [gap()]),
        ];
      }
      case "links":
        return b.items.map((l) => new Paragraph({
          numbering: { reference: "dots", level: 0 },
          spacing: { after: 60 },
          children: [new ExternalHyperlink({ link: l.href, children: [new TextRun({ text: l.label, style: "Hyperlink" })] })],
        }));
      case "pageBreak":
        breakNext = true;
        return [];
    }
  };

  const small = (children: (string | (typeof PageNumber)[keyof typeof PageNumber])[]) =>
    new TextRun({ children, size: 16, color: QUIET });
  const level = (format: (typeof LevelFormat)[keyof typeof LevelFormat], mark: string) => ({
    level: 0, format, text: mark, alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } },
  });

  return new Document({
    title: `${doc.title}, ${plain(doc.office)}`,
    creator: "",
    lastModifiedBy: "",
    description: doc.footer,
    styles: {
      default: {
        document: { run: { font: FONT, size: tight ? 19 : 22, color: INK }, paragraph: { spacing: { after: tight ? 80 : 120, line: tight ? 250 : 276 } } },
        title: { run: { font: FONT, size: tight ? 32 : 44, bold: true, color: INK }, paragraph: { spacing: { after: 40 } } },
        heading1: { run: { font: FONT, size: 30, bold: true, color: ACCENT }, paragraph: { spacing: { before: 360, after: 120 } } },
        heading2: { run: { font: FONT, size: 24, bold: true, color: INK }, paragraph: { spacing: { before: 220, after: 80 } } },
      },
    },
    numbering: { config: [{ reference: "dots", levels: [level(LevelFormat.BULLET, "\u2022")] }, { reference: "steps", levels: [level(LevelFormat.DECIMAL, "%1.")] }] },
    sections: [{
      properties: { page: { size: PAGE, margin: { top: margin, bottom: margin, left: margin, right: margin, header: 500, footer: 500 } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [small([doc.header ?? `${plain(doc.office)}. ${doc.title}`])] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ children: doc.footer ? [small([`${doc.footer} Page `, PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES])] : [] })] }) },
      children: [
        ...(doc.letter ? [] : [
          new Paragraph({ heading: HeadingLevel.TITLE, children: text(doc.title) }),
          new Paragraph({ spacing: { after: tight ? 80 : 200 }, children: text(doc.office, { size: tight ? 22 : 28, color: QUIET }) }),
        ]),
        ...doc.blocks.flatMap(draw),
      ],
    }],
  });
}
