import { BODY } from "./styles";

/** Paragraphs of running text inside a Section. For legal pages and longer explanations. */
export default function Prose({ children }: { children: React.ReactNode }) {
  return <div className={`${BODY} space-y-4`}>{children}</div>;
}
