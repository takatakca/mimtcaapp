import { LandingPage } from "@/components/pages/LandingPage";
import { metadataFor } from "@/lib/meta";

export const metadata = metadataFor("en", "featVoicemail");

export default function Page() {
  return <LandingPage lang="en" page="featVoicemail" />;
}
