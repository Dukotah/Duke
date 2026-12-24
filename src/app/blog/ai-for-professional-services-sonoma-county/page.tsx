import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, Named, P } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "ai-for-professional-services-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Until your office has checked and approved a tool, don't put client names, numbers or documents into it. That covers chat assistants, meeting note takers and browser add-ons. You can still use AI for plenty of work that has no client in it."
      sources={[G.taxConsent, G.taxExceptions, G.irsAi, G.ftcParts]}
      related={["how-to-fill-in-the-irs-security-plan-template", "seasonal-staff-logins-tax-season", "how-to-choose-an-it-company-sonoma-county"]}
      next={{ title: "See how the rest of your office looks" }}
      sections={[
        {
          title: "Why it matters",
          body: (
            <>
              <P>
                When you paste a client&apos;s W-2 into an AI tool, you&apos;ve sent it to another company. Federal tax law has a rule
                about that. A preparer may not disclose or use a client&apos;s tax return information without written consent, unless
                an exception applies. <Cite s={G.taxConsent} />
              </P>
              <P>
                There are exceptions, including some for other preparers in the United States and for contractors who support
                your tax software. Sending information outside the country generally needs consent.{" "}
                <Cite s={G.taxExceptions} />
              </P>
              <P>
                Whether a certain AI tool fits an exception isn&apos;t settled, so we won&apos;t tell you that one does. Ask a tax
                attorney before you rely on it.
              </P>
              <P>
                The IRS Office of Professional Responsibility wrote about AI in June 2026. It told practitioners to handle client
                data “using only secure, enterprise-approved AI,” and to check everything the tool produces.{" "}
                <Cite s={G.irsAi} />
              </P>
            </>
          ),
        },
        {
          title: "What you can use it for now",
          body: (
            <>
              <P>None of these need client information.</P>
              <List
                items={[
                  "A first draft of a letter that goes to every client, such as a document request",
                  "Rewriting your own paragraph so it's easier to read",
                  "Help with a spreadsheet formula, using made-up numbers",
                  "An outline for staff training",
                  "A plain explanation of a tax topic, which you then check against the source",
                ]}
              />
              <P>
                Taking the name out isn&apos;t always enough. A rare job, a small town and an exact income can still point to one
                person.
              </P>
            </>
          ),
        },
        {
          title: "Where AI may already be running",
          body: (
            <>
              <P>Ask your staff what they use, and make it clear nobody is in trouble. Then look in these places.</P>
              <Named
                items={[
                  { name: "Email and documents", body: "Writing help and summaries are built into many office programs now. An administrator can usually turn them on or off for everyone." },
                  { name: "Video meetings", body: "Note takers can join a call, record it and keep a transcript. Sometimes the guest brings one." },
                  { name: "The browser", body: "Some add-ons can read whatever page is open, including your tax software if it runs in the browser." },
                  { name: "Your tax software", body: "New features may send documents to be read. Ask the company what goes where." },
                ]}
              />
            </>
          ),
        },
        {
          title: "How to approve a tool",
          body: (
            <>
              <P>
                The FTC rule already asks you to check the apps you use for client information, choose vendors who can protect
                it, and put that duty in the contract. That covers AI tools too, though the rule never names them.{" "}
                <Cite s={G.ftcParts}>314.4(c)(4) and (f)</Cite>
              </P>
              <P>Get answers in writing to these.</P>
              <List
                items={[
                  "Is this a business account that the office controls, not someone's personal one?",
                  "Does the company use what we type to train its models?",
                  "How long does it keep our files, and can we delete them?",
                  "Which country is the information stored and read in?",
                  "Does the contract promise to protect it, and to tell us about a breach?",
                  "Can each person have their own login, with a second step?",
                ]}
              />
              <P>If you can&apos;t get an answer, that&apos;s your answer. Keep client information out of it.</P>
            </>
          ),
        },
        {
          title: "Check the work",
          body: (
            <P>
              AI tools make things up, and they sound just as sure when they do. The IRS bulletin says relying on AI alone isn&apos;t
              enough, and that facts, citations and calculations need to be verified. A person should read anything before it
              goes to a client or the IRS. <Cite s={G.irsAi} />
            </P>
          ),
        },
        {
          title: "A short policy you can copy",
          body: (
            <>
              <P>Change it to fit your office, add it to your security plan and have everyone sign it.</P>
              <blockquote className="space-y-3 rounded-md bg-ink-2 px-5 py-5 sm:px-7 sm:py-6">
                <P>We use only the AI tools on our approved list. The list is kept by [name].</P>
                <P>
                  We don&apos;t put client names, Social Security numbers, tax documents, account numbers or anything that could
                  point to a client into any other tool.
                </P>
                <P>We don&apos;t use AI note takers in client meetings unless [name] has approved the tool and the client has agreed.</P>
                <P>A person checks everything AI writes before it leaves the office.</P>
                <P>If client information goes into the wrong tool, we tell [name] the same day.</P>
              </blockquote>
              <H>If it has already happened</H>
              <P>
                Write down what was entered, which tool, whose account and when. Delete the chat if the tool lets you, after you&apos;ve
                saved that note. Then ask a tax attorney whether you need to do anything else.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
