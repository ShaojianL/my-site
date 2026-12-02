import { placeholderMetadata } from "@/app/components/PlaceholderPage";
import RequestFlowDiagram from "@/app/components/RequestFlowDiagram";
import { SiteSections } from "@/app/lib/site";

export const metadata = placeholderMetadata(SiteSections.projects.title);

export default function ProjectsPage() {
  const title = SiteSections.projects.title;

  return (
    <main className="placeholder-page">
      <p className="placeholder-kicker">~/{title.toLowerCase()}</p>
      <h1>{title}</h1>
      <RequestFlowDiagram />
    </main>
  );
}
