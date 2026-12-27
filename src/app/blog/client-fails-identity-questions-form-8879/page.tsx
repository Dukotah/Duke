import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { P } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-fails-identity-questions-form-8879";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage slug={SLUG} lead="STUB" sources={[G.safeguardsRule]} related={[]} read="December 27, 2026"
      sections={[{ title: "Stub", body: <P>Stub</P> }]} />
  );
}
