import type { Metadata } from "next";
import { SITE_NAME } from "@/app/lib/site";

type PlaceholderPageProps = {
  title: string;
};

export function placeholderMetadata(title: string): Metadata {
  return {
    title,
    description: `${title} by ${SITE_NAME}.`,
  };
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <main className="placeholder-page">
      <p className="placeholder-kicker">~/{title.toLowerCase()}</p>
      <h1>{title}</h1>
      <p className="placeholder-note">Content coming soon.</p>
    </main>
  );
}
