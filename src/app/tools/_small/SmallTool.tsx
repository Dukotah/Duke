import { breadcrumbSchema } from "@/components/JsonLd";
import { CompliancePage, styles } from "@/components/compliance";
import { SITE_URL } from "@/config/site";

/** The frame the three small tools share: a short header, then the tool on the first screen. */
export default function SmallTool({ title, name, lead, noScript, tool, under, schema = [], children }: {
  title: string;
  /** For the breadcrumb. */
  name: string;
  lead: React.ReactNode;
  noScript: string;
  tool: React.ReactNode;
  /** One line under the tool, about what happens to what they type. */
  under: string;
  schema?: Record<string, unknown>[];
  children: React.ReactNode;
}) {
  return (
    <CompliancePage schema={[...schema, breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools", url: `${SITE_URL}/tools` }, { name }])]}>
      <header className="border-b border-hairline">
        <div className={`${styles.WIDTH} pb-12 pt-6 sm:pb-16 sm:pt-9`}>
          <h1 className="font-[family-name:var(--font-body)] text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-white sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-[70ch] leading-relaxed text-zinc-300">{lead}</p>
          <noscript><p className="mt-4 font-semibold text-copper-bright">{noScript}</p></noscript>
          <div className="mt-5 rounded-md border border-hairline bg-ink-1 px-4 py-5 sm:px-8 sm:py-7">{tool}</div>
          <p className="mt-3 max-w-[70ch] text-[0.9375rem] leading-relaxed text-zinc-300">{under}</p>
        </div>
      </header>
      {children}
    </CompliancePage>
  );
}
