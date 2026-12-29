import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

/** The frame of every page: menu, main, footer, and structured data if there is any. */
export default function CompliancePage({
  schema,
  children,
  after,
}: {
  schema?: Record<string, unknown>[];
  children: React.ReactNode;
  /** Things that float over the page, such as the chat on the home page. */
  after?: React.ReactNode;
}) {
  return (
    <>
      {schema && <JsonLd schema={schema} />}
      <div className="theme-dark flex min-h-screen flex-col font-[family-name:var(--font-heading)]">
        <Nav />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </div>
      {after}
    </>
  );
}
