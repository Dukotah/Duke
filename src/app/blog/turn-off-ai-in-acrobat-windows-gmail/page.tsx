import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "turn-off-ai-in-acrobat-windows-gmail";
export const metadata = guideMetadata(SLUG);

const S = {
  gmailSmart: { label: "Google on smart features", href: "https://support.google.com/mail/answer/15604322?hl=en" },
  googleAdmin: {
    label: "Google on smart features for administrators",
    href: "https://support.google.com/a/answer/10095404?hl=en",
  },
  geminiAccess: {
    label: "Google on turning Gemini off by service",
    href: "https://support.google.com/a/answer/15698295?hl=en",
  },
  geminiHub: { label: "Google on Gemini and business data", href: "https://support.google.com/a/answer/15706919?hl=en" },
  geminiHistory: {
    label: "Google on Gemini history",
    href: "https://support.google.com/docs/answer/16880047?hl=en",
  },
  recall: {
    label: "Microsoft on Recall privacy",
    href: "https://support.microsoft.com/en-us/windows/privacy/privacy-and-control-over-your-recall-experience",
  },
  recallDelete: {
    label: "Microsoft on deleting snapshots",
    href: "https://support.microsoft.com/en-us/windows/ai/ai-features/manage-your-recall-snapshots-and-disk-space",
  },
  recallFilter: {
    label: "Microsoft on what Recall filters",
    href: "https://learn.microsoft.com/en-us/windows/client-management/recall-sensitive-information-filtering",
  },
  clickToDo: {
    label: "Microsoft on Click to Do",
    href: "https://support.microsoft.com/en-us/windows/ai/ai-features/click-to-do-do-more-with-what-s-on-your-screen",
  },
  copilotOff: {
    label: "Microsoft on turning off Copilot",
    href: "https://support.microsoft.com/en-us/privacy/turn-off-copilot-in-microsoft-365-apps",
  },
  copilotHome: {
    label: "Microsoft on Copilot with a personal account",
    href: "https://support.microsoft.com/en-us/privacy/copilot-in-microsoft-365-apps-for-home-your-data-and-privacy",
  },
  copilotPlans: {
    label: "Microsoft's Copilot questions page",
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/frequently-asked-questions-about-copilot-in-microsoft-365-subscriptions",
  },
  connected: {
    label: "Microsoft on connected experiences",
    href: "https://support.microsoft.com/en-us/privacy/connected-experiences-in-microsoft-365",
  },
  copilotAdmin: {
    label: "Microsoft on managing Copilot Chat",
    href: "https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat",
  },
  copilotWork: {
    label: "Microsoft on Copilot with a work account",
    href: "https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection",
  },
  copilotApp: {
    label: "Microsoft on the Copilot app in Windows",
    href: "https://learn.microsoft.com/en-us/windows/client-management/manage-windows-copilot",
  },
  notepad: {
    label: "Microsoft on AI in Notepad",
    href: "https://support.microsoft.com/en-us/windows/ai/ai-apps/enhance-your-writing-with-ai-in-notepad",
  },
} as const satisfies Record<string, Source>;

const PLAN = `BUILT-IN AI FEATURES

AI features that come inside our programs stay off on every computer and account that handles client information, unless [name] has approved the feature in writing for that use.

[Name] keeps a list of each program, whether its AI is off, and the date it was checked. We check it when a computer is set up, after a major update, when we change plans, and at least once a year.

Where a feature can't be turned off, staff don't use it on client information.

Windows Recall stays off. If we find saved snapshots, we tell [name] before deleting them.

If a client's file goes into an AI feature by mistake, staff tell [name] the same day.

Last checked by [name] on [date].`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Check Gemini in Gmail and Copilot in Word, Excel and Outlook first. Gemini is on by default in the United States, and
          Copilot comes with Microsoft&apos;s personal plans. Using either on a client&apos;s file has Google or Microsoft process
          it. Windows Recall saves pictures of your screen on the computer, and it&apos;s off until someone turns it on. We
          couldn&apos;t confirm Acrobat&apos;s settings, so don&apos;t use its AI on client PDFs until you&apos;ve checked. Each
          program has its own switch.
        </>
      }
      lead="For tax offices that want built-in AI kept away from client files. We couldn't open Adobe's help pages, so the Acrobat part lists what to check yourself."
      read="December 28, 2026"
      sources={[...Object.values(S), G.safeguardsWho, G.ftcParts, G.taxConsent]}
      related={[
        "ai-for-professional-services-sonoma-county",
        "find-where-client-information-is-kept",
        "encrypt-tax-office-computer",
        "tax-office-computer-rules-for-staff",
      ]}
      next={{ title: "See what else in your office needs a setting changed" }}
      sections={[
        {
          title: "Which AI features are on, and where each switch is",
          body: (
            <>
              <P>
                This is what Google&apos;s and Microsoft&apos;s own pages said on December 28, 2026, for offices in the United
                States. Menus move, so your screen may differ.
              </P>
              <Table
                caption="AI features in Acrobat, Gmail, Windows and Microsoft 365 on December 28, 2026: whether each is on when new, whether a file leaves your computer, where the switch is, and what turning it off doesn't erase"
                head={["Feature", "On when new?", "Does the file leave your computer?", "Where the switch is", "What it doesn't erase"]}
                body={[
                  [
                    "Acrobat AI Assistant",
                    "Not confirmed",
                    "Not confirmed. Treat it as yes until Adobe tells you otherwise.",
                    "Not confirmed. Look in Acrobat's Preferences for a page about generative AI.",
                    "Not confirmed. Ask about saved chats.",
                  ],
                  [
                    "Gemini and smart features in Gmail and Google Workspace",
                    "Yes, unless your administrator set a different default. Which Gemini tools you get depends on your plan.",
                    "Your email and Drive files are already with Google. Asking Gemini has Google's AI read them.",
                    "Gmail on a computer: Settings, See all settings, General. There are separate switches for Gmail and for Workspace.",
                    <>
                      Google doesn&apos;t say the switch deletes saved Gemini conversations, so delete those yourself. Google also says
                      what it learned from your content while improving these features may remain.{" "}
                      <Cite s={[S.gmailSmart, S.googleAdmin, S.geminiHistory]} />
                    </>,
                  ],
                  [
                    "Windows Recall (Copilot+ PCs only)",
                    "No. Each person who signs in has to turn it on.",
                    "No. It saves pictures of the screen on the computer.",
                    "Settings, Privacy & security, Recall & snapshots, Save snapshots",
                    <>
                      Pictures already saved. Use Delete all on the same page. <Cite s={[S.recall, S.recallDelete]} />
                    </>,
                  ],
                  [
                    "Click to Do (Copilot+ PCs only)",
                    "Yes, but it reads the screen only after you open it.",
                    "Only if you pick an online action, such as Search the web or Ask Copilot.",
                    "Settings, Privacy & security, Click to Do",
                    <>
                      Anything you already sent to Bing, Copilot or another program. <Cite s={S.clickToDo} />
                    </>,
                  ],
                  [
                    "Copilot in Word, Excel and PowerPoint, personal account",
                    "Expect it to be. It comes with Personal, Family and Premium plans.",
                    "Yes, when you use it. It works through Microsoft's online services.",
                    "File, Options, Copilot, then clear Enable Copilot. Do it in each program on each computer.",
                    <>
                      Microsoft doesn&apos;t say the switch deletes your Copilot history. Look for it in Microsoft&apos;s privacy dashboard.{" "}
                      <Cite s={[S.copilotOff, S.copilotPlans, S.connected, S.copilotHome]} />
                    </>,
                  ],
                  [
                    "Copilot in Outlook, personal account",
                    "Expect it to be, with the same plans.",
                    "Yes, when you use it. If Microsoft runs your email, the mail is already on its computers.",
                    "New Outlook for Windows: Settings, Copilot. Classic Outlook has no such switch.",
                    <>
                      The same as Word and Excel. <Cite s={S.copilotOff} />
                    </>,
                  ],
                  [
                    "Copilot with a work account",
                    "It depends on your plan and what your administrator chose.",
                    "Yes, when you use it.",
                    "The Microsoft 365 admin center. The Enable Copilot box isn't available to work accounts.",
                    <>
                      Past chats. They follow your office&apos;s retention settings.{" "}
                      <Cite s={[S.copilotOff, S.copilotAdmin, S.copilotWork]} />
                    </>,
                  ],
                  [
                    "Copilot in the Edge browser",
                    "Microsoft's page doesn't say.",
                    "Copilot can use the web page or PDF you have open, if that setting is on.",
                    "Edge Settings, Appearance, Copilot and Sidebar, Copilot. Turn off Allow Copilot to use browser content.",
                    <>
                      The page doesn&apos;t say. Check your Copilot history. <Cite s={S.copilotAdmin} />
                    </>,
                  ],
                  [
                    "AI in Notepad",
                    "Microsoft's page doesn't say. It describes the AI as available to people testing early versions of Windows, once they sign in.",
                    "The kind that uses AI credits sends the text you selected. The kind that runs on your computer doesn't.",
                    "Look in Notepad's settings. Microsoft's pages disagree about whether it can be turned off.",
                    <>
                      Microsoft says it doesn&apos;t keep the text. <Cite s={[S.notepad, S.copilotPlans]} />
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "What happens when someone presses Summarize",
          body: (
            <>
              <P>
                With an online tool such as Gemini or Copilot, the company&apos;s computers read the document and send back an
                answer. For a client&apos;s tax return, that raises a question about tax privacy law as well as security. A
                preparer generally needs the client&apos;s written consent before disclosing tax return information, unless an
                exception applies. <Cite s={G.taxConsent} />{" "}
                Our guide on{" "}
                <TextLink href="/blog/ai-for-professional-services-sonoma-county">putting client documents into AI tools</TextLink>{" "}
                covers that rule and how to approve a tool.
              </P>
              <P>
                A promise not to train on your files answers a different question. Google and Microsoft each say they don&apos;t
                use business customers&apos; prompts to train their main AI models without permission. The file is still
                processed on their computers. <Cite s={[S.geminiHub, S.copilotWork]} />
              </P>
              <P>
                A feature that stays on your computer doesn&apos;t send the file anywhere, but it can make another copy of it.
                The FTC Safeguards Rule covers any record with a client&apos;s private information, in any form. We read that as
                including a saved picture of a tax return. <Cite s={G.safeguardsWho}>16 CFR 314.2(d)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Acrobat: what to check, because we couldn't confirm it",
          body: (
            <>
              <P>
                Adobe&apos;s help site refused our request, so we can&apos;t tell you from Adobe&apos;s own words what its AI
                Assistant does with a PDF or exactly how to turn it off. Until you&apos;ve checked, ask staff not to press the AI
                buttons or type in the AI box when a client&apos;s PDF is open.
              </P>
              <Numbered
                items={[
                  {
                    title: "Look for the setting",
                    body: (
                      <p>
                        Open Acrobat&apos;s Preferences and look in the list for generative AI. If there&apos;s a box that turns
                        the features off, clear it. Hiding a button or a bar may not be the same as turning the feature off.
                      </p>
                    ),
                  },
                  {
                    title: "Close Acrobat, open it again and look",
                    body: (
                      <p>
                        Use a made-up PDF. Check that the AI buttons are gone and the setting stayed off. Look again
                        after Acrobat updates.
                      </p>
                    ),
                  },
                  {
                    title: "Check every place you open PDFs",
                    body: (
                      <p>
                        That means each computer, the phone app, Acrobat on the web, and any Adobe add-on in your browser. Don&apos;t
                        assume one switch covers them all.
                      </p>
                    ),
                  },
                  {
                    title: "Ask Adobe the rest",
                    body: (
                      <p>
                        Search for &quot;generative AI&quot; on helpx.adobe.com, or contact Adobe. Find out whether a PDF is sent to Adobe when it&apos;s opened or only when someone uses the AI, how long the
                        file and the chat are kept, how to delete them, and whether an administrator can turn the AI off for the
                        whole office. Save the answer.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Gmail and Google Workspace: which switch turns off Gemini",
          body: (
            <>
              <P>
                The switch that covers asking Gemini to summarize or draft is the Google Workspace one. The Gmail switch covers
                other things, such as suggested replies, so turning off only that one leaves Gemini on.{" "}
                <Cite s={S.gmailSmart} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Delete old Gemini conversations first",
                    body: (
                      <p>
                        If a client&apos;s file went in, read the section on that below before you delete. Otherwise, click Ask
                        Gemini, then More options, and look under History. Each app has its own history, so check Gmail, Calendar, Docs, Sheets, Slides and Drive.
                        Do this first, because turning Gemini off may hide the button. Not every plan shows a history, and an
                        administrator can block deleting. If you can&apos;t find or delete it, ask your administrator or Google. <Cite s={S.geminiHistory} />
                      </p>
                    ),
                  },
                  {
                    title: "Open the settings",
                    body: <p>In Gmail on a computer, click Settings, then See all settings. Stay on the General tab.</p>,
                  },
                  {
                    title: "Turn off the Workspace switch",
                    body: (
                      <p>
                        Scroll to Google Workspace smart features and click Manage Workspace smart feature settings. Turn off
                        Smart features in Google Workspace. Turn off Smart features in other Google products too, then click Save.
                      </p>
                    ),
                  },
                  {
                    title: "Decide about the Gmail switch",
                    body: (
                      <p>
                        On the same General tab, find Smart features and uncheck the box for Gmail, Chat and Meet. You&apos;ll also
                        lose suggested replies and the automatic sorting into Primary, Social and Promotions. Summaries in Google Chat have their own switch.
                      </p>
                    ),
                  },
                ]}
              />
              <H>If you manage the office&apos;s Google Workspace</H>
              <P>
                In the Admin console, go to Account, Account settings, Smart features for Google Workspace, and set the default to
                off. Staff can still turn it back on for themselves, so check each account.{" "}
                <Cite s={S.googleAdmin} />
              </P>
              <P>
                A firmer switch, called Feature access, turns Gemini off in Gmail or Drive for everyone. Turn it off for every service on the list, because Gemini in one app can still read files from another.
                Google lists this switch for Enterprise and some education plans, not the Business plans. The Gemini app at gemini.google.com is separate, is on
                by default, and has its own administrator switch. <Cite s={[S.geminiAccess, S.geminiHub]} />
              </P>
            </>
          ),
        },
        {
          title: "Windows: Recall, Click to Do, Notepad and the Copilot app",
          body: (
            <>
              <H>Recall</H>
              <P>
                Recall takes pictures of your screen every so often so you can search them later. It exists only on a type of newer
                computer sold as a Copilot+ PC. Microsoft says the pictures are encrypted, stay on the computer, and can&apos;t be
                seen by Microsoft. <Cite s={S.recall} />
              </P>
              <P>
                If it&apos;s on, a return open on your screen could be saved. A filter that&apos;s on by default tries to skip
                screens with sensitive details. Microsoft&apos;s list includes U.S. Social Security numbers, ITINs and bank account
                numbers. It doesn&apos;t list names, income or employer ID numbers. <Cite s={S.recallFilter} />{" "}
                We suggest leaving Recall off on any computer that opens client files.
              </P>
              <P>
                If someone you don&apos;t know turned Recall on, or you think a stranger has used the computer, don&apos;t delete
                anything yet. Follow the{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">first-day steps</TextLink>.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Check it:</strong> open Settings, Privacy & security, Recall & snapshots. Save
                    snapshots should be off. If the page isn&apos;t there, the computer probably doesn&apos;t have Recall.
                  </>,
                  <>
                    <strong className="text-white">Check every person:</strong> each Windows sign-in has its own choice.
                  </>,
                  <>
                    <strong className="text-white">Clear old pictures:</strong> on the same page, open Delete snapshots and select
                    Delete all. <Cite s={S.recallDelete} />
                  </>,
                  <>
                    <strong className="text-white">Remove it:</strong> search Windows for Turn Windows features on or off, and clear
                    Recall there. <Cite s={S.recall} />
                  </>,
                ]}
              />
              <H>Click to Do</H>
              <P>
                This one is on by default on Copilot+ PCs. Its own reading of the screen happens on the computer. Choosing Search
                the web, Visual search with Bing or Ask Copilot hands over what you selected. You can&apos;t remove Click to Do,
                but you can turn it off under Settings, Privacy & security, Click to Do. <Cite s={S.clickToDo} />
              </P>
              <H>Notepad and the Copilot app</H>
              <P>
                You may not have AI in Notepad. If you do, Microsoft&apos;s Notepad page says you can turn it off in Notepad&apos;s settings. Another Microsoft page says
                you can&apos;t turn off Copilot features in Notepad or Paint. Look for the switch on your own computer. If it isn&apos;t
                there, tell staff not to use those buttons on client text. <Cite s={[S.notepad, S.copilotPlans]} />
              </P>
              <P>
                To remove the separate Copilot app, open Settings, Apps, Installed apps. Select the three dots beside Copilot, then Uninstall. On a work account, ask your administrator first, because an app with nearly the same name opens your Office
                programs. Word, Excel and Outlook have their own switches, covered next. <Cite s={S.copilotApp} />
              </P>
            </>
          ),
        },
        {
          title: "Word, Excel and Outlook: the steps depend on your account",
          body: (
            <>
              <P>
                In Word or Excel, select File, then Account, and see which email is signed in. Accounts that the office&apos;s
                administrator created are work accounts.
              </P>
              <H>Signed in with a personal Microsoft account</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Word, Excel and PowerPoint on Windows:</strong> go to File, Options, Copilot.
                    Clear Enable Copilot, select OK, then close and reopen the program. Repeat in each program and on each computer. On a Mac, open the program&apos;s menu, then Preferences, Authoring and
                    Proofing Tools, Copilot.
                  </>,
                  <>
                    <strong className="text-white">New Outlook:</strong> go to Settings, Copilot, and turn off Turn on Copilot. This
                    one follows your account to your other devices.
                  </>,
                  <>
                    <strong className="text-white">Classic Outlook, or no Enable Copilot box:</strong> in Word or Excel, go to File,
                    Account, Account Privacy, Manage Settings. Clear Turn on experiences that analyze your content, select OK, then close and reopen the program. You only need to do
                    this in one program. It also turns
                    off suggested replies, text predictions and some other tools.
                  </>,
                ]}
              />
              <P>
                Removing the Copilot button from the toolbar doesn&apos;t turn Copilot off. The phone and web versions of Word, Excel and PowerPoint have no Enable Copilot box, so tell staff not to use Copilot
                there on client files. <Cite s={S.copilotOff} />
              </P>
              <H>Signed in with a work account</H>
              <P>
                The person who manages your Microsoft 365 has to do this. In the Microsoft 365 admin center, they can block the
                Copilot app under Integrated Apps. Microsoft says that blocks it in the Copilot app, Teams, Outlook and on the web.
                Unpinning Copilot Chat only takes away the shortcut. Staff can still reach it on the web.{" "}
                <Cite s={S.copilotAdmin} />
              </P>
              <P>
                That page doesn&apos;t list Word and Excel among the places the block covers. Ask your administrator to open both
                afterward and see whether Copilot still answers, using a made-up document.
              </P>
            </>
          ),
        },
        {
          title: "If a client's file already went in",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Stop, and write it down",
                    body: (
                      <p>
                        Note the client, the file, the program, whose account it was, the date and what was asked. If you save a screenshot of the chat, keep it with the office&apos;s security records, not on a personal phone. Tell the person in charge of security the same day.
                      </p>
                    ),
                  },
                  {
                    title: "Ask before you delete, if it could matter",
                    body: (
                      <p>
                        If the account wasn&apos;t the office&apos;s, or someone outside may have seen the file, call a tax attorney
                        first. The chat may be your only record of what was shared.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the chat and any uploaded copy",
                    body: (
                      <p>
                        Turning the feature off won&apos;t necessarily do this. Google says a deleted Gemini conversation in Gmail or Docs can&apos;t be brought back. In those apps, work accounts
                        keep conversations forever unless an administrator sets a limit.{" "}
                        <Cite s={S.geminiHistory} />
                      </p>
                    ),
                  },
                  {
                    title: "Ask an attorney what you owe the client",
                    body: (
                      <p>
                        The FTC rule doesn&apos;t mention built-in AI buttons, and the consent rule doesn&apos;t say how it applies
                        to them. We can&apos;t tell you whether you have to notify anyone. Our guide on{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a data breach</TextLink>{" "}
                        lists the offices to ask about.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What to put in your security plan, and when to check again",
          body: (
            <>
              <P>
                The FTC rule tells you to keep track of your systems and to check the security of outside programs that handle client
                information. It doesn&apos;t name AI features.{" "}
                <Cite s={G.ftcParts}>314.4(c)(2) and (c)(4)</Cite>{" "}
                A short entry in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}
                is a sensible place to record what you decided. Change the brackets to fit your office.
              </P>
              <CopyText title="Built-in AI features, for your security plan" text={PLAN} />
              <P>
                We suggest going through this list once a year, before tax season. Also do it after a big update, a new computer
                or a change of plan.
              </P>
              <Checklist
                items={[
                  { item: "Acrobat: the AI setting is off on every computer, and still off after reopening" },
                  { item: "Gmail: all three smart feature switches are set the way we chose, in every account" },
                  { item: "Recall: Save snapshots is off for every Windows sign-in, and no old snapshots are left" },
                  { item: "Click to Do: off on every Copilot+ PC" },
                  { item: "Notepad and the Copilot app: AI turned off or removed, or staff told not to use it on client text" },
                  { item: "Word, Excel, PowerPoint and Outlook: Copilot is off in each program, or blocked by the administrator" },
                  { item: "Edge: Copilot isn't allowed to use browser content" },
                  { item: "Phones and web versions: checked separately" },
                  { item: "The date and the name of the person who checked are written down" },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}
