import { pageMetadata } from "@/content/compliance/pageMetadata";

// For /tools itself. Each tool sets its own title, description and canonical.
export const metadata = pageMetadata({
  path: "/tools",
  title: "Free Security Tools for Small Offices | Copper Bay Tech",
  description: "A free security check, plan builder, client counter, vendor letter and settings steps for tax offices, plus an email header reader and a password check. No sign-up.",
});

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
