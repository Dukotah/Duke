import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "password-protect-tax-return-pdf";
export const metadata = guideMetadata(SLUG);

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const ULTRATAX = "https://www.thomsonreuters.com/en-us/help/ultratax-cs";

const S = {
  drake: {
    label: "Drake's manual for tax year 2025",
    href: "https://www.drakesoftware.com/sharedassets/manuals/draketaxusersmanual.pdf",
  },
  lacerte: {
    label: "Intuit on emailing locked PDFs from Lacerte",
    href: `${INTUIT}/print-file/creating-e-mailing-password-protected-pdfs-clients/L3GaI3Dpm_US_en_US`,
  },
  lacerteDefault: {
    label: "Intuit on Lacerte's PDF passwords",
    href: `${INTUIT}/print-file/password-protect-pdfs-lacerte/L3DDnuqEy_US_en_US`,
  },
  proseries: {
    label: "Intuit on ProSeries Professional's PDF passwords",
    href: `${INTUIT}/print-file/create-password-protected-pdf-proseries/L447koWwK_US_en_US`,
  },
  proseriesEmail: {
    label: "Intuit on emailing locked PDFs from ProSeries Professional",
    href: `${INTUIT}/email-reports/email-tax-return-password-protected-pdf-using/L4B8nhGdz_US_en_US`,
  },
  proconnect: {
    label: "Intuit on emailing a PDF from ProConnect Tax",
    href: `${INTUIT}/print-file/email-pdf-copy-tax-return-prepared-proconnect-tax/L53wFGEzM_US_en_US`,
  },
  ultratax: {
    label: "Thomson Reuters on UltraTax CS PDF passwords",
    href: `${ULTRATAX}/organizer/setup/select-a-password-for-pdf-organizers`,
  },
  ultrataxSend: {
    label: "Thomson Reuters on emailing returns from UltraTax CS",
    href: `${ULTRATAX}/printing/send-tax-returns-to-clients-by-email.html`,
  },
  ultrataxEdit: {
    label: "Thomson Reuters on the password for editing",
    href: `${ULTRATAX}/printing/password-for-modifying-pdfs`,
  },
} as const satisfies Record<string, Source>;

const EMAIL = `Subject: Your tax return copy

Hi [first name],

Your copy of your [year] tax return is attached. The file is locked with a password.

I'll call you at the number we have on file to give you the password. If you'd rather call us, use the office number you already have.

Please don't reply with the password or your Social Security number. Once the file opens, save it somewhere safe.

[Your name]
[Office name]`;

const CALL = `Hi [first name], this is [your name] at [office name]. I emailed you a locked copy of your tax return.

[If you don't know their voice, check who you're talking to before you go on.]

Do you have a pen? The password is [word], [word], [word], [word]. [Say which letters are capitals, and what goes between the words.]

Please try it while I'm on the phone. Keep the password somewhere other than your email. If you lose it, call us.`;

const PLAN = `Sending tax returns to clients

We send clients their returns through [portal name], on paper, or as a locked PDF.

When we email a PDF, it needs a password to open. We choose a different password for each client. It is at least four random words. We don't make it from a Social Security number, name, birth date, address or ZIP code.

We give the password by phone, using the number in the client's file. We never put the password, or a hint about it, in an email.

We keep the passwords in [password manager]. Before we send a file, we check the email address and check that the file asks for its password.

[Name] approved this method on [date]. [Name] approves any exception in writing.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It can protect the file if the password is hard to guess and you give it to the client some way other than email.
          The federal rule doesn&apos;t say whether that&apos;s enough. Some tax programs build the
          password from the client&apos;s Social Security number, name or ZIP code. Replace that password
          if your program lets you, or send the return another way.
        </>
      }
      lead={
        <>
          For tax preparers who email clients a copy of the finished return. Below is what five tax programs use as the
          password, whether you can change it, and what to say to the client.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.irs4557, G.irsTemplate, G.ftcParts, G.safeguardsWho, G.nistPasswords, G.taxConsent,
        S.drake, S.lacerte, S.lacerteDefault, S.proseries, S.proseriesEmail, S.proconnect,
        S.ultratax, S.ultrataxSend, S.ultrataxEdit,
      ]}
      related={[
        "can-clients-email-tax-documents",
        "tax-office-password-rules",
        "tax-office-data-breach-who-to-tell",
        "hide-efin-ptin-on-client-copy",
        "send-encrypted-email-outlook-gmail",
      ]}
      next={{ title: "See how the rest of your office is doing" }}
      sections={[
        {
          title: "What the IRS and the FTC say",
          body: (
            <>
              <P>
                IRS advice allows a locked file: “Send only password-protected and encrypted documents if you must share files
                with clients via email”. It also suggests a secure file transfer service instead of email.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 10</Cite>
              </P>
              <P>
                The IRS sample security plan covers how to share the password. It says passwords “MUST be communicated to the
                receiving party via a method other than what is used to send the data”, such as a phone call or text message.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 11</Cite>
              </P>
              <P>
                The FTC Safeguards Rule is the federal rule that applies here. It tells tax offices to encrypt client information they
                send over outside networks. Encrypt means scramble, so only someone with the key can read it. If that isn&apos;t
                workable, the person in charge of your security plan can approve another protection that works.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </P>
              <P>
                The rule doesn&apos;t say whether a PDF password is enough, or how strong it must be. Where it defines
                the kind of breach that can need reporting, it counts scrambled information as unscrambled if the wrong person
                got to the key.{" "}
                <Cite s={G.safeguardsWho}>314.2(m)</Cite>{" "}
                For a locked PDF, we read the password as the key. So a password sitting in the same mailbox as the file
                protects very little.
              </P>
            </>
          ),
        },
        {
          title: "The password your tax program uses",
          body: (
            <>
              <P>
                This comes from each maker&apos;s own help pages, read on December 27, 2026. Your version may differ, so check
                your settings.
              </P>
              <Table
                caption="Default PDF password in five tax programs, and whether you can change it"
                head={["Program", "What the password is made of", "Can you change it?"]}
                body={[
                  [
                    "Drake Tax",
                    <>
                      First four letters of the last name, or of the business name, plus the last five digits of the Social
                      Security number or EIN. <Cite s={S.drake}>2025 manual, page 172</Cite>
                    </>,
                    <>
                      Yes. An administrator can pick another pattern under Setup, Options, Administrative Options. You can
                      also type a new password in the Email Return box.
                    </>,
                  ],
                  [
                    "Lacerte",
                    <>
                      Last four digits of the Social Security number or EIN, plus the five-digit ZIP code.{" "}
                      <Cite s={S.lacerteDefault}>Intuit</Cite>
                    </>,
                    <>
                      Only to use one of those two parts instead of both, which makes it weaker. Intuit answers “No” to using
                      a different method. <Cite s={S.lacerte}>Intuit</Cite>
                    </>,
                  ],
                  [
                    "ProSeries Professional",
                    <>
                      The whole Social Security number or EIN, then the city, then the five-digit ZIP code.{" "}
                      <Cite s={S.proseries}>Intuit</Cite>
                    </>,
                    <>
                      No. Intuit says it “can&apos;t be changed from within ProSeries.”
                    </>,
                  ],
                  [
                    "ProConnect Tax",
                    <>
                      None. The PDF comes out unlocked, and Intuit recommends encrypting it before you email it.{" "}
                      <Cite s={S.proconnect}>Intuit</Cite>
                    </>,
                    "You add your own password with another program. Intuit's page uses Adobe Acrobat Standard.",
                  ],
                  [
                    "UltraTax CS",
                    <>
                      The pages we read don&apos;t name a default. Your office picks a pattern under Setup, Client
                      Communications, Password. <Cite s={S.ultratax}>Thomson Reuters</Cite>
                    </>,
                    "Yes. You can type a different one for each client in the PDF Password column. Do it before you make the PDF.",
                  ],
                ]}
              />
              <P>
                If yours isn&apos;t listed, ask its support line three things. What is the PDF password made of? Can I type my
                own for each client? Does your email to the client explain how to work it out?
              </P>
              <H>Read the email your program writes</H>
              <P>
                The third question matters. Lacerte&apos;s sample email tells the client the password is the “Last 4 digits of
                your social security number and 5 digit Zipcode”. <Cite s={S.lacerte}>Intuit</Cite>{" "}
                The ProSeries email also explains how to work out the password. <Cite s={S.proseriesEmail}>Intuit</Cite>{" "}
                Thomson Reuters recommends default settings that have UltraTax CS explain the password too.{" "}
                <Cite s={S.ultrataxSend}>Thomson Reuters</Cite>
              </P>
              <P>
                If the email gives the recipe, anyone who gets into the client&apos;s mailbox has the
                file and the instructions for opening it.
              </P>
            </>
          ),
        },
        {
          title: "Why a Social Security number makes a weak password",
          body: (
            <>
              <P>
                The IRS tells preparers to “Avoid personal information” in the passwords for their accounts.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 6</Cite>{" "}
                It&apos;s a problem on a PDF too, for two reasons.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Someone may already know it.</strong> A thief with a stolen Social Security
                    number, or a former spouse with an old joint return, may have everything the password is made of.
                  </>,
                  <>
                    <strong className="text-white">There aren&apos;t many to try.</strong> A login page can lock after a few wrong
                    tries. A thief who has a copy of the file can let a computer keep guessing.
                  </>,
                ]}
              />
              <Example title="A made-up client: Pat Miller">
                <P>
                  Pat isn&apos;t real. The Social Security number is 000-12-3456, the city is Lakeside and the ZIP code is 99999.
                  Suppose a thief has the locked file, Pat&apos;s name and address, and the pattern the password follows, but not the
                  number.
                </P>
              </Example>
              <Table
                caption="Passwords for the made-up client, and how many a thief would have to try"
                head={["Pattern", "Pat's password", "Most tries needed"]}
                body={[
                  ["Last four digits and ZIP code", "345699999", "10,000"],
                  ["Four letters of the name and last five digits", "mill23456", "100,000"],
                  ["Whole number, city and ZIP code", "000123456lakeside99999", "1 billion"],
                  [
                    "Four words picked at random from a list of 7,776",
                    "walnut ferry copper mitten (an example, so don't use it)",
                    "More than 3,000 trillion",
                  ],
                ]}
              />
              <P>
                The counts are our own arithmetic. The third password looks long, but a thief who also has Pat&apos;s
                number doesn&apos;t need to guess at all. The random words don&apos;t have that problem.
              </P>
              <P>
                Intuit is open about the tradeoff in Lacerte. Its help page says the method “is hackable but allows for
                relative ease of opening by the Taxpayer.” <Cite s={S.lacerte}>Intuit</Cite>
              </P>
            </>
          ),
        },
        {
          title: "A better way to send it",
          body: (
            <>
              <P>
                If you already have a client portal, use it. The client signs in to get the return, and there&apos;s no file
                password to share. Paper works too. If you email a locked PDF, these are the steps we suggest.
              </P>
              <Numbered
                items={[
                  {
                    title: "Pick a password with nothing personal in it",
                    body: (
                      <p>
                        Use at least four random words. Let a password manager pick them, because words people choose are easier
                        to guess. Aim for 15 characters or more. That&apos;s the shortest a federal guideline allows for a
                        login that uses only a password. It isn&apos;t about PDFs.
                        We borrow it here.{" "}
                        <Cite s={G.nistPasswords}>NIST SP 800-63B, section 3.1.1.2</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Use a different one for each client",
                    body: (
                      <p>
                        If every client gets the same password, a client who receives someone else&apos;s file by mistake can open it.
                        Save each
                        password in your password manager.
                      </p>
                    ),
                  },
                  {
                    title: "Lock the file",
                    body: (
                      <>
                        <p>In Drake Tax or UltraTax CS, type the password in the place shown in the table.</p>
                        <p>
                          In ProConnect Tax, save the PDF and open it in Adobe Acrobat Standard. Go to File, Document
                          Properties, Security. Choose Password Security, then “Require a password to open the document”. Click OK
                          and save the file. Your menus may look different. The
                          free Acrobat Reader can&apos;t do this. <Cite s={S.proconnect}>Intuit</Cite>
                        </p>
                        <p>
                          Lacerte and ProSeries Professional show their own PDF password as a box you check.{" "}
                          <Cite s={[S.lacerteDefault, S.proseries]} />{" "}
                          So you should be able to save the PDF with
                          that box unchecked, then lock it in Acrobat the same way. We haven&apos;t tried this in either program.
                          Attach the locked file to your own email, and delete the unlocked copy.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Open it yourself first",
                    body: (
                      <p>
                        Close the file and open it again. If it doesn&apos;t ask for a password, it isn&apos;t locked. Some
                        PDFs have a password that only stops people from editing. UltraTax CS adds one of those by itself when
                        it makes a password-protected client copy.{" "}
                        <Cite s={S.ultrataxEdit}>Thomson Reuters</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Check the address, then send",
                    body: (
                      <p>
                        Read the email address against the client&apos;s file. Take out any wording that explains the password.
                        Keep names and numbers out of the subject line and the file name.
                      </p>
                    ),
                  },
                  {
                    title: "Call with the password",
                    body: (
                      <p>
                        Use the phone number in your file, not one from a recent email. The IRS sample plan allows a text too.
                        We prefer a call, because you can hear who answers and help them open the file. If you get voicemail, ask for
                        a call back. Don&apos;t leave the password in the message.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If your program has a setting to hide the Social Security number on the client&apos;s copy, consider using it. Then
                an opened file gives away less. Intuit recommends this for Lacerte. <Cite s={S.lacerte}>Intuit</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What to say to the client",
          body: (
            <>
              <P>Send this with the file. It gives no hint about the password.</P>
              <CopyText title="Email with the locked return" text={EMAIL} />
              <P>Then call.</P>
              <CopyText title="Phone call with the password" text={CALL} />
            </>
          ),
        },
        {
          title: "When the file won't open",
          body: (
            <>
              <H>The client lost the password</H>
              <P>
                Call them at the number on file and read it out again. Don&apos;t email it. If you lost it too, make a new PDF
                from your tax software with a new password. Drake says its support staff can&apos;t recover a lost one.{" "}
                <Cite s={S.drake}>2025 manual, page 172</Cite>
              </P>
              <H>The password doesn&apos;t work</H>
              <P>
                Check for capital letters and extra spaces. If your program built the password, check the details on
                the return. An old ZIP code or a different spelling of the city changes it.
              </P>
              <H>A bank or landlord can&apos;t open it</H>
              <P>
                The simplest fix is for the client to open the file, print it and hand over the paper copy. The client
                can also ask the bank how it wants to receive a locked file.
              </P>
              <P>
                Don&apos;t give the bank the password yourself just because it asks. Federal tax privacy rules generally need
                the client&apos;s written consent before you share return information. <Cite s={G.taxConsent} />
              </P>
              <H>You sent it to the wrong person</H>
              <P>
                Don&apos;t send the password. Write down what you sent, to whom and when. If the password was built from
                personal details, or was in the email, don&apos;t assume the lock protected the file.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who you may have to tell</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Words for your security plan",
          body: (
            <>
              <P>
                Your written security plan should say how you send returns.{" "}
                <TextLink href="/blog/what-is-a-wisp">What the plan is, and who needs one</TextLink>. Change this to match
                what you really do.
              </P>
              <CopyText title="Plan paragraph: sending returns" text={PLAN} />
              <P>
                If you keep using your program&apos;s built-in password, don&apos;t copy the second and third paragraphs as they are.
                Write down what you use, and have the person in charge of the plan decide whether to keep emailing returns.
                If you need to know whether that password meets the FTC rule, ask an attorney.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
