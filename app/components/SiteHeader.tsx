import Link from "next/link";
import { AppRoutes } from "@/app/lib/routes";
import { SITE_NAME, SiteSections } from "@/app/lib/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation">
        <Link className="site-wordmark" href={AppRoutes.home}>
          {SITE_NAME}
        </Link>
        {Object.values(SiteSections).map((section) => (
          <Link href={section.href} key={section.href}>
            {section.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
