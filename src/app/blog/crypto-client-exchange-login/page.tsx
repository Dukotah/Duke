import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "crypto-client-exchange-login";
export const metadata = guideMetadata(SLUG);

const S = {
  irsDigitalAssets: { label: "the IRS digital assets page", href: "https://www.irs.gov/filing/digital-assets" },
  irsCryptoFraud: {
    label: "the IRS fraud alert of July 30, 2026",
    href: "https://www.irs.gov/compliance/criminal-investigation/fraud-alert-fake-irs-letters-target-cryptocurrency-holders",
  },
} as const satisfies Record<string, Source>;

const ALREADY_SENT = `Hi [first name], you sent us the login for your [exchange] account. We haven't used it, and we don't need it to do your return.

Please change that password today. If you use the same password anywhere else, change it there too. Check that the second login step is still on, and look for any sign-ins or withdrawals you don't recognize. Go to the exchange the way you normally do, not through a link in a message.

Tell us when it's changed and we'll delete your message. You can delete it from your side too. If you're not sure this is really from us, call the office at the number you already have.`;

const ASK_FOR_FILE = `Hi [first name], for your crypto we need files, not logins. Please don't send a password, a login code or a wallet recovery phrase to us or to anyone else.

For every exchange, app and wallet you have used, please download:
1. Any tax forms for [year], including Form 1099-DA.
2. Your full transaction history as a CSV file (a type of spreadsheet), from the day you opened the account to December 31, [year]. Include buys, sales, trades, deposits, withdrawals, rewards and fees.
3. A gain and loss report, if you have one.

Upload them at [portal address]. Please also list any account you've closed or can't get into. If you get stuck, call [office phone number]. We can stay on the phone while you download them.`;

const DELETE_KEY = `Hi [first name], your [year] return has been accepted and we have the crypto records we need. Please sign in to [exchange], open the API key settings, and delete the key named [key name]. Please do the same at any other exchange where you made a key for this return.

Reply "deleted" with the date when it's done. We've removed our own copy, if we had one. Keep your transaction files. You may need them when you sell.`;

const VENDOR_FILLED = `MADE-UP EXAMPLE. Replace every line with your own facts.

Vendor: Pinecone Coin Reports (made up)
What it's for: Works out gains and losses from clients' crypto transactions
Whose account: Ours. One office account, with a separate file for each client
Client information it holds: Names, email addresses, transaction history, balances, read-only keys
How data gets in: We upload CSV files. If a client uses a key, the client types it in at our office. We don't take keys by email

Who can sign in: Ana and Ben, each with their own login
Second login step: On for both. Checked on screen December 14, 2026
What the company says it does: Encrypts stored files and keys. Source: its security page, saved as a PDF December 14, 2026
Its promise to protect client information: Section 7 of its business terms. Copy in the Vendors folder
Where the data is kept: Not answered yet. Asked by email December 14, 2026. No client files go in until we know

After filing: Download the report and transaction list to the client's file. Client deletes the key at the exchange. We remove the connection here
If something goes wrong: Ana calls the company, then uses our breach call sheet. Clients with a key are told to delete it that day

Checked by: Ana, the person in charge of this plan
Decision: On hold until the location question is answered
Look again: October 2027, or sooner if the terms change or the company reports a breach`;

const VENDOR_BLANK = `Vendor: [company and product]
What it's for: [what you use it for]
Whose account: [ours, or the client's with us invited]
Client information it holds: [list]
How data gets in: [CSV upload, or a read-only key the client types in]

Who can sign in: [names, each with their own login]
Second login step: [who has it on, and the date you checked]
What the company says it does: [short note, with the page and the date you saved it]
Its promise to protect client information: [document and section, or "not found yet"]
Where the data is kept: [country, and where you found that]

After filing: [who downloads the records, who confirms the key is deleted]
If something goes wrong: [who calls, and which number]

Checked by: [name]
Decision: [keep, on hold, or replace]
Look again: [month and year]`;

const PLAN = `Crypto accounts

We don't accept logins, login codes, wallet private keys or recovery phrases for a client's exchange account or wallet. We ask for downloaded files first. If files won't do, the client may connect a read-only key to [crypto software]. The key must not allow trading, deposits or withdrawals. If we ever have to hold a key ourselves, it comes through our portal and stays in our password manager.

If a client sends a login anyway, we don't use it. We call the client the same day, ask them to change it, and then delete our copies.

After the return is accepted, we save the records to the client's file and ask the client to delete the key. [Name] notes the date it was deleted.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Don&apos;t sign in with it. Ask the client to change the password today, then delete your copy. For the return, ask for
          downloaded files first, use a read-only key only if files won&apos;t do, and never take a login.
        </>
      }
      lead={
        <>
          For tax preparers with a client who buys or sells crypto. There are three messages to copy, and an entry for the crypto
          tax software in your security plan.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcBreachGuide, G.irs4557, S.irsDigitalAssets, S.irsCryptoFraud, G.taxExceptions, G.taxConsent,
      ]}
      related={[
        "can-clients-email-tax-documents",
        "does-tax-software-cover-your-wisp",
        "tax-office-password-rules",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what else your security plan should cover" }}
      sections={[
        {
          title: "They already sent it: do this today",
          body: (
            <>
              <P>These steps are our suggestion. The FTC and IRS pages we read don&apos;t cover this exact situation.</P>
              <Numbered
                items={[
                  {
                    title: "Don't try the login",
                    body: (
                      <p>
                        Not even to see if it works. If money goes missing later, you want to be able to say that nobody in your
                        office ever signed in.
                      </p>
                    ),
                  },
                  {
                    title: "Call the client",
                    body: (
                      <p>
                        Use the number already in their file. Ask them to change the password now, check that the second login step
                        is on, and look for sign-ins or withdrawals they don&apos;t recognize. If they see one, they should contact
                        the exchange right away.
                      </p>
                    ),
                  },
                  {
                    title: "If they sent a key, have it deleted",
                    body: (
                      <p>
                        An API key is a long code that lets a program into the account. A new password may not turn it off, so the
                        client should delete the key at the exchange.
                      </p>
                    ),
                  },
                  {
                    title: "Then delete your copies",
                    body: (
                      <p>
                        Do this once the client says it&apos;s changed, unless you think someone broke in (see below). Delete the message and empty the trash. Check texts, printouts,
                        notes, and anyone it was forwarded to. Don&apos;t save the login in the client&apos;s file. If it came by text,{" "}
                        <TextLink href="/blog/client-texted-photo-of-w2">these are the places a phone keeps copies</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Write one line in your log",
                    body: <p>Put the date, the client, what arrived, and when they changed it. Leave the login itself out.</p>,
                  },
                ]}
              />
              <P>
                If someone may have broken into the mailbox or phone it came to, there&apos;s more to do, and don&apos;t delete
                anything yet. The FTC says not to destroy evidence after a breach. <Cite s={G.ftcBreachGuide} /> See{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "File, read-only key or login",
          body: (
            <>
              <P>This is the order we suggest. Go down a row only when the one above won&apos;t work.</P>
              <Table
                caption="Ways to get a client's crypto records, in order of preference"
                head={["What you get", "What it lets you do", "When to use it"]}
                body={[
                  [
                    "1. Downloaded files",
                    "Read past transactions. Nobody can use a file to sign in or move coins.",
                    "First choice, for every client.",
                  ],
                  [
                    "2. A read-only key the client types into the crypto software",
                    "The software reads balances and history. You see the results.",
                    "When there are too many transactions for files, or the files have gaps.",
                  ],
                  [
                    "3. A read-only key handed to you",
                    "The same, but now you hold a secret that has to be protected.",
                    "Last resort. Take it through your portal, never by email or text. Keep it in your password manager.",
                  ],
                  [
                    "Never: the client's login",
                    "Possibly everything the client can do, including selling coins or sending them away.",
                    "Don't accept it, even if the client offers the login code too.",
                  ],
                ]}
              />
              <H>What to ask for in the files</H>
              <P>
                Form 1099-DA is the tax form for crypto sales through a broker. It may not be enough. The IRS says to report crypto
                income, gain or loss even if no form arrives, and to use the client&apos;s own records too. Those can include dates
                and times, the number of units, value in dollars, cost and fees. <Cite s={S.irsDigitalAssets} />
              </P>
              <P>
                So ask for the full history of every account and wallet, not only this year. Coins sold this year may have been
                bought years ago, somewhere else.
              </P>
              <P>
                If the client can&apos;t find the download, stay on the phone while they do it on their own computer. They sign in.
                You don&apos;t need to see the password or the code. Some exchanges may also let a client invite an accountant with
                a separate login. The client can ask theirs.
              </P>
              <H>How to check that a key is read-only</H>
              <P>
                The client picks what a key can do when they create it. Ask them to read you the list, or send a picture of the
                settings with the key itself hidden.
              </P>
              <List
                items={[
                  "Fine: view, read, query or export, for balances, closed trades and history.",
                  "Not fine: trade, buy, sell, deposit, withdraw, transfer or send. Have them delete that key and make a new one.",
                  "Good to add: an end date, if the exchange offers one, and a name such as “2026 tax return.”",
                ]}
              />
              <P>
                A read-only key still shows the client&apos;s balances and history to whoever has it. Treat it like a password.
              </P>
              <H>What three companies say about their own products</H>
              <P>We read these companies&apos; help pages on December 27, 2026. Check them again, because screens and terms change.</P>
              <List
                items={[
                  "Kraken lists the permissions tax software generally needs: query funds, query closed orders and trades, query ledger entries, and export data. It calls these read-only, with no new trades and no moving money in or out. A key can also be set to expire.",
                  "Coinbase tells software developers that an API key should only be used to reach your own account, and that programs reaching other people's accounts should use its separate sign-in connection. We take that as a reason not to hold a Coinbase client's key yourself. Use files, or have the client connect the software.",
                  "Koinly, a crypto tax program, lets a client invite an accountant to the client's account. The accountant can add, edit and delete transactions, but can't get the secret part of a key the client has already saved.",
                ]}
              />
            </>
          ),
        },
        {
          title: "Never accept a recovery phrase",
          body: (
            <>
              <P>
                Some clients keep coins in their own wallet instead of on an exchange. Many wallets come with a recovery phrase, a
                list of words that can restore the wallet on another device. Whoever has the words can usually take the coins. The IRS
                says: “Never share wallet recovery phrases or private keys.” <Cite s={S.irsCryptoFraud} />
              </P>
              <P>No tax return needs one. Ask for the wallet&apos;s transaction history instead.</P>
              <P>
                If a client sends you the phrase, call right away. A new password doesn&apos;t fix this, because the old words
                still open the wallet. The safe course is to set up a new wallet with a new phrase and move the coins there. The
                client should do that themselves, using the wallet maker&apos;s own instructions. Delete your copy.
              </P>
              <P>
                The client may ask whether that move is taxed. The IRS says moving crypto between your own wallets generally
                isn&apos;t taxable, but using crypto to pay the transfer fee may cause a gain or loss. Have them save the old
                wallet&apos;s history, and a note of what moved and when. <Cite s={S.irsDigitalAssets} />
              </P>
            </>
          ),
        },
        {
          title: "Messages to send the client",
          body: (
            <>
              <P>
                The first one says you haven&apos;t used the login. Send it only if that&apos;s true. Send the second one before tax
                season, to any client who had crypto last year.
              </P>
              <CopyText title="You sent us your login" text={ALREADY_SENT} />
              <CopyText title="What we need for your crypto" text={ASK_FOR_FILE} />
              <P>
                If email is the only way the client will send files, see{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">what to do about emailed tax documents</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "After filing: have the key deleted",
          body: (
            <>
              <P>
                A forgotten key can keep working long after the return is done. This order is our suggestion.
              </P>
              <Numbered
                items={[
                  {
                    title: "Save the records first",
                    body: (
                      <p>
                        Download the gain and loss report and the full transaction list from the crypto software. Put both in the
                        client&apos;s file and open them to check.{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep client files</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Wait until the return is accepted",
                    body: <p>You may need to pull the data again if something has to be fixed.</p>,
                  },
                  {
                    title: "Ask the client to delete the key at the exchange",
                    body: (
                      <p>
                        Deleting it there is what shuts it off. Disconnecting it in the crypto software may just remove
                        that program&apos;s copy.
                      </p>
                    ),
                  },
                  {
                    title: "Clear out your side",
                    body: (
                      <p>
                        Remove the connection in the software, and any copy of the key in your password manager. Note the date the
                        client said it was deleted.
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Please delete the key" text={DELETE_KEY} />
              <P>Next year, the client makes a new key. If you work with them all year, agree on a date to replace it.</P>
            </>
          ),
        },
        {
          title: "Vendor entry for the crypto software",
          body: (
            <>
              <P>
                If your office uses crypto tax software for clients, put it on the vendor list in your written security plan. (
                <TextLink href="/blog/what-is-a-wisp">What that plan is</TextLink>.) The FTC rule requires you to take
                reasonable steps to choose service providers that can protect client information, have them promise it in the
                contract, and check on them from time to time. It also calls for a way to check the security of outside programs you use for client information.{" "}
                <Cite s={G.ftcParts}>314.4(f) and (c)(4)</Cite>
              </P>
              <P>
                If the client owns the account and only invites you, the rule doesn&apos;t say whether the company counts as your
                service provider. The definition covers companies that handle client information through services they provide
                “directly” to you. We suggest listing it anyway. <Cite s={G.safeguardsWho}>314.2(r)</Cite>
              </P>
              <CopyText title="Filled-in vendor entry (made up)" text={VENDOR_FILLED} />
              <CopyText title="Blank vendor entry" text={VENDOR_BLANK} />
              <CopyText title="Crypto paragraph for your plan" text={PLAN} />
            </>
          ),
        },
        {
          title: "What the rules say, and what they don't",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">The rule.</strong> The FTC rule doesn&apos;t mention crypto or exchange logins.
                    It does cover personal information a client gives you to get a return done, on paper or on a computer. We read
                    that to include crypto records, and a login or key too.{" "}
                    <Cite s={G.safeguardsWho}>314.2(d) and (o)</Cite>
                  </>,
                  <>
                    <strong className="text-white">The rule.</strong> You have to encrypt client information when you store it or
                    send it over outside networks. If that can&apos;t be done, you may use another effective protection that the person
                    in charge of your plan has reviewed and approved. You also have to
                    limit each person to what their job needs. <Cite s={G.ftcParts}>314.4(c)(1) and (c)(3)</Cite>
                  </>,
                  <>
                    <strong className="text-white">IRS advice.</strong> The IRS tells preparers: “Do not disclose your passwords to
                    anyone for any reason.” That is about your own passwords. We suggest the same for clients.{" "}
                    <Cite s={G.irs4557} />
                  </>,
                  <>
                    <strong className="text-white">Not settled here.</strong> Tax privacy rules limit when you may share a
                    client&apos;s tax information with another company. Some sharing needs the client&apos;s written consent first,
                    and some fits an exception. Neither rule names crypto software. Before you upload client files, ask a tax
                    attorney which applies, above all if the company or its staff are outside the United States.{" "}
                    <Cite s={[G.taxExceptions, G.taxConsent]} />
                  </>,
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}
