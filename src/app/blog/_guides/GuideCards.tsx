import Link from "next/link";
import { H3, LINK } from "@/components/compliance/styles";
import { guideBySlug } from "./library";
import { isUp } from "./posting";

/** Three guides side by side, for people who don't know where to start. */
export default function GuideCards({ slugs }: { slugs: string[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline md:grid-cols-3">
      {slugs.filter(isUp).map(guideBySlug).map((g) => (
        <li key={g.slug} className="bg-ink-0 px-5 py-6 sm:px-7 sm:py-7">
          <h3 className={H3}>
            <Link href={`/blog/${g.slug}`} className={LINK}>{g.title}</Link>
          </h3>
          <p className="mt-2 leading-relaxed text-zinc-300">{g.description}</p>
        </li>
      ))}
    </ul>
  );
}
