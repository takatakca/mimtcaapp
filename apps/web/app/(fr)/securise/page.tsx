import { Crypt4Page } from "@/components/pages/Crypt4Page";
import { metadataFor } from "@/lib/meta";

export const metadata = metadataFor("fr", "crypt4");

export default function Page() {
  return <Crypt4Page lang="fr" />;
}
