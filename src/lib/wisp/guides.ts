import type { Question } from "./questions";

/**
 * The guide that goes further on an item, shown beside its steps. Titles are
 * written out so the guide library stays out of this page's scripts.
 * wisp.test.ts checks them against it.
 */
export const GUIDE_FOR: Partial<Record<Question["id"], { slug: string; title: string }>> = {
  plan: { slug: "how-to-fill-in-the-irs-security-plan-template", title: "How to fill in the free IRS security plan template" },
  inventory: { slug: "tax-office-risk-assessment-example", title: "A risk assessment example for a small tax office" },
  second_step: { slug: "mfa-for-tax-preparers-which-logins", title: "Which logins in a tax office need a second step?" },
  access: { slug: "seasonal-staff-logins-tax-season", title: "Seasonal staff logins: before, during and after tax season" },
  encryption: { slug: "can-clients-email-tax-documents", title: "Can clients email you their tax documents?" },
  vendors: { slug: "does-tax-software-cover-your-wisp", title: "Does your tax software cover your WISP?" },
  ai_tools: { slug: "ai-for-professional-services-sonoma-county", title: "Is it safe to put client tax documents into ChatGPT, Claude or Copilot?" },
  breach_contacts: { slug: "tax-office-data-breach-who-to-tell", title: "Tax office data breach: who to tell, and by when" },
  written_risk: { slug: "tax-office-risk-assessment-example", title: "A risk assessment example for a small tax office" },
  incident_plan: { slug: "first-day-lost-laptop-suspicious-login", title: "Lost laptop or strange login: what to do on the first day" },
};
