import Link from "next/link";
import type { Office } from "@/content/compliance/offices";
import { BODY, H3, LINK } from "./styles";

/** Office types as rows, each linked to its own page. */
export default function OfficeList({ items }: { items: Office[] }) {
  return (
    <ul className="divide-y divide-hairline border-y border-hairline">
      {items.map((o) => (
        <li key={o.id} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]">
          <h3 className={H3}>
            <Link href={o.href} className={LINK}>
              {o.name}
            </Link>
          </h3>
          <p className={BODY}>{o.looksAt}</p>
        </li>
      ))}
    </ul>
  );
}
