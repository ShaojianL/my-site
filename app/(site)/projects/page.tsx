import type { Metadata } from "next";
import Image from "next/image";
import RequestFlowDiagram from "@/app/components/RequestFlowDiagram";
import { SITE_NAME } from "@/app/lib/site";
import sfuLogo from "@/public/SFU-block-logo.svg.png";
import sscLogo from "@/public/ssc_leaf-2.png";

export const metadata: Metadata = {
  title: "Projects | Fleet Management",
  description: `Fleet Management project by ${SITE_NAME}: an end-to-end request flow from user action to data visualization.`,
};

export default function ProjectsPage() {
  return (
    <main className="project-slide">
      <header className="slide-byline">
        <p className="slide-byline-row">
          <span>Shaojian (Wilson) Liang</span>
          <span className="slide-org-logo">
            <Image alt="Simon Fraser University" src={sfuLogo} />
          </span>
        </p>
        <p className="slide-byline-row slide-byline-sub">
          <span>Student Developer &mdash; Shared Services Canada</span>
          <span className="slide-org-logo">
            <Image alt="Shared Services Canada" src={sscLogo} />
          </span>
        </p>
      </header>
      <div className="slide-body">
        <h1 className="slide-title">Fleet Management</h1>
        <p className="slide-subtitle">
          Implemented the end-to-end request flow &mdash; from user action to
          data visualization.
        </p>
        <RequestFlowDiagram />
      </div>
    </main>
  );
}
