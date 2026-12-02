import type { IconType } from "react-icons";
import { FaArrowRight, FaChartLine, FaUser } from "react-icons/fa";
import { SiPostgresql, SiPython, SiReact } from "react-icons/si";
import { TbApi } from "react-icons/tb";

type FlowStage = {
  icon: IconType;
  title: string;
  description: string;
};

const FLOW_STAGES: FlowStage[] = [
  {
    icon: FaUser,
    title: "User Action",
    description: "Interact with the app",
  },
  {
    icon: SiReact,
    title: "React UI",
    description: "Dispatch a request",
  },
  {
    icon: TbApi,
    title: "REST APIs",
    description: "Route requests, validate data, and delegate logic",
  },
  {
    icon: SiPython,
    title: "Python Services",
    description: "Execute business logic",
  },
  {
    icon: SiPostgresql,
    title: "PostgreSQL",
    description: "Read and write data",
  },
  {
    icon: FaChartLine,
    title: "Data Visualization",
    description: "Present insights as charts and plots",
  },
];

export default function RequestFlowDiagram() {
  return (
    <section className="flow-diagram" aria-label="End-to-end request flow">
      <h2 className="flow-diagram-title">End-to-End Request Flow</h2>
      <ol className="flow-diagram-track">
        {FLOW_STAGES.map(({ icon: Icon, title, description }, index) => (
          <li key={title} className="flow-diagram-step">
            {index > 0 && (
              <FaArrowRight className="flow-diagram-arrow" aria-hidden />
            )}
            <div className="flow-diagram-node">
              <Icon className="flow-diagram-icon" aria-hidden />
              <h3 className="flow-diagram-node-title">{title}</h3>
              <p className="flow-diagram-node-desc">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
