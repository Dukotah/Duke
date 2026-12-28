import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "idme-or-logingov-tax-preparer";
export const metadata = guideMetadata(SLUG);

const S = {
  irsAccount: { label: "the IRS page on sign-in accounts", href: "https://www.irs.gov/help/creating-an-account-for-irsgov" },
  ptinAccess: { label: "the IRS answer on PTIN sign-in", href: "https://www.irs.gov/tax-professionals/ptin-top-faq-1" },
  ptinFaq: {
    label: "the IRS PTIN questions page",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
  ptinTrouble: {
    label: "the IRS PTIN troubleshooting page",
    href: "https://www.irs.gov/tax-professionals/troubleshoot-ptin-system-issues",
  },
  ptinContact: {
    label: "IRS contacts for PTIN questions",
    href: "https://www.irs.gov/tax-professionals/contact-the-return-preparer-program",
  },
  ptinPaper: {
    label: "the IRS PTIN page",
    href: "https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers",
  },
  eServices: { label: "the IRS e-Services page", href: "https://www.irs.gov/e-services" },
  taxPro: { label: "the IRS Tax Pro Account page", href: "https://www.irs.gov/tax-professionals/tax-pro-account" },
  taxProFlyer: { label: "IRS Publication 5533-A", href: "https://www.irs.gov/pub/irs-pdf/p5533a.pdf" },
  irisCode: { label: "the IRS page on the IRIS code", href: "https://www.irs.gov/tax-professionals/iris-application-for-tcc" },
  irisGuide: { label: "IRS Publication 5717", href: "https://www.irs.gov/pub/irs-pdf/p5717.pdf" },
  helpDesk: {
    label: "the IRS e-help Desk page",
    href: "https://www.irs.gov/e-file-providers/e-help-desk-for-tax-professionals",
  },
  manual: { label: "IRS manual 3.42.8", href: "https://www.irs.gov/irm/part3/irm_03-042-008" },
  practitioner: {
    label: "the IRS Practitioner Priority Service page",
    href: "https://www.irs.gov/tax-professionals/practitioner-priority-service-r",
  },
  forms: {
    label: "the IRS page on sending Forms 2848 and 8821",
    href: "https://www.irs.gov/tax-professionals/submit-forms-2848-and-8821-online",
  },
  cp303: { label: "the IRS page on notice CP303", href: "https://www.irs.gov/individuals/understanding-your-cp303-notice" },
  loginMethods: {
    label: "Login.gov on second steps",
    href: "https://www.login.gov/help/create-account/authentication-methods/",
  },
  loginLocked: {
    label: "Login.gov on locked accounts",
    href: "https://www.login.gov/help/trouble-signing-in/why-is-my-account-locked/",
  },
  loginPhone: {
    label: "Login.gov on lost phones",
    href: "https://www.login.gov/help/trouble-signing-in/how-to-sign-in/",
  },
  loginDelete: {
    label: "Login.gov on deleting an account",
    href: "https://www.login.gov/help/manage-your-account/delete-your-account/",
  },
  loginContact: { label: "Login.gov's contact page", href: "https://www.login.gov/contact/" },
  loginIrs: { label: "Login.gov on IRS error codes", href: "https://login.gov/help/specific-agencies/irs/" },
  idmeSelf: {
    label: "ID.me on what you need",
    href: "https://help.id.me/hc/en-us/articles/9198013708439-Verify-your-identity-with-IDMe-Self-Service",
  },
  idmeRecover: {
    label: "ID.me on a lost second step",
    href: "https://help.id.me/hc/en-us/articles/360017927633-IDMe-MFA-recovery-steps-if-you-lost-access-or-can-t-sign-in",
  },
  idmeSignIn: {
    label: "ID.me on sign-in trouble",
    href: "https://help.id.me/hc/en-us/articles/6482724739607-I-can-t-sign-in-to-my-IDMe-Wallet",
  },
  idmeTwo: {
    label: "ID.me on duplicate accounts",
    href: "https://help.id.me/hc/en-us/articles/1500002444141-What-to-do-if-you-have-multiple-IDMe-Wallets",
  },
  idmeWork: {
    label: "ID.me on work use",
    href: "https://help.id.me/hc/en-us/articles/21666176582807-Use-your-IDMe-Wallet-for-IRS-business-and-tax-pro-services",
  },
  idmeIris: {
    label: "ID.me on IRIS",
    href: "https://help.id.me/hc/en-us/articles/21058417779991-Log-in-to-the-IRIS-portal-with-IDMe-and-apply-for-your-TCC",
  },
} as const satisfies Record<string, Source>;

const PLAN = `IRS SIGN-INS

Each person signs in to IRS systems with their own account. Nobody shares a sign-in, a password or a code.

[Name] uses [ID.me / Login.gov] with [email address]. Second steps set up: [first method] and [spare method]. The spare is locked up, away from the first one.

[Name of second person] uses [ID.me / Login.gov] and is a [Responsible Official / Delegated User] on our IRS e-file application, with authority to [list].

Before each season, by [date], each person signs in to the PTIN system, e-Services, Tax Pro Account and IRIS, if they use it, and fixes any problem.

If someone is locked out, we go to login.gov or id.me by typing the address. We don't use phone numbers or links from ads, emails or texts.

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Most tax preparers can use either one, and you only need one. Current IRS pages accept ID.me or Login.gov for the PTIN
          system, e-Services, Tax Pro Account and IRIS. The IRS says to choose ID.me if you have an ITIN, live outside the U.S. or
          have no smartphone or tablet with a camera. If the ID.me or Login.gov screen won&apos;t let you in, that company has to help you. If you get in but
          a tool or your firm is missing, start with your firm&apos;s e-file application and the IRS e-help Desk.
        </>
      }
      lead={
        <>
          For paid preparers and the people who help them. Locked out right now? Go to{" "}
          <TextLink href="#locked-out-who-can-fix-it">who can fix it</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.irsAccount, S.ptinAccess, S.ptinFaq, S.ptinTrouble, S.ptinContact, S.ptinPaper, S.eServices, S.taxPro, S.taxProFlyer,
        S.irisCode, S.irisGuide, S.helpDesk, S.manual, S.practitioner, S.forms, S.cp303, G.formW12, G.irs3112,
        S.loginMethods, S.loginLocked, S.loginPhone, S.loginDelete, S.loginContact, S.loginIrs,
        S.idmeSelf, S.idmeRecover, S.idmeSignIn, S.idmeTwo, S.idmeWork, S.idmeIris,
      ]}
      related={[
        "who-can-open-irs-accounts-in-your-office",
        "second-step-without-a-smartphone",
        "efin-dropped-or-inactive",
        "do-you-need-a-wisp-to-renew-your-ptin",
      ]}
      next={{ title: "Check the other logins in your office" }}
      sections={[
        {
          title: "Which sign-in does each IRS tool accept?",
          body: (
            <>
              <P>
                Older advice says tax preparers must use ID.me. Some IRS documents still name only ID.me, which may be why the answers
                you find online disagree. The dates below are the ones the IRS puts on each page or form.
              </P>
              <Table
                caption="Whether each IRS tool for tax preparers accepts ID.me and Login.gov, with the date of each IRS page"
                head={["IRS tool", "What it accepts", "Older or narrower wording you may see"]}
                body={[
                  [
                    "PTIN system",
                    <>
                      Either one, if you have a Social Security number. Without one, you use a PTIN user ID and password. Page
                      dated October 29, 2026. <Cite s={S.ptinAccess} />
                    </>,
                    <>
                      A troubleshooting page dated January 29, 2026 covers only the user ID and password.{" "}
                      <Cite s={S.ptinTrouble} />{" "}
                      Form W-12, revised October 2026, mentions only ID.me in its note on changing your email.{" "}
                      <Cite s={G.formW12} />
                    </>,
                  ],
                  [
                    "e-Services, including the e-file application and transcripts",
                    <>
                      Either one. The IRS account page, dated December 14, 2026, lists e-Services. <Cite s={S.irsAccount} />{" "}
                      The e-Services page, dated November 12, 2026, names both for account questions in its chat.{" "}
                      <Cite s={S.eServices} />
                    </>,
                    <>
                      IRS Publication 3112, revised November 2026, still mentions a “Secure Access account.”{" "}
                      <Cite s={G.irs3112} />
                    </>,
                  ],
                  [
                    "Tax Pro Account",
                    <>
                      Either one. The IRS account page, dated December 14, 2026, lists it. <Cite s={S.irsAccount} />
                    </>,
                    <>
                      A flyer from June 2024 names only ID.me. <Cite s={S.taxProFlyer} />
                    </>,
                  ],
                  [
                    "IRIS, for filing 1099s",
                    <>
                      Either one. The IRS account page, dated December 14, 2026, lists it. <Cite s={S.irsAccount} />{" "}
                      You also need an IRIS code from the IRS. The page about the code, dated November 20, 2026, names both for
                      account questions in its chat.{" "}
                      <Cite s={S.irisCode} />
                    </>,
                    <>
                      The user guide, revised September 2026, names only ID.me for account questions in its chat.{" "}
                      <Cite s={S.irisGuide} />
                    </>,
                  ],
                ]}
              />
              <P>
                We read the public pages, not the screens behind each sign-in. If a screen shows only one button, go by the screen.
              </P>
            </>
          ),
        },
        {
          title: "Which one should you pick?",
          body: (
            <>
              <P>
                If you already have one that opens your IRS accounts, keep it. We found nothing from the IRS that asks you to switch.
                If you&apos;re starting fresh, use this table.
              </P>
              <Table
                caption="Which IRS sign-in to choose for each situation"
                head={["Your situation", "Pick", "Why"]}
                body={[
                  ["Your ID.me or Login.gov account already works at the IRS", "The one you have", "You only need one."],
                  [
                    "You have an ITIN, not a Social Security number",
                    "ID.me",
                    "The IRS says to. For the PTIN system, use its own user ID and password.",
                  ],
                  ["You live outside the U.S.", "ID.me", "The IRS says to."],
                  [
                    "You have no smartphone or tablet with a camera",
                    "ID.me",
                    <>
                      The IRS says to. But ID.me&apos;s own steps ask for a smartphone with a front camera, so ask its support what
                      else it will take. <Cite s={S.idmeSelf} />
                    </>,
                  ],
                  ["You want one run by the government", "Login.gov", "The U.S. government runs it. ID.me is a private company."],
                  ["None of these", "Either", "The IRS says both meet federal security standards."],
                ]}
              />
              <P>
                The IRS advice in this table is from its account page. <Cite s={S.irsAccount} />
              </P>
              <P>
                Whichever you choose, sign up with a personal email address, as the IRS page says. Pick one you&apos;ll keep, not
                a shared office inbox. ID.me lets you add a work address to the same account.{" "}
                <Cite s={S.idmeWork} />
              </P>
              <P>
                Set up two second steps on the first day, such as an app on your phone and a security key. Login.gov says
                it “cannot grant you access to your account if you get locked out and/or lose your authentication method.”{" "}
                <Cite s={S.loginMethods} />
              </P>
            </>
          ),
        },
        {
          title: "Locked out: who can fix it?",
          body: (
            <>
              <P>
                First, check that the tool is open. e-Services closes on Sundays from midnight to 4 p.m. Eastern time.{" "}
                <Cite s={S.eServices} />{" "}
                Tax Pro Account closes from 9 p.m. Saturday to 10 a.m. Sunday Eastern time. <Cite s={S.taxPro} />
              </P>
              <P>
                Then find where you get stuck. If you can&apos;t get past the ID.me or Login.gov screen, it&apos;s a sign-in problem.
                (ID.me calls your account a wallet.) If you get past it and something is missing on the IRS side, it&apos;s a role or status problem.
              </P>
              <Table
                caption="Who can fix each kind of IRS sign-in lockout for a tax preparer, and what to do first"
                head={["What you see", "Who can fix it", "What to do"]}
                body={[
                  [
                    "Login.gov says your account is locked",
                    "Time, then Login.gov",
                    <>
                      Wait 10 minutes after too many passwords or codes. Wait six hours if it happened while proving who you are.
                      Don&apos;t make a new account. <Cite s={S.loginLocked} />
                    </>,
                  ],
                  [
                    "You lost the phone for Login.gov",
                    "You",
                    <>
                      Select “Choose another security option” and use your spare. If your number moved to a new phone, codes should
                      still arrive. <Cite s={S.loginPhone} />{" "}
                      With no spare, you have to delete the account and make a new one. Deleting takes at least 24 hours.{" "}
                      <Cite s={S.loginDelete} />
                    </>,
                  ],
                  [
                    "Any other Login.gov sign-in trouble",
                    "Login.gov",
                    <>
                      Call 844-875-6446, open all day, every day. <Cite s={S.loginContact} />
                    </>,
                  ],
                  [
                    "You lost the phone for ID.me",
                    "You, then ID.me",
                    <>
                      Sign in with your email and password, then select “MFA recovery process.” After you prove who you are, you
                      have 30 minutes to set up the new second step. <Cite s={S.idmeRecover} />
                    </>,
                  ],
                  [
                    "You forgot the ID.me password, or can't open its email",
                    "ID.me",
                    <>
                      Reset a forgotten password. If you know the password but can&apos;t open the email, you may still be able to
                      sign in. <Cite s={S.idmeSignIn} />{" "}
                      If neither works, use the chat on ID.me&apos;s help pages. <Cite s={S.idmeRecover} />
                    </>,
                  ],
                  [
                    "ID.me says you already have an account",
                    "You",
                    <>
                      Sign in with the email address it hints at. ID.me allows one verified account per person.{" "}
                      <Cite s={S.idmeTwo} />
                    </>,
                  ],
                  [
                    "You can't prove who you are with one of them",
                    "That company, or the other one",
                    <>
                      The IRS says to try the other provider. <Cite s={S.irsAccount} />
                    </>,
                  ],
                  [
                    "Error 6001: your name doesn't match Social Security's records",
                    "You",
                    <>
                      You may need to update your name with ID.me or Login.gov. <Cite s={[S.irsAccount, S.loginIrs]} />
                    </>,
                  ],
                  [
                    "Error 6000: a “security condition”",
                    "Not clear",
                    <>
                      The IRS says you can&apos;t use the service for now, and to select “view your alternatives.”{" "}
                      <Cite s={S.irsAccount} />{" "}
                      We found no page that says who clears it. Ask the e-help Desk whether your account is restricted.
                    </>,
                  ],
                  [
                    "You asked the IRS to restrict your account, or it did so after a security problem",
                    "IRS e-help Desk",
                    <>
                      Call 866-255-0654. The desk&apos;s manual lets it lift some restrictions after extra identity checks.{" "}
                      <Cite s={S.manual} />
                    </>,
                  ],
                  [
                    "You're in e-Services, but your firm or a tool is missing",
                    "The person who runs your firm's e-file application, then the e-help Desk",
                    <>
                      On the page that lists your firm, try each entry. Close the browser, clear its saved data and try
                      again. <Cite s={S.manual} />{" "}
                      Then ask your firm to check that you&apos;re on its e-file application with the right authority.{" "}
                      <Cite s={G.irs3112} />{" "}
                      If only transcripts are missing, the IRS says a firm that e-files needs five accepted returns in the current
                      or prior year first. Attorneys, CPAs and enrolled agents can apply without that.{" "}
                      <Cite s={S.practitioner} />
                    </>,
                  ],
                  [
                    "You're in, but your EFIN is inactive or dropped",
                    "Your firm and the e-help Desk",
                    <>
                      A new sign-in won&apos;t change this. See{" "}
                      <TextLink href="/blog/efin-dropped-or-inactive">how to get an EFIN back</TextLink>.
                    </>,
                  ],
                  [
                    "You can't get into the PTIN system",
                    "Depends on how you sign in",
                    <>
                      If your PTIN is linked to ID.me or Login.gov, go to that company. If not, call the PTIN line at
                      877-613-7846. <Cite s={S.ptinFaq} />
                    </>,
                  ],
                  [
                    "You're in IRIS, but your code or firm is missing",
                    "IRS IRIS help desk",
                    <>
                      Call 866-937-4130. <Cite s={S.eServices} />{" "}
                      ID.me says the application for the code can take up to 72 hours to recognize a new ID.me account. <Cite s={S.idmeIris} />
                    </>,
                  ],
                ]}
              />
              <P>
                The e-help Desk is open Monday to Friday, 6:30 a.m. to 6 p.m. Central time. <Cite s={S.helpDesk} />{" "}
                The IRS Practitioner Priority Service can&apos;t help with this one. Its page says its staff “cannot resolve issues with
                Login.gov or” ID.me identity checks. <Cite s={S.practitioner} />
              </P>
            </>
          ),
        },
        {
          title: "What can you still do while you're locked out?",
          body: (
            <Named
              items={[
                {
                  name: "E-filing through your tax software",
                  body: (
                    <>
                      The IRS pages we read don&apos;t say whether a locked ID.me or Login.gov account affects this. Your software
                      has its own login. Check that recent returns came back accepted, and ask your software company before you
                      promise a client a filing date.
                    </>
                  ),
                },
                {
                  name: "Powers of attorney",
                  body: (
                    <>
                      Fax or mail Form 2848 or 8821. The IRS wants a pen and ink signature on forms sent this way, not an electronic
                      one. If you&apos;ve faxed or mailed a form, don&apos;t submit it again online. <Cite s={S.forms} />
                    </>
                  ),
                },
                {
                  name: "Transcripts and client account questions",
                  body: (
                    <>
                      Call the Practitioner Priority Service at 866-860-4259 if you have an authorization on file. To get
                      transcripts in your secure mailbox, you need your Short ID, a code shown inside e-Services. Write it down
                      while you can still sign in. If you can&apos;t pass the check, transcripts are only mailed to the address on
                      record. <Cite s={S.practitioner} />
                    </>
                  ),
                },
                {
                  name: "PTIN renewal",
                  body: (
                    <>
                      PTINs expire on December 31. <Cite s={S.ptinFaq} />{" "}
                      The PTIN line, 877-613-7846, is open on weekdays, and there&apos;s a web chat. <Cite s={S.ptinContact} />{" "}
                      Form W-12 on paper takes 6 weeks to process. <Cite s={S.ptinPaper} />
                    </>
                  ),
                },
                {
                  name: "Filing 1099s",
                  body: (
                    <>
                      Ask the IRIS help desk or your 1099 software company what your options are before the due date, while there&apos;s
                      still time to use them.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "What if you have both?",
          body: (
            <>
              <P>
                That&apos;s fine. The IRS says you need only one, and that a Login.gov account you haven&apos;t used at the IRS may need
                your identity checked again. <Cite s={S.irsAccount} />
              </P>
              <P>
                Pick one for daily use and write down which it is. We couldn&apos;t find an IRS page that says whether your PTIN
                account, linked CAF number and e-Services roles all show up when you switch to the other. If you want to
                switch, try it in a quiet month, open each tool, and keep the old account until everything works.
              </P>
            </>
          ),
        },
        {
          title: "How do you spot fake account recovery help?",
          body: (
            <>
              <P>
                People who are locked out search for a phone number in a hurry, and an ad or a fake page can be the first thing they find.
                Type login.gov, id.me or irs.gov into the browser yourself and start from there.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">They ask for your password or a code.</strong>{" "}The IRS says it will never ask
                    for your username, password or security code by phone, notice, email or text. <Cite s={S.cp303} />
                  </>,
                  <>
                    <strong className="text-white">They offer to get in for you.</strong>{" "}Login.gov says it can&apos;t sign in,
                    create, delete or manage your account on your behalf. <Cite s={S.loginContact} />
                  </>,
                  <>
                    <strong className="text-white">They want a fee, a gift card or control of your computer.</strong>{" "}Hang up. That&apos;s
                    our advice for any caller you didn&apos;t reach yourself.
                  </>,
                ]}
              />
              <H>If you already gave someone a password or code</H>
              <Numbered
                items={[
                  {
                    title: "Cut them off",
                    body: (
                      <p>
                        If they&apos;re connected to your computer, unplug it from the internet and stop using it. Follow{" "}
                        <TextLink href="/blog/call-from-tax-software-support">the first ten minutes after a fake support call</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Change the password from another device",
                    body: (
                      <p>
                        Change your email password too. Then remove any phone number, email address or second step you didn&apos;t add.
                        If your password no longer works, contact ID.me or Login.gov.
                      </p>
                    ),
                  },
                  {
                    title: "Call the e-help Desk at 866-255-0654",
                    body: (
                      <p>
                        Say your sign-in was stolen. The desk can restrict the account if you ask. <Cite s={S.manual} />
                      </p>
                    ),
                  },
                  {
                    title: "Find out whether client information was opened",
                    body: (
                      <p>
                        If it may have been, use{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>. Some of those
                        deadlines are short.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                An IRS notice called CP303 means your details were used to open an IRS online service. If it wasn&apos;t you, call the
                number on the notice right away. <Cite s={S.cp303} />
              </P>
            </>
          ),
        },
        {
          title: "How do you avoid a lockout in the middle of the season?",
          body: (
            <>
              <P>
                Give a second person their own access. Lending your sign-in isn&apos;t a backup. The IRS manual calls using someone
                else&apos;s login a security violation, and says a login is personal and doesn&apos;t belong to the company.{" "}
                <Cite s={S.manual} />
              </P>
              <P>
                Your firm&apos;s e-file application lists its Principals, such as an owner, and its Responsible Officials. Either can add
                a Delegated User and choose what that person may do. The IRS says it should be someone in the firm or with a business
                relationship to it. You must remove them when they leave the firm or no longer need the access.{" "}
                <Cite s={G.irs3112} />
              </P>
              <P>
                If you work alone, your backup is a second way to sign in. Keep a spare security key somewhere safe outside your bag.
                Once a year, before the season, sign in to every IRS tool you use.
              </P>
              <P>
                Then put it in your written security plan. If you don&apos;t have one, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>. Here&apos;s wording to fill in.
              </P>
              <CopyText title="IRS sign-ins, for your plan" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}
