import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { P } from "../_guides/pieces";

const SLUG = "is-this-caller-really-your-client";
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
