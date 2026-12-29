import { TextLink } from "@/components/compliance";
import { H3 } from "@/components/compliance/styles";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "is-my-wisp-good-enough";
export const metadata = guideMetadata(SLUG);

const S = {
  practiceOffice: {
    label: "IRS Office of Professional Responsibility, Issue 2026-22",
    href: "https://www.irs.gov/pub/opr-taxpros/issue-number-2026-22-how-to-be-a-careful-wisper.pdf",
  },
  chatTruth: {
    label: "OpenAI's page on whether ChatGPT tells the truth",
    href: "https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth",
  },
  chatTraining: {
    label: "OpenAI's page on how it uses your data",
    href: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance",
  },
} as const satisfies Record<string, Source>;

/** The ten questions. `size` says whether any of it drops away under 5,000 people. */
const questions: { q: string; test: React.ReactNode; cite: string; size: string }[] = [
  {
    q: "Does it name one real person who is in charge?",
    test: (
      <>
        Look for a name, not only a job title. In a one-person office it can be you. If it&apos;s someone from an outside
        company, the plan should also name a senior person in your office who oversees them.{" "}
        <TextLink href="/blog/who-can-be-the-qualified-individual">Who can hold the job</TextLink>.
      </>
    ),
    cite: "314.4(a)",
    size: "Applies at any size.",
  },
  {
    q: "Does it list the places your client information really is?",
    test: "Walk around with the plan in your hand. Check for the phone that gets client email, the backup drive, the old laptop in the closet and the paper files.",
    cite: "314.4(c)(2)",
    size: "Applies at any size.",
  },
  {
    q: "Are the risks yours?",
    test: "“Hackers” could be anyone's risk. “Our seasonal helper takes a laptop home” is yours. Each risk needs a protection, and a view on whether that protection is enough.",
    cite: "314.4(b)",
    size: "Under 5,000 people, you still have to think this through, but the rule doesn't make you write it down.",
  },
  {
    q: "Does it say who can open client files, and how they sign in?",
    test: "Each person should reach only what their work needs. Every login should need a second step, such as a code from a phone. The one way around that is something about as strong, or stronger, that the person in charge has approved in writing.",
    cite: "314.4(c)(1) and (c)(5)",
    size: "Applies at any size.",
  },
  {
    q: "Is client information encrypted where you keep it and when you send it?",
    test: "Encrypted means nobody can read it without the key or password. If the plan says “all devices,” open the settings on each one and look. If you truly can't encrypt something, the person in charge has to approve another protection that works.",
    cite: "314.4(c)(3)",
    size: "Applies at any size.",
  },
  {
    q: "Does it name the outside companies and programs that hold client files?",
    test: "Your tax software, email, portal and IT help belong here. For each one, can you find the contract or terms that promise to protect the information, and the date you last checked?",
    cite: "314.4(f) and (c)(4)",
    size: "Applies at any size.",
  },
  {
    q: "Does it say how long you keep old files, and how you destroy them?",
    test: "The limit is two years after you last used the information for that client, unless you need it for business, a law says to keep it, or it can't reasonably be separated out. If you keep files longer, we suggest writing the reason in the plan.",
    cite: "314.4(c)(6)",
    size: "Applies at any size.",
  },
  {
    q: "Does it say who checks that all this is working, and when?",
    test: (
      <>
        Look for a name and a day, such as “the owner checks on the first Monday of each month.” The checks should cover who
        has been signing in and whether your protections are still on.{" "}
        <TextLink href="/blog/wisp-log-and-records-to-keep">A filled-in month of checks</TextLink>.
      </>
    ),
    cite: "314.4(c)(8) and (d)",
    size: "Under 5,000 people, constant monitoring or yearly break-in tests drop away. Regular checks of your own don't.",
  },
  {
    q: "Does it cover training, and what happens when something changes?",
    test: (
      <>
        It should say how people learn the rules, and what you check before you add a new computer or program. If you&apos;ve
        changed software or hired someone since you wrote it, see whether the plan noticed. We have guides to{" "}
        <TextLink href="/blog/wisp-training-small-tax-office">training</TextLink>{" "}and{" "}
        <TextLink href="/blog/how-often-to-update-your-wisp">updates</TextLink>.
      </>
    ),
    cite: "314.4(e), (c)(7) and (g)",
    size: "Applies at any size.",
  },
  {
    q: "Does it say what you'd do if someone got in?",
    test: (
      <>
        Look for who you&apos;d tell, how soon, and phone numbers that work. If someone gets unencrypted information on 500 or
        more people without permission, you have to tell the FTC as soon as possible, and no later than 30 days after you find
        out. Encrypted information counts too if they got the key. If you e-file individual returns, you also have to tell the IRS as
        soon as possible, and no later than the next business day after you confirm it, whatever the number of people.{" "}
        <Cite s={[G.safeguardsRule, G.irs1345]} />
      </>
    ),
    cite: "314.4(j) and (h)",
    size: "Under 5,000 people, the full written incident plan drops away. The duties to tell the FTC and the IRS don't.",
  },
];

/** One line of the made-up draft. `cut` is the false part. */
const draft: { keep?: string; cut?: string; why: React.ReactNode }[] = [
  {
    cut: "The Chief Information Security Officer reports to the Security Committee each quarter.",
    why: "There's no such officer and no committee. There's Morgan.",
  },
  {
    keep: "Client information is stored",
    cut: "on secure servers behind an enterprise firewall, monitored around the clock.",
    why: "The office has no server and nobody watching. The files are on two laptops and in the tax software.",
  },
  {
    cut: "All devices use full disk encryption.",
    why: "Morgan's laptop does. Jo's doesn't.",
  },
  {
    keep: "A second step is required for",
    cut: "every login.",
    why: "It's off for Jo's email.",
  },
  {
    cut: "Our IT provider reviews access logs daily.",
    why: "There's no IT provider. Nobody has ever opened the sign-in history.",
  },
  {
    cut: "All employees complete security training every quarter.",
    why: "Jo has had none.",
  },
  {
    cut: "Client files are permanently deleted after two years, as federal law requires.",
    why: (
      <>
        Morgan keeps files longer, and the rule has exceptions the draft left out. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
      </>
    ),
  },
  {
    cut: "An outside firm performs a penetration test each year, as 16 CFR 314.4(d)(2) requires of every business.",
    why: (
      <>
        It has never happened. That paragraph doesn&apos;t apply to an office with fewer than 5,000 people on file.{" "}
        <Cite s={G.ftcExempt} />
      </>
    ),
  },
  {
    cut: "We will report any breach to the IRS within 72 hours under 16 CFR 314.9.",
    why: (
      <>
        There is no section 314.9. This part of the rule ends at 314.6. <Cite s={G.safeguardsRule} />{" "}The IRS
        deadline for offices that e-file individual returns is the next business day after they confirm it.{" "}
        <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
      </>
    ),
  },
  {
    keep: "Paper files are kept in a locked cabinet.",
    why: "True, so it stays.",
  },
  {
    cut: "This plan meets all federal and state requirements.",
    why: "Nobody has checked that, and a sentence can't make it so.",
  },
];

const AFTER = `Who is in charge: [Morgan Sample], the owner, is the Qualified Individual. That's the person responsible for this plan.

Where client information is: [Morgan's laptop, Jo's laptop, the tax software, two work email accounts and one locked cabinet]. [We have no server.] We hold information on about [900] people, counted on [December 20, 2026].

Encryption: [Morgan's laptop] is encrypted. Checked [December 20, 2026]. [Jo's laptop] is not. See "Not yet."

Second step at sign-in: on for [both laptops, both tax software logins and Morgan's email]. Off for [Jo's email]. See "Not yet."

Checks: starting [January 4, 2027], on the first [Monday] of each month, [Morgan] looks at the sign-in history for the tax software and email, and checks that encryption, updates and second steps are still on. [Morgan] writes down the date and what turned up.

Training: [Jo] will be trained before starting work each season, and will sign and date a sheet. See "Not yet."

Old files: we keep each client's file for [four years after we file the return], because [we answer IRS letters and fix past returns for clients]. Each [May] we shred paper and delete files that are past that date.

Testing: we hold information on fewer than 5,000 people, so 16 CFR 314.4(d)(2) doesn't apply to us. We don't buy a yearly penetration test. The monthly check is how we test our own protections.

If someone gets in: [Morgan] tells the IRS Stakeholder Liaison as soon as possible, and no later than the next business day after confirming it. If they got information on 500 or more people, and it was unencrypted or they also got the key, [Morgan] tells the FTC as soon as possible, and no later than 30 days after finding out. [Morgan] also calls [insurance company and phone] and [attorney and phone], and checks which state notices are due.

Paper: files are kept in a locked cabinet. [Morgan] has the only key.

Not yet, as of [December 27, 2026]
1. [Jo's laptop isn't encrypted.] Until then: [it stays switched off in the locked cabinet]. Who: [Morgan]. Finish by: [January 8, 2027].
2. [Jo's email has no second step.] Until then: [the account is blocked from signing in]. Who: [Morgan]. Finish by: [January 8, 2027].
3. [Jo hasn't been trained.] Until then: [Jo doesn't open client files]. Who: [Morgan]. Finish by: [January 29, 2027].

Signed: [Morgan Sample]
Date: [December 27, 2026]`;

const PROMPT = `Help me draft a short written security plan for a small tax office. Use plain words.

Don't state anything about my office as a fact. Wherever a sentence needs a name, a device, a program, a number, a date or a schedule, write [blank] and add a question I should answer.

Don't say that we already do something. Don't mention staff, committees, servers or IT companies unless they're in a question.

If you mention a rule, give the section number so I can look it up. Don't say that the plan meets any law.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It can be. The FTC rule doesn&apos;t set a page count or ask who typed it. What matters is that the plan covers each
          part of the rule that applies to your office, and that every line is true today.
        </>
      }
      lead={
        <>
          For tax preparers who already have a plan and aren&apos;t sure about it. Get a printed copy and a pen. There are ten
          questions, then an AI-style draft with its false lines struck out.
        </>
      }
      sources={[
        G.ftcWritten, G.ftcParts, G.ftcExempt, G.safeguardsRule, G.irsTemplate, S.practiceOffice, G.irsAi,
        G.irs1345, G.taxConsent, S.chatTruth, S.chatTraining,
      ]}
      read="December 27, 2026"
      related={[
        "wisp-example-one-person-tax-office",
        "how-often-to-update-your-wisp",
        "how-to-fill-in-the-irs-security-plan-template",
        "who-can-ask-to-see-your-wisp",
      ]}
      next={{ title: "Find out what your plan is missing" }}
      sections={[
        {
          title: "A short plan can be fine",
          body: (
            <>
              <P>
                The rule asks for a plan &ldquo;written in one or more readily accessible parts&rdquo; that fits &ldquo;your size
                and complexity.&rdquo; You also have to &ldquo;develop, implement, and maintain&rdquo; it, which means doing what
                it says. <Cite s={G.ftcWritten} />
              </P>
              <P>
                The IRS says a person working alone &ldquo;can use a more abbreviated and simplified plan than a 10-partner
                accounting firm.&rdquo; <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>{" "}The IRS Office of Professional Responsibility says a plan
                &ldquo;should be updated as business or technology changes dictate.&rdquo; <Cite s={S.practiceOffice} />
              </P>
              <P>
                We think one page is probably too tight, because the rule has a lot of parts to cover. But the plan can point to other
                pages, such as a device list or a training sheet. If you&apos;re not sure you need a plan at all, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is, and who has to have one</TextLink>.
              </P>
              <H>Mark every sentence first</H>
              <P>Read the whole plan once with a pen, and put one of these beside each sentence.</P>
              <Named
                items={[
                  { name: "T for true", body: "You do this today, and you could show someone." },
                  { name: "N for not yet", body: "You should do this, or mean to, but it isn't happening." },
                  { name: "X for not us", body: "It describes some other office. Cross it out." },
                ]}
              />
            </>
          ),
        },
        {
          title: "Ten questions to ask your plan",
          body: (
            <>
              <P>
                These cover the main parts of the rule, not every word of it. Answer from the page, not from memory. If you do something but the plan doesn&apos;t say so, that&apos;s a no for
                now. Under each question is the paragraph it comes from, and what changes if you hold information on fewer than
                5,000 people. Count past clients too. The rule doesn&apos;t say whether spouses and dependents count, so we&apos;d include
                them to be careful.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count</TextLink>.
              </P>
              <Numbered
                items={questions.map(({ q, test, cite, size }) => ({
                  title: q,
                  body: (
                    <>
                      <p>{test}</p>
                      <p className="text-[0.9375rem] text-zinc-400">
                        <TextLink href={G.ftcParts.href}>{cite}</TextLink>. {size}
                      </p>
                    </>
                  ),
                }))}
              />
            </>
          ),
        },
        {
          title: "What a small office can cross off",
          body: (
            <>
              <P>
                With fewer than 5,000 people on file, these four paragraphs don&apos;t apply. <Cite s={G.ftcExempt} />{" "}If your
                plan promises them anyway, you can take the promise out, unless an insurer or a contract asks for it.
              </P>
              <Table
                caption="What drops away under 5,000 people, and what stays"
                head={["Drops away", "Still required"]}
                body={[
                  ["A written risk assessment, (b)(1)", "Thinking through your risks, and doing it again from time to time, (b) and (b)(2)"],
                  ["Constant monitoring, or yearly break-in tests with security scans every six months, (d)(2)", "Regularly testing or checking your own protections, (d)(1)"],
                  ["A written incident response plan, (h)", "Telling the FTC about a breach of 500 people or more, (j). State laws are separate"],
                  ["A written report to the owner or board each year, (i)", "A named person in charge, (a)"],
                ]}
              />
              <P>
                We&apos;d still keep a page of risks and a page of phone numbers. They&apos;re short, and you&apos;ll be glad of the
                second one on a bad day. At 5,000 people or more, all four apply, so your plan needs them.
              </P>
            </>
          ),
        },
        {
          title: "If the answer is no",
          body: (
            <>
              <P>There&apos;s no passing score. Sort each no into one of these.</P>
              <Table
                caption="What to do with each kind of gap"
                head={["What you found", "What to do"]}
                body={[
                  ["You do it, but the plan doesn't say so", "Write it in today."],
                  ["The plan says it, but you don't do it, and the rule asks for it", "Start doing it. Until then, move the line to a “not yet” list with a name and a date."],
                  ["The plan says it, but you don't do it, and nothing asks for it", "Delete it, or write what you really do."],
                  ["The plan doesn't say it and you don't do it", "Check the rule. If it applies to you, put it on the “not yet” list."],
                ]}
              />
              <P>
                A &ldquo;not yet&rdquo; list keeps the plan honest, but it doesn&apos;t excuse a gap in something the rule requires.
                We suggest starting with second steps on logins and encryption.
              </P>
            </>
          ),
        },
        {
          title: "What AI drafts well, and what it makes up",
          body: (
            <>
              <P>
                A chat tool can give you headings, explain a term and turn a clumsy paragraph into a clear one. It can&apos;t look
                in your closet. When it doesn&apos;t know something about your office, it may fill the space with something that
                sounds right.
              </P>
              <P>
                OpenAI, which makes ChatGPT, has a list of things the tool can get wrong. One is &ldquo;Fabricated quotes, studies,
                citations or references to non-existent sources.&rdquo; It also says ChatGPT might sound confident when it&apos;s
                wrong. <Cite s={S.chatTruth} />{" "}The IRS
                Office of Professional Responsibility tells tax professionals to treat AI text as a draft and check the citations.{" "}
                <Cite s={G.irsAi} />
              </P>
              <P>Be suspicious of these in any draft, including one from a template or a friend.</P>
              <List
                items={[
                  "People you don't have, such as a security officer, a committee or an IT team",
                  "Equipment you don't have, such as servers and enterprise firewalls",
                  "The words all, every, always and never",
                  "Schedules nobody keeps, such as daily, weekly or quarterly",
                  <>Section numbers. Look up each one in <Src s={G.safeguardsRule}>the rule itself</Src></>,
                  "Any sentence saying the plan meets the law",
                ]}
              />
            </>
          ),
        },
        {
          title: "A marked-up draft, before and after",
          body: (
            <>
              <Example title="Sample Tax Office, a made-up office">
                <P>
                  Morgan Sample owns it. Jo Specimen helps from February to April. They e-file individual returns. They have two laptops, tax software, two email
                  accounts and a locked cabinet. About 900 people are on file. There&apos;s no server and no IT company.
                </P>
                <P>
                  The people, the dates and the draft are all invented. We wrote the draft ourselves to show the kinds of lines to
                  look for. It didn&apos;t come from a particular AI tool.
                </P>
              </Example>
              <H>Before: Morgan&apos;s draft, with the false parts struck out</H>
              <ol className="divide-y divide-hairline border-y border-hairline">
                {draft.map((d, i) => (
                  <li key={i} className="py-4">
                    <p className={H3}>
                      {d.keep}
                      {d.keep && d.cut && " "}
                      {d.cut && (
                        <>
                          <span className="sr-only">Struck out: </span>
                          <del className="font-normal text-zinc-400 decoration-copper decoration-2">{d.cut}</del>
                          <span className="sr-only"> End of struck out part.</span>
                        </>
                      )}
                    </p>
                    <p className="mt-1.5 max-w-[65ch] text-[1.0625rem] leading-relaxed text-zinc-300">{d.why}</p>
                  </li>
                ))}
              </ol>
              <H>After: the same parts, true on the day Morgan signs</H>
              <P>
                Everything in [brackets] is Morgan&apos;s. The words outside them are promises too, so change those if you do
                something different. This covers only the lines in the draft above, so it isn&apos;t a whole plan. For every
                part, see{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">a filled-in plan for a one-person office</TextLink>.
              </P>
              <CopyText title="The corrected lines" text={AFTER} />
              <P>
                The new version admits three problems, and it&apos;s more use to Morgan than the first one. It says what to fix, who
                will do it and by when.
              </P>
            </>
          ),
        },
        {
          title: "What to keep out of the chat box",
          body: (
            <>
              <P>
                You don&apos;t need to give an AI tool anything private to get a draft. Leave these out, and fill them in yourself
                afterward.
              </P>
              <List
                items={[
                  <>
                    Client names, numbers, papers or stories. Federal tax law limits who you can share them with, and you
                    generally need the client&apos;s written consent unless an exception fits. <Cite s={G.taxConsent} />
                  </>,
                  "Passwords, recovery keys and login codes.",
                  "Your device list, the names of your programs and your “not yet” list. Together they tell a thief where to start.",
                ]}
              />
              <P>
                The same IRS office puts it this way: &ldquo;Never upload sensitive data to unsecured sites.&rdquo;{" "}
                <Cite s={G.irsAi} />{" "}On personal ChatGPT accounts, OpenAI says it may use what you type to train its models
                unless you turn that off. <Cite s={S.chatTraining} />
              </P>
              <P>
                Here&apos;s a request that has nothing private in it. It asks for blanks where a tool might otherwise guess. Check
                the result anyway, because the tool may not follow every instruction.
              </P>
              <CopyText title="A request to paste into an AI tool" text={PROMPT} />
              <P>
                If you&apos;ve already pasted a password, change it now. If it was client information,{" "}
                <TextLink href="/blog/ai-for-professional-services-sonoma-county">our AI guide</TextLink>{" "}has the first steps.
              </P>
            </>
          ),
        },
        {
          title: "When you've finished",
          body: (
            <>
              <List
                items={[
                  <>
                    Sign and date it. The FTC rule doesn&apos;t mention a signature, but the IRS sample plan has a place for one, and
                    the date shows which version you&apos;re using. <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite>
                  </>,
                  <>
                    Keep a copy away from the office, and give staff one they can read. The IRS suggests both.{" "}
                    <Cite s={G.irsTemplate}>Page 3</Cite>
                  </>,
                  <>
                    Put the next review on the calendar. The IRS sample says at least once a year.{" "}
                    <Cite s={G.irsTemplate}>Page 5</Cite>{" "}The rule says to update the plan when something important changes.{" "}
                    <Cite s={G.ftcParts}>314.4(g)</Cite>
                  </>,
                  "Keep the old version, with the date you replaced it. That's our suggestion.",
                ]}
              />
              <P>
                We found nothing in the rule or the IRS sample that tells you to send your plan to the FTC or the IRS. Someone may still ask to see it, including{" "}
                <TextLink href="/blog/irs-visit-tax-office-security-plan">an IRS e-file visitor</TextLink>.
              </P>
              <H>Who can tell you it passes?</H>
              <P>
                We can&apos;t. The FTC rule doesn&apos;t set up any approval, score or seal for a plan. We can point out gaps and
                lines that don&apos;t match your office. If you need to know whether your plan meets the law, ask an attorney.
                Be careful with anyone who promises that it does.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
