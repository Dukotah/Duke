import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import { HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "ai-for-professional-services-sonoma-county";
export const metadata = guideMetadata(SLUG);

const S = {
  chatgptTraining: {
    label: "OpenAI on training",
    href: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance",
  },
  chatgptKeeps: {
    label: "OpenAI on how long it keeps chats",
    href: "https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt",
  },
  chatgptBusiness: { label: "OpenAI on business accounts", href: "https://openai.com/enterprise-privacy/" },
  claudeTraining: {
    label: "Anthropic on training, personal plans",
    href: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training",
  },
  claudeKeeps: {
    label: "Anthropic on how long it keeps chats, personal plans",
    href: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data",
  },
  claudeWorkTraining: {
    label: "Anthropic on training, work plans",
    href: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training",
  },
  claudeWorkKeeps: {
    label: "Anthropic on how long it keeps chats, work plans",
    href: "https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data",
  },
  copilotHistory: {
    label: "Microsoft on Copilot activity history",
    href: "https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history",
  },
  copilotOlder: {
    label: "Microsoft on the older Copilot app",
    href: "https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot",
  },
  copilotWork: {
    label: "Microsoft on Copilot with a work account",
    href: "https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection",
  },
} as const satisfies Record<string, Source>;

const POLICY = `AI tools

We use only the AI tools on our approved list. [Name] keeps the list. It says what each tool may be used for.

We don't put client names, Social Security numbers, tax documents, account numbers or anything that could point to a client into any AI tool, unless the list says that tool is approved for client information and we have any written client consent we need.

We use AI tools only through accounts the office controls, never a personal account.

We don't use AI note takers in client meetings unless [name] has approved the tool and the client has agreed in writing first.

A person checks everything AI writes before it leaves the office.

If client information goes into the wrong tool, we tell [name] the same day.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Don&apos;t put a client&apos;s documents, name or numbers into ChatGPT, Claude, Copilot or any other AI tool until your
          office has checked and approved it for that. A paid account alone doesn&apos;t settle it, because federal tax law may also
          require the client&apos;s written consent first.
        </>
      }
      lead="For tax offices deciding what staff may type, paste or upload. Below are the tax privacy rule, what three AI companies say they do with your chats, and a short policy to copy."
      read="December 27, 2026"
      sources={[G.taxConsent, G.taxExceptions, G.irsAi, G.ftcParts, ...Object.values(S)]}
      related={[
        "is-my-wisp-good-enough",
        "client-tax-files-in-google-drive-or-dropbox",
        "wisp-training-small-tax-office",
        "how-to-fill-in-the-irs-security-plan-template",
        "turn-off-ai-in-acrobat-windows-gmail",
      ]}
      next={{ title: "See how the rest of your office looks" }}
      sections={[
        {
          title: "What the tax privacy rule says",
          body: (
            <>
              <P>
                When you paste a client&apos;s W-2 into an AI tool, you&apos;ve sent it to another company. The federal rule says a
                preparer “may not disclose or use a taxpayer&apos;s tax return information prior to obtaining a written consent from
                the taxpayer,” unless an exception applies. <Cite s={G.taxConsent}>26 CFR 301.7216-3(a)(1)</Cite>
              </P>
              <P>
                There are exceptions, including some for other preparers in the United States and for contractors who support your
                tax software. Each has its own conditions. Sending information to a preparer outside the country generally needs
                consent. <Cite s={G.taxExceptions} />
              </P>
              <P>
                The rule doesn&apos;t say whether an AI tool fits an exception, so we won&apos;t tell you that one does. Ask a tax
                attorney before you rely on one. If you need consent, have the attorney write the form. For an individual&apos;s return, it
                has to say what information is shared, who gets it and why. The client signs and dates it before anything is
                sent. <Cite s={G.taxConsent}>301.7216-3(a)(3) and (b)(1)</Cite>
              </P>
              <P>
                The IRS Office of Professional Responsibility wrote about AI in June 2026. It told practitioners to handle client
                data “using only secure, enterprise-approved AI.” It didn&apos;t name any products that meet that.{" "}
                <Cite s={G.irsAi} />
              </P>
              <H>Is it your own return, or a client&apos;s?</H>
              <P>
                The consent rule covers preparers and their clients&apos; information. Your own return is yours to share, though the
                company&apos;s terms in the next section still apply to it. Take out anyone else on it who hasn&apos;t agreed, such as
                a spouse. A return you prepare for a relative or a friend isn&apos;t your own. Treat it like any other client&apos;s.
              </P>
            </>
          ),
        },
        {
          title: "What ChatGPT, Claude and Copilot do with what you type",
          body: (
            <>
              <P>
                This is what each maker&apos;s own pages said on December 27, 2026. These pages change, so read them again before you
                approve anything. “Training” means using chats to improve the company&apos;s AI.
              </P>
              <Table
                caption="What each AI company says about training and keeping chats, by type of account"
                head={["Account", "Used for training?", "How long it's kept"]}
                body={[
                  [
                    "ChatGPT Free, Plus or Pro",
                    <>
                      It may be, unless you turn off “Improve the model for everyone” in Settings, under Data controls.{" "}
                      <Cite s={S.chatgptTraining} />
                    </>,
                    <>
                      Until you delete the chat. OpenAI then plans to erase it within 30 days, with some exceptions. Files saved
                      to the library can stay after the chat is gone. <Cite s={S.chatgptKeeps} />
                    </>,
                  ],
                  [
                    "ChatGPT Business or Enterprise",
                    <>Not by default. <Cite s={S.chatgptTraining} /></>,
                    <>
                      The office&apos;s administrator can control it. Deleted chats are removed within 30 days, with some
                      exceptions. <Cite s={S.chatgptBusiness} />
                    </>,
                  ],
                  [
                    "Claude Free, Pro or Max",
                    <>
                      If you choose to allow it. Chats flagged in a safety review may also be used.{" "}
                      <Cite s={S.claudeTraining} />
                    </>,
                    <>
                      Deleted chats are erased within 30 days. If you allowed training, a copy with identifying details removed may be
                      kept up to five years. Flagged chats may be kept up to two years. <Cite s={S.claudeKeeps} />
                    </>,
                  ],
                  [
                    "Claude for Work",
                    <>Not by default. <Cite s={S.claudeWorkTraining} /></>,
                    <>
                      Until you delete the chat. It&apos;s then erased within 30 days, with some exceptions. Flagged chats may be kept up
                      to two years.{" "}
                      <Cite s={S.claudeWorkKeeps} />
                    </>,
                  ],
                  [
                    "Copilot with a personal Microsoft account",
                    <>
                      The app updated since August 18, 2026: no, for its main AI models. <Cite s={S.copilotHistory} />{" "}
                      The older app: it may be, unless you opt out. <Cite s={S.copilotOlder} />
                    </>,
                    <>
                      It keeps a chat history that you can delete. The older app keeps chats 18 months by default.{" "}
                      <Cite s={[S.copilotHistory, S.copilotOlder]} />
                    </>,
                  ],
                  [
                    "Copilot with a work account",
                    <>No, for its main AI models. <Cite s={S.copilotWork} /></>,
                    <>
                      It applies your office&apos;s Microsoft 365 retention settings. What you can set depends on your plan. Web searches
                      it runs go to Bing, under separate terms. <Cite s={S.copilotWork} />
                    </>,
                  ],
                ]}
              />
              <P>
                The account type matters more than the brand. Check which account is signed in, because one person can have a
                personal one and a work one in the same browser.
              </P>
              <P>
                Be careful with the thumbs up and thumbs down buttons. On a personal ChatGPT account, pressing one may let OpenAI
                train on the whole conversation, even if you turned training off. <Cite s={S.chatgptTraining} />{" "}
                Claude works the same way, and that includes Claude for Work. Anthropic says it stores the whole conversation for up to
                five years and may train on it. <Cite s={[S.claudeTraining, S.claudeWorkTraining]} />
              </P>
              <P>
                Turning training off doesn&apos;t answer the consent question. The company still receives the information.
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
                  <>
                    A first draft of your security plan, with blanks where your details go.{" "}
                    <TextLink href="/blog/is-my-wisp-good-enough">How to check a plan written with AI</TextLink>
                  </>,
                ]}
              />
              <P>
                Taking the name out isn&apos;t always enough. A rare job, a small town and an exact income can still point to one
                person.
              </P>
              <P>
                A person should check the result before it goes to a client or the IRS. The IRS bulletin says that means the facts,
                the citations and the calculations. <Cite s={G.irsAi} />
              </P>
              {HEALTH && (
                <P>
                  Health offices have different rules.{" "}
                  <TextLink href="/blog/ai-for-healthcare-practices-sonoma-county">AI tools and patient information</TextLink>{" "}
                  covers those.
                </P>
              )}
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
                  { name: "Email and documents", body: "Writing help and summaries are built into many office programs now. Look in the administrator settings for a way to turn them on or off for everyone." },
                  { name: "Video meetings", body: "Note takers can join a call, record it and keep a transcript. Sometimes the guest brings one. Look at the list of people on the call, and ask for the note taker to be removed if you haven't approved it." },
                  { name: "The browser", body: "Some add-ons can read whatever page is open, including your tax software if it runs in the browser. Open the list of add-ons and remove any you don't need." },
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
                The FTC rule asks you to check the apps you use for client information, choose vendors who can protect it, and put
                that duty in the contract. We read that as covering AI tools too, though the rule never names them.{" "}
                <Cite s={G.ftcParts}>314.4(c)(4) and (f)</Cite>
              </P>
              <P>Get answers in writing to these.</P>
              <List
                items={[
                  "Is this a business account that the office controls, not someone's personal one?",
                  "Does the company use what we type to train its AI?",
                  "How long does it keep our chats and files, and can we delete them?",
                  "Which country is the information stored and read in?",
                  "Does the contract promise to protect it, and to tell us about a breach?",
                  "Can each person have their own login, with a second step?",
                  "Has a tax attorney told us whether we need client consent for this use?",
                ]}
              />
              <P>If you can&apos;t get an answer, keep client information out of it.</P>
              <Example title="A made-up office's entry on its approved list">
                <P>This three-person office is invented. It decided on one tool and one kind of work.</P>
                <P>
                  <strong className="text-white">Tool:</strong> a chat assistant on a business plan. Three logins, each with a second
                  step. The personal accounts staff used before are no longer allowed for office work.
                </P>
                <P>
                  <strong className="text-white">Approved for:</strong> drafting general letters, spreadsheet formulas and training
                  outlines.
                </P>
                <P>
                  <strong className="text-white">Not approved for:</strong> anything about a client. The company&apos;s terms say it
                  doesn&apos;t train on business chats by default. We don&apos;t have an attorney&apos;s answer on consent.
                </P>
                <P>
                  <strong className="text-white">Checked by:</strong> Ana, December 14, 2026. Terms saved in the vendor folder. Look
                  again by June 2027.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "A short policy you can copy",
          body: (
            <>
              <P>
                Change it to fit your office, add it to your security plan and cover it in{" "}
                <TextLink href="/blog/wisp-training-small-tax-office">staff training</TextLink>.
              </P>
              <CopyText title="AI policy for your security plan" text={POLICY} />
            </>
          ),
        },
        {
          title: "If client information already went in",
          body: (
            <>
              <P>
                Write down what was entered, which tool, whose account, and when. Save that note first. Then delete the chat and
                any files you uploaded, and check for a separate file library or trash folder.
              </P>
              <P>
                Then ask a tax attorney what else you need to do, and whether you have to tell the client or an agency. Don&apos;t try to fix it by asking the client to sign
                now. The consent rule says consent has to come before the information is shared.{" "}
                <Cite s={G.taxConsent}>301.7216-3(b)(1)</Cite>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
