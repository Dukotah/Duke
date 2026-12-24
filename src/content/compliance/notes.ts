// The "your office stays responsible" note, once for each kind of office.
// Every page that mentions a rule carries one of these.

import type { OfficeKind } from "./offices";

export type Note = { title: string; body: string };

const notLegal =
  "Hiring us doesn't move the duty to us. This page is general information, not legal advice, and we're not attorneys. For how the rule applies to your office, ask one.";

const ftcAndIrs =
  "Copper Bay Tech is a private business. We don't work for the IRS or the FTC, and neither has reviewed or approved this page or our services.";

export const responsibilityNotes: Record<OfficeKind | "all", Note> = {
  tax: { title: "Your firm stays responsible", body: `${notLegal} ${ftcAndIrs}` },
  mortgage: {
    title: "Your firm stays responsible",
    body: `${notLegal} Copper Bay Tech is a private business. We don't work for the FTC, and it hasn't reviewed or approved this page or our services.`,
  },
  health: {
    title: "Your office stays responsible",
    body: `${notLegal} Copper Bay Tech is a private business. We don't work for the Department of Health and Human Services, and it hasn't reviewed or approved this page or our services.`,
  },
  all: {
    title: "Your office stays responsible",
    body: `${notLegal} Copper Bay Tech is a private business. We don't work for any government agency, and none has reviewed or approved this page or our services.`,
  },
};
