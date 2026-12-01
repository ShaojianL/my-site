import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Shaojian Liang.",
};

export default function ProjectsPage() {
  return (
    <main className="placeholder-page">
      <p className="placeholder-kicker">~/projects</p>
      <h1>Projects</h1>
      <p className="placeholder-note">Content coming soon.</p>
    </main>
  );
}
