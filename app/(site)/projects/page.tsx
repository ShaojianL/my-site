import PlaceholderPage, {
  placeholderMetadata,
} from "@/app/components/PlaceholderPage";
import { SiteSections } from "@/app/lib/site";

export const metadata = placeholderMetadata(SiteSections.projects.title);

export default function ProjectsPage() {
  return <PlaceholderPage title={SiteSections.projects.title} />;
}
