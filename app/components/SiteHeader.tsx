import Link from "next/link";
import { AppRoutes } from "@/app/lib/routes";

const navItems = [
  { href: AppRoutes.research, label: "Research" },
  { href: AppRoutes.employment, label: "Employment" },
  { href: AppRoutes.projects, label: "Projects" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation">
        <Link className="site-wordmark" href={AppRoutes.home}>
          Shaojian Liang
        </Link>
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
