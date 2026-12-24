// An example of the page an office keeps. It is a picture of the work product,
// so it must stay honest: labeled as an example, no office name, no score.

import { TextLink } from "./links";

type Item = { name: string; proof: string; open?: boolean };

const items: Item[] = [
  { name: "Person in charge", proof: "Named in the plan" },
  { name: "Second step on email", proof: "In place, record saved" },
  { name: "Laptops encrypted", proof: "In place, record saved" },
  { name: "Old accounts shut off", proof: "List reviewed" },
  { name: "Staff training", proof: "Sign-offs saved" },
  { name: "Backup tested", proof: "Not yet, date set", open: true },
];

export default function PlanSheet() {
  return (
    <figure className="w-full max-w-md lg:justify-self-end">
      <div className="rounded-sm border border-hairline border-t-4 border-t-copper bg-ink-1 px-5 py-6 sm:px-7">
        <p className="font-[family-name:var(--font-body)] text-xl font-medium text-white">Written security plan</p>
        <p className="mt-1 text-sm text-zinc-400">What is in place, and what isn&apos;t yet</p>
        <dl className="mt-5 divide-y divide-hairline border-t border-hairline text-[0.9375rem]">
          {items.map((i) => (
            <div key={i.name} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
              <dt className="font-medium text-white">{i.name}</dt>
              <dd className={i.open ? "font-medium text-copper-bright" : "text-zinc-400"}>{i.proof}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-3 text-sm text-zinc-400">
        An example of the list in a plan. Yours describes your office.{" "}
        <TextLink href="/sample-plan">See a full sample</TextLink>
      </figcaption>
    </figure>
  );
}
