// Questions that fit every kind of office. Pages add their own beside these.

import { PHONE, VISIT_AREA } from "./contact";
import { TAX_ONLY } from "./open";

/** `a` is plain text, because the same words go into the page's structured data. */
export type QA = { q: string; a: string };

const ownSelf = {
  q: "Can we do this ourselves?",
  a: "Yes. Plenty of the work is lists and settings. If you only have a couple of open items, doing them yourself may well cost you less than hiring us.",
};

export const sharedQuestions = {
  ownSelf: {
    ...ownSelf,
    a: `${ownSelf.a} The free check shows you which ones they are. ${
      TAX_ONLY ? "You can do it online, or by phone with us." : "It's online for tax offices, and by phone for everyone else."
    }`,
  },
  /** For health and mortgage pages. The online check only covers tax offices. */
  ownSelfByPhone: { ...ownSelf, a: `${ownSelf.a} Call and we'll go through the list with you, free.` },
  itPerson: {
    q: "We already have an IT person. Do we need you?",
    a: "Maybe not. Ask them if they have written a security plan for your office and keep it current. If they have, and the office does what it says, you may not need us. If it isn't their thing, we can write it and work alongside them.",
  },
  responsible: {
    q: "If we hire you, are you responsible for our security?",
    a: "No. Your office stays responsible. We do the work with you and leave you the plan and the records.",
  },
  realBusiness: {
    q: "How do we know you're a real business?",
    a: `You're right to ask. Look up Copper Bay Tech yourself and call the number you find. Ours is ${PHONE}. We won't ask you for a password or a client's name.`,
  },
  where: {
    q: "Where do you work?",
    a: `${VISIT_AREA} Copper Bay Tech is based in Santa Rosa.`,
  },
} as const satisfies Record<string, QA>;
