import { TextLink } from "@/components/compliance";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, P, Src } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "ai-for-healthcare-practices-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Don't put patient information into an AI tool unless the company behind it has signed a business associate agreement with your office and you've checked how the tool handles it. A paid account isn't the same as a signed agreement."
      sources={[G.hipaaWho, G.hipaaRisk, G.hipaaContract, G.hipaaNames, G.hipaaPsychNotes, G.hhsCloud, G.hhsVendor, G.hhsAudio, G.caMedical]}
      related={["hipaa-security-checklist-sonoma-county-healthcare", "first-day-lost-laptop-suspicious-login", "why-your-business-needs-mfa"]}
      next={{ title: "Not sure which of your tools need an agreement?" }}
      sections={[
        {
          title: "Why the agreement comes first",
          body: (
            <>
              <P>
                If HIPAA covers your office, a company that receives or stores patient information to do work for you is usually a
                “business associate.” <Cite s={G.hipaaWho} />{" "}You need a written contract with it before it gets that information.{" "}
                <Cite s={G.hipaaRisk}>45 CFR 164.308(b)</Cite>
              </P>
              <P>
                HIPAA doesn&apos;t have a special rule for AI here. HHS says the same thing about cloud services and about software
                companies that can see patient information. <Cite s={[G.hhsCloud, G.hhsVendor]} />
              </P>
              <P>
                If your office never bills or checks coverage electronically, HIPAA may not cover you.{" "}
                <Src s={G.caMedical}>California&apos;s medical privacy law</Src>{" "}covers licensed providers however they bill, so the
                same care makes sense.
              </P>
            </>
          ),
        },
        {
          title: "Taking the name out isn't enough",
          body: (
            <>
              <P>
                HIPAA lists 18 kinds of details to remove before information stops counting as tied to a person. The list includes
                visit dates, phone numbers, email addresses, record numbers and full-face photos, as well as names. And you can&apos;t
                know of another way the rest points to someone. <Cite s={G.hipaaNames}>45 CFR 164.514(b)(2)</Cite>{" "}The only
                other route is an expert who works out, in writing, that the chance of naming someone is very small.{" "}
                <Cite s={G.hipaaNames}>164.514(b)(1)</Cite>
              </P>
              <P>
                So “68-year-old, root canal on March 3, allergic to penicillin” is still a problem with no name on it, because of
                the date. A typed-up session note is harder still. Treat it as patient information and leave it out.
              </P>
            </>
          ),
        },
        {
          title: "What you can use it for now",
          body: (
            <>
              <P>These have no patient in them.</P>
              <List
                items={[
                  "A first draft of a letter that goes to everyone, such as new office hours",
                  "Making your own instructions easier to read",
                  "Job postings, checklists and training outlines",
                  "Questions about how a program or spreadsheet works",
                ]}
              />
              <P>Have someone read the result before you use it. AI tools can be wrong and sound sure.</P>
            </>
          ),
        },
        {
          title: "AI note takers and phone assistants",
          body: (
            <>
              <P>
                These handle patient information as soon as you turn them on. HHS says a company that keeps recordings or
                transcripts is doing more than carrying the call, and needs an agreement. <Cite s={G.hhsAudio} />
              </P>
              <P>Before you try one, even on a free trial, find out:</P>
              <List
                items={[
                  "Will the company sign a business associate agreement, and does it cover this feature?",
                  "Does it keep the recording, the transcript, or both? For how long?",
                  "Does it use them to train its models? Can you say no?",
                  "Which other companies does it pass them to?",
                  "Can you delete a recording, and get your notes out if you leave?",
                ]}
              />
              <P>
                California and your licensing board may have rules on recording and consent. We haven&apos;t covered those here, so ask
                your professional association or attorney.
              </P>
            </>
          ),
        },
        {
          title: "For therapists",
          body: (
            <P>
              HIPAA gives extra protection to psychotherapy notes, the ones about what was said in a session that you keep apart
              from the rest of the record. Most uses need the client&apos;s written permission. <Cite s={G.hipaaPsychNotes} />{" "}Keep
              those out of AI tools altogether, unless your attorney has told you otherwise.
            </P>
          ),
        },
        {
          title: "Where to look in your office",
          body: (
            <Named
              items={[
                { name: "Practice software", body: "New features may be on already. Ask the company what they send, where it goes, and whether your agreement covers it." },
                { name: "Email and documents", body: "An agreement for your email may not cover every AI feature or add-on. Check before you turn one on." },
                { name: "Browser add-ons", body: "Some can read the page you have open, charts included. Remove any you don't need." },
                { name: "Personal phones", body: "Staff may be using a free chat app to write replies faster. Ask, without blame, and give them something approved to use." },
              ]}
            />
          ),
        },
        {
          title: "Write it down",
          body: (
            <>
              <P>
                Add AI tools to your <TextLink href="/blog/hipaa-security-checklist-sonoma-county-healthcare">risk analysis</TextLink>{" "}
                like any other place patient information goes. Then give staff a rule short enough to remember:
              </P>
              <blockquote className="rounded-md bg-ink-2 px-5 py-5 sm:px-7 sm:py-6">
                <P>
                  Patient information goes only into tools on our approved list. If you aren&apos;t sure, ask [name] first. If something
                  goes into the wrong tool, tell [name] the same day.
                </P>
              </blockquote>
              <P>
                If that happens, write down what, where and when, and ask an attorney whether it has to be reported.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
