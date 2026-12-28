import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "is-this-caller-really-your-client";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcCallerId: {
    label: "the FTC on fake caller ID",
    href: "https://consumer.ftc.gov/blog/2016/05/scammers-can-fake-caller-id-info",
  },
  ftcVoice: {
    label: "the FTC on copied voices",
    href: "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes",
  },
  fbiVoice: { label: "the FBI on fake voice messages", href: "https://www.ic3.gov/PSA/2025/PSA251219" },
  fbiSim: { label: "the FBI on stolen phone numbers", href: "https://www.ic3.gov/PSA/2022/PSA220208" },
  irsReady: { label: "the IRS list of what callers should have ready", href: "https://www.irs.gov/help/let-us-help-you" },
  irsManual: { label: "IRS manual 21.1.3", href: "https://www.irs.gov/irm/part21/irm_21-001-003" },
  nistProofing: { label: "NIST SP 800-63A", href: "https://pages.nist.gov/800-63-4/sp800-63a.html" },
  taxInfo: { label: "26 CFR 301.7216-1", href: "https://www.ecfr.gov/current/title-26/section-301.7216-1" },
} as const satisfies Record<string, Source>;

const CARD = `WHO IS CALLING? CHECK BEFORE YOU ANSWER

LEVEL 1: ANYONE CAN BE TOLD
- Our hours, address, website and fax number
- What papers people usually bring
- How to become a client
- "I can take a message."
Don't say whether a person is our client.

LEVEL 2: ONLY AFTER WE CALL BACK
- Whether a return is started, finished, filed or accepted
- Refund, balance due, or anything else on a return
- Which papers we have or still need
- A new phone number, email or mailing address
- A portal password reset, or a new phone for portal codes
- A copy of a return, through the portal or picked up with photo ID
- A new bank account. Also get the code word, or have the client come in.

How to call back:
1. Take the name and the request. Don't fill in any blanks for the caller.
2. Hang up.
3. Open the client's file. Dial the number that was there before today.
4. Ask for the client by name. Ask for the code word, if we have one.
5. Ask, "Did you just call us? What did you need?"
6. Help them, then write it in the log.

LEVEL 3: NEVER BY PHONE, EVEN AFTER A CALL BACK
- We don't read out a full Social Security number, bank account number or IP PIN.
- We don't give or take passwords or sign-in codes.
- We don't send a return to an email address we were given on the call.
- We don't tell a relative or friend about a client without the client's signed permission.
Use the portal or an office visit instead.

CALLER IN A HURRY, ANGRY, OR SAYS DON'T CALL BACK?
Stop. Give the call to [name].`;

const WORDS = `TO ANYONE WHO ASKS ABOUT A RETURN
"I can't talk about anyone's return on a call that comes in. If we have a file under that name, I'll call the number in it now. If that number has changed, tell me and I'll explain what we do next."

IF THEY ASK, "WHAT NUMBER DO YOU HAVE?"
"I can't read that out."

IF THEY SAY THERE'S NO TIME
"I understand. The call back takes a couple of minutes, and we do it with everyone."

WHEN YOU CALL BACK
"Hello, this is [your name] from [office]. May I speak with [client]? We had a call a few minutes ago. Was that you? If you'd rather check that this is really us, hang up and call the office number you already have. Then we'll call you back again."

IF YOU GET VOICEMAIL, OR SOMEONE ELSE ANSWERS
"This is [your name] from [office]. Please ask [client] to call us at the number they already have for us."
Don't mention a return, a refund or a missing paper.

TO A RELATIVE OR FRIEND
"I can't say whether someone is a client here. I can take your name, your number and a message."`;

const LETTER = `Dear [client],

On [date] someone asked us to change the phone number in your file. We haven't changed it.

If it was you, please bring your photo ID to our office at [address], or call [office phone number] and read us this one-time code: [code]. We may ask for another check too.

If it wasn't you, please call us right away.

[Name], [office]`;

const PLAN = `CHECKING WHO IS ON THE PHONE

We don't share or change client information on a call that comes in. We hang up and call the client at a number that was in the file before the request. Caller ID, a familiar voice, a birth date and a Social Security number don't replace the call back.

If the number on file doesn't work, we use the new-number steps. A new bank account also needs the client's code word or an office visit. We don't change a bank account in the same call as a phone number.

A relative, friend or lender gets no client information unless the client has signed and dated a permission that names them.

The phone card is kept at [place]. Calls are logged in [place]. New staff practice the card before they answer the phone. [Name] handles any call that doesn't fit.

Approved by [name] on [date].`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Hang up and call the client at a phone number that was in their file before this call. Don&apos;t share or change
          anything until you&apos;ve done that. Caller ID, a familiar voice, a birth date and a Social Security number don&apos;t
          prove who is calling.
        </>
      }
      lead={
        <>
          For whoever answers the phone at a tax office. Print the card below and keep it by each phone. It sorts requests into
          three levels, so nobody has to decide on the spot.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.irsTemplate, G.taxConsent, G.taxExceptions, S.taxInfo, S.ftcCallerId, S.ftcVoice, S.fbiVoice, S.fbiSim,
        S.irsReady, S.irsManual, S.nistProofing,
      ]}
      related={[
        "fake-client-email-changed-refund-account",
        "call-from-tax-software-support",
        "new-client-email-scam-tax-preparer",
        "tax-office-computer-rules-for-staff",
      ]}
      next={{ title: "See what else your plan should cover" }}
      sections={[
        {
          title: "The phone card: what you can say, and when to call back",
          body: (
            <>
              <P>
                The three levels are our suggestion. Change them to fit your office, then make sure everyone uses the same card.
              </P>
              <CopyText title="Phone card for the front desk" text={CARD} />
              <P>
                Call back even if the caller ID matches the file. Callers can fake the number you see.{" "}
                <Cite s={S.ftcCallerId} />{" "}
                Do it even if you know the voice. The FBI says a voice copied by a computer can sound &quot;nearly
                identical&quot; to a real contact. <Cite s={S.fbiVoice} />{" "}
                The FTC&apos;s advice to families is the same: don&apos;t trust the voice, and call the person at a number you
                know is theirs. <Cite s={S.ftcVoice} />
              </P>
              <P>
                A call back is strong, but it can fail. Thieves sometimes trick a phone company into moving a person&apos;s number to
                the thief&apos;s phone. <Cite s={S.fbiSim} />{" "}
                So for a new bank account, use a code word or an office visit as well. If anything about the call seems off,
                stop and ask the client to come in.
              </P>
            </>
          ),
        },
        {
          title: "What to say without sounding rude",
          body: (
            <>
              <P>
                Say that you do this with everyone, so the caller doesn&apos;t feel singled out. Our estimate is two to three minutes per
                call.
              </P>
              <CopyText title="Words to use on the phone" text={WORDS} />
            </>
          ),
        },
        {
          title: "Which security questions can a thief answer?",
          body: (
            <>
              <P>
                Nearly all the usual ones. The IRS tells its own callers to have Social Security numbers, birth dates, filing
                status and last year&apos;s return ready. <Cite s={S.irsReady} />{" "}
                Someone who stole a client&apos;s tax papers may have every one of those.
              </P>
              <Table
                caption="Questions that do not prove a caller is your client, and who else may know the answer"
                head={["Weak question", "Who else may know the answer"]}
                body={[
                  ["Full or last four digits of the Social Security number", "Anyone with a stolen W-2, tax return or data from an old breach. Family members too."],
                  ["Date of birth", "Family, friends, and anyone who has seen a license or a birthday post."],
                  ["Home address", "Almost anyone. It's on mail and in public records."],
                  ["Employer's name", "Anyone with a W-2, a pay stub or a look at the client's online profile."],
                  ["Spouse's or children's names", "Anyone who knows the family or has seen a return."],
                  ["Last year's refund or income", "Anyone with a copy of the return, including an ex-spouse."],
                  ["Mother's maiden name, first school or first pet", "Relatives and old friends. Some answers are posted online."],
                  ["\"What's your email address?\"", "Anyone who has ever written to them, or broken into the account."],
                ]}
              />
              <P>
                These questions can help you open the right file. They can&apos;t tell you who is speaking. The federal
                standard for online identity checks says that checking a person by what they know about themselves &quot;SHALL NOT be used for identity
                verification.&quot; <Cite s={S.nistProofing} />{" "}
                It was written for federal government services, so it isn&apos;t a rule for your office. We think the same
                caution makes sense on the phone.
              </P>
              <P>
                Don&apos;t help the caller with the answers. &quot;Are you still on Oak Street?&quot; hands over an address. The IRS manual
                tells its own phone staff: &quot;Do not confirm or deny any taxpayer information until authentication has been
                successfully completed.&quot; <Cite s={S.irsManual} />
              </P>
            </>
          ),
        },
        {
          title: "How to set up a code word with each client",
          body: (
            <>
              <P>
                A code word is a word you and the client agree on ahead of time. Use it along with the call back. It helps most
                when several people share a phone, or when the client has lost theirs.
              </P>
              <List
                items={[
                  "Set it in person, or on a call you made to the number on file. Don't set it by email.",
                  "Let the client pick something that isn't in their tax papers or online. Two unrelated words work well.",
                  "Give each spouse their own.",
                  "Keep it in one protected spot in the client's file, where only staff who answer calls can see it.",
                  "Ask, \"What's your code word?\" Never give a hint or say how close a guess was.",
                  "If they forgot it, finish the call back and set a new one at their next visit. Don't treat the call as checked for a bank change.",
                  "Change it if it was sent by email or said to someone you now doubt.",
                ]}
              />
            </>
          ),
        },
        {
          title: "What if the client's phone number has changed?",
          body: (
            <>
              <P>
                Clients do get new numbers. A thief will also say the number is new, because that gets around the call back. Leave
                the old number in the file and work down this list until one step succeeds.
              </P>
              <Numbered
                items={[
                  {
                    title: "Try the old number anyway",
                    body: <p>If the client answers, ask whether they just called. If they didn&apos;t, you&apos;ve caught a fake.</p>,
                  },
                  {
                    title: "Try another contact that was already in the file",
                    body: (
                      <p>
                        Use a work or home number, or a spouse who filed jointly with them. If someone else answers, leave only a
                        request to call the office. This step succeeds only when you speak to the client on a number that was already
                        in the file. An email to the address on file is a weaker check, because a thief may be reading it. Don&apos;t
                        count an email reply as proof.
                      </p>
                    ),
                  },
                  {
                    title: "Ask them to come in with photo ID",
                    body: (
                      <p>
                        This is the best answer when the phone number is gone. Compare the face with the ID, and the name and
                        birth date with your file. You can write down that you saw the ID without{" "}
                        <TextLink href="/blog/keep-copies-of-client-id">keeping a copy</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "If they can't come in, mail a code",
                    body: (
                      <p>
                        This is our suggestion too. Send the letter below to the mailing address that was already in the file. Make up a
                        new code each time, and don&apos;t use one that opens any account. A caller who reads it to you has seen the
                        letter. Someone in the same home could have opened it, so ask for the code word too. If you never set one,
                        have the owner decide what else to check.
                      </p>
                    ),
                  },
                  {
                    title: "Then change the number, and write down how you checked",
                    body: (
                      <p>
                        Mark the old number &quot;old&quot; with the date. Don&apos;t delete it. We suggest not using a number you
                        just added to approve a new bank account. Ask for an office visit for that.
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Letter to the address already on file" text={LETTER} />
              <P>
                If the phone, address and email all changed at once, don&apos;t accept any of them by phone. Wait for an office
                visit. If the client lives too far away, stop and have the owner decide on a check that uses something you had
                before the call.
              </P>
            </>
          ),
        },
        {
          title: "What if they want to change a bank account or address?",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "New bank account",
                    body: (
                      <>
                        Call back first, and get the code word or have them come in. Then have the client read the new numbers to
                        you. Don&apos;t read them out yourself. Keep the
                        old account in place until you&apos;ve finished. Our{" "}
                        <TextLink href="/blog/fake-client-email-changed-refund-account">bank change card</TextLink>{" "}
                        has every step, and covers what to do if a fake change already went through.
                      </>
                    ),
                  },
                  {
                    name: "New mailing address",
                    body: "Call back first. Then send a short note to the old address and the old email saying the address was changed, without printing the new one. If the client didn't ask for it, they have a chance to tell you.",
                  },
                  {
                    name: "New email, or a portal reset",
                    body: "Treat this like a request for the whole file, because the portal may hold every return. Call back, then send the reset only to the email already on file. If the email is changing too, use the new-number steps.",
                  },
                  {
                    name: "A copy of a return",
                    body: "Call back, then put it in the client's existing portal account or have them pick it up with ID. Don't send it to an address given on the call.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What if a relative is calling for the client?",
          body: (
            <>
              <P>
                Take a message. Don&apos;t say whether the person is your client. Then call the client at the number on file and
                ask if they want you to talk to that relative. If they do, get their signed permission first.
              </P>
              <P>
                Federal tax privacy rules say that, unless an exception applies, a preparer &quot;may not disclose or use a
                taxpayer&apos;s tax return information prior to obtaining a written consent from the taxpayer.&quot;{" "}
                <Cite s={G.taxConsent}>26 CFR 301.7216-3(a)</Cite>{" "}
                That information includes a name or address given to you for a return, and the IRS notice that a return was accepted or rejected.{" "}
                <Cite s={S.taxInfo}>301.7216-1(b)(3)</Cite>
              </P>
              <P>
                The client has to sign and date the consent. It must name you, the client and the person who will get the
                information, and say what will be shared and why. <Cite s={G.taxConsent}>301.7216-3(a)(3)</Cite>{" "}
                There are more requirements for individual returns, so have an attorney look over your form. A lender who
                calls gets the same answer as a relative.
              </P>
              <H>Spouses, and clients who have died or can&apos;t manage their affairs</H>
              <P>
                If a couple files jointly, check the spouse who calls the same way, at that spouse&apos;s own number on file.
                The rules have an exception for some information you need when you prepare a related person&apos;s return. They have
                another for a &quot;duly appointed fiduciary,&quot; meaning someone formally put in charge of the client&apos;s
                affairs, after a client dies or becomes incompetent.{" "}
                <Cite s={G.taxExceptions}>301.7216-2(e) and (j)</Cite>{" "}
                Each has conditions. If a couple is separating, or someone says they now act for the client, share nothing on the
                call. Ask for the papers and check with an attorney.
              </P>
            </>
          ),
        },
        {
          title: "What a filled-in call log looks like",
          body: (
            <>
              <P>
                This office and these callers are made up. Write enough to show what you did. Leave out Social Security numbers,
                full account numbers and code words.
              </P>
              <Table
                caption="Sample call log for a made-up tax office, showing what callers asked for, how staff checked, and the result"
                head={["Date and caller's stated name", "Asked for", "How we checked", "Result"]}
                body={[
                  [
                    "Mar. 3, 9:20 a.m. R. Sample",
                    "Is my return filed?",
                    "Hung up. Called the cell number on file since 2024. R. Sample answered and had just called.",
                    "Told her it was accepted. Dana",
                  ],
                  [
                    "Mar. 3, 11:05 a.m. T. Example",
                    "Email last year's return to a new address",
                    "Called the home number on file. T. Example hadn't called us.",
                    "Refused. Told the owner. Put a warning note on the file. Dana",
                  ],
                  [
                    "Mar. 4, 2:15 p.m. Said she was the daughter of P. Placeholder",
                    "How much does Dad owe?",
                    "No signed permission in the file.",
                    "Didn't say if he's a client. Took a message. Asked P. Placeholder, at his number on file, what he wants. Lee",
                  ],
                  [
                    "Mar. 5, 10:40 a.m. M. Madeup",
                    "New cell number and new refund account",
                    "The old number is out of service. No other number on file.",
                    "Changed nothing. Asked for a visit with ID. Dana",
                  ],
                  [
                    "Mar. 6, 3:30 p.m. M. Madeup, at the office",
                    "Same request",
                    "Saw a driver's license. Face, name and birth date matched. Bank numbers read from a voided check.",
                    "Changed both. Old number kept and marked old. Dana",
                  ],
                ]}
              />
              <P>
                Log each Level 2 request, each refusal and each call that felt wrong. Skip calls about your hours. Keep the
                log where you keep client files, because it has client names in it.
              </P>
            </>
          ),
        },
        {
          title: "What if you already told a caller something?",
          body: (
            <>
              <Numbered
                items={[
                  { title: "Tell the owner now", body: <p>Write down the time, the number shown, what was asked, and exactly what you said or changed.</p> },
                  {
                    title: "Call the client at the number that was there before",
                    body: <p>If it really was them, you&apos;re done. If it wasn&apos;t, tell them plainly what the caller got.</p>,
                  },
                  {
                    title: "Undo any change",
                    body: (
                      <p>
                        Put back the old phone, email, address and bank account. If the portal was reset, lock that login. If a
                        return has gone out with the wrong account, go to{" "}
                        <TextLink href="/blog/fake-client-email-changed-refund-account">the refund steps</TextLink>{" "}
                        now.
                      </p>
                    ),
                  },
                  {
                    title: "Work out who else has to be told",
                    body: (
                      <p>
                        Use{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">our list of who to tell, and by when</TextLink>.
                        Some deadlines are short. Ask an attorney which laws apply.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Does any rule say how to check a caller?",
          body: (
            <>
              <P>
                No, not step by step. The FTC Safeguards Rule, which covers tax preparers, says to &quot;authenticate and permit
                access only to authorized users.&quot; Authenticate means check that people are who they say they are. Customers may
                reach only &quot;their own information.&quot; The rule also requires security training for staff. <Cite s={G.ftcParts}>16 CFR 314.4(c)(1) and (e)</Cite>{" "}
                It doesn&apos;t mention call backs or code words. Those are our suggestions.
              </P>
              <P>
                The IRS sample security plan gives staff this advice: &quot;Never respond to unsolicited phone calls that ask for
                sensitive personal or business information.&quot; <Cite s={G.irsTemplate} />{" "}
                Calling the client back yourself is a workable way to follow it.
              </P>
              <P>
                Put your phone steps in{" "}
                <TextLink href="/blog/what-is-a-wisp">your written security plan</TextLink>. Change this paragraph until it
                matches what you really do.
              </P>
              <CopyText title="Phone calls: a paragraph for your plan" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}
