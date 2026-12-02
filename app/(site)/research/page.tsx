import PlaceholderPage, {
  placeholderMetadata,
} from "@/app/components/PlaceholderPage";
import { SiteSections } from "@/app/lib/site";

export const metadata = placeholderMetadata(SiteSections.research.title);

export default function ResearchPage() {
  return <PlaceholderPage title={SiteSections.research.title} />;
}
