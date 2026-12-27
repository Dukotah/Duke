import { H2, H3, LEAD, WIDTH } from "./styles";

/**
 * One part of a page: the heading on the left, the content on the right, and
 * stacked on phones. `tint` gives it a quiet background. Use it to group, not
 * on every other section. `wide` puts the heading on top and gives the content
 * the full width, for things read side by side, such as prices.
 */
export default function Section({
  id,
  title,
  lead,
  tint = false,
  wide = false,
  children,
}: {
  id?: string;
  title: string;
  /** A sentence or two, above the content. */
  lead?: React.ReactNode;
  tint?: boolean;
  wide?: boolean;
  children?: React.ReactNode;
}) {
  const intro = lead && <div className={`${LEAD} space-y-4`}>{lead}</div>;
  return (
    <section id={id} className={`border-b border-hairline ${tint ? "bg-ink-1" : ""}`}>
      {wide ? (
        <div className={`${WIDTH} py-14 sm:py-[4.5rem]`}>
          <h2 className={H2}>{title}</h2>
          {intro && <div className="mt-4">{intro}</div>}
          <div className="mt-8 space-y-8 sm:mt-10">{children}</div>
        </div>
      ) : (
        <div className={`${WIDTH} grid gap-x-16 gap-y-6 py-14 sm:py-[4.5rem] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
          {/* Stays in view beside a long section, so the left side isn't blank. */}
          <h2 className={`${H2} lg:sticky lg:top-24 lg:self-start`}>{title}</h2>
          <div className="min-w-0 space-y-8">
            {intro}
            {children}
          </div>
        </div>
      )}
    </section>
  );
}

/** A smaller heading inside a Section, with its content. */
export function SubSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-6">
      <h3 className={`${H3} mb-3`}>{title}</h3>
      {children}
    </div>
  );
}
