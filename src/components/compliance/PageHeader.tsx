import { H1, LEAD, SMALL, WIDTH } from "./styles";
import { ButtonRow } from "./links";

/** The top of a page. The only h1. `aside` sits beside it on wide screens. */
export default function PageHeader({
  title,
  lead,
  actions,
  note,
  aside,
}: {
  title: React.ReactNode;
  lead: React.ReactNode;
  /** ButtonLinks. One `main`, at most one `second`. */
  actions?: React.ReactNode;
  /** One small line under the buttons. */
  note?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <header className="border-b border-hairline">
      <div
        className={`${WIDTH} py-12 sm:py-16 ${
          aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:py-20" : ""
        }`}
      >
        <div className="max-w-3xl">
          <h1 className={H1}>{title}</h1>
          <p className={`${LEAD} mt-6`}>{lead}</p>
          {actions && <div className="mt-8"><ButtonRow>{actions}</ButtonRow></div>}
          {note && <p className={`${SMALL} mt-4 max-w-[58ch]`}>{note}</p>}
        </div>
        {aside}
      </div>
    </header>
  );
}
