import PlaceholderPage, {
  placeholderMetadata,
} from "@/app/components/PlaceholderPage";
import { SiteSections } from "@/app/lib/site";

export const metadata = placeholderMetadata(SiteSections.employment.title);

export default function EmploymentPage() {
  return <PlaceholderPage title={SiteSections.employment.title} />;
}
