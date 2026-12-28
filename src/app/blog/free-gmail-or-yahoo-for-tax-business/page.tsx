import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { P } from "../_guides/pieces";

const SLUG = "free-gmail-or-yahoo-for-tax-business";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      lead="STUB"
      sections={[{ title: "Stub", body: <P>Stub</P> }]}
      sources={[]}
      related={["what-is-a-wisp"]}
    />
  );
}
