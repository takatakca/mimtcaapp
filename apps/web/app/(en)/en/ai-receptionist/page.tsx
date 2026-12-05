import { LandingPage } from "@/components/pages/LandingPage";
import { metadataFor } from "@/lib/meta";

export const metadata = metadataFor("en", "featAiReceptionist");

export default function Page() {
  return <LandingPage lang="en" page="featAiReceptionist" />;
}
