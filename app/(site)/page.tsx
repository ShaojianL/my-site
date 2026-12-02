import type { Metadata } from "next";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import ProfileFrame from "@/app/components/ProfileFrame";
import Terminal, { TERMINAL_MESSAGE } from "@/app/components/Terminal";
import { LINKEDIN_URL, SITE_NAME, SITE_TAGLINE } from "@/app/lib/site";
import profilePicture from "@/public/MacintoshGroup-scaled-no-bg.png";
import sfuLogo from "@/public/SFU-block-logo.svg.png";
import cfiaLogo from "@/public/960px-CFIA_wordmark.png";
import sscLogo from "@/public/ssc_leaf-2.png";

const organizations = [
  { logo: sfuLogo, name: "Simon Fraser University", tag: "Education" },
  { logo: cfiaLogo, name: "Canadian Food Inspection Agency", tag: "Work" },
  { logo: sscLogo, name: "Shared Services Canada", tag: "Work" },
];

export const metadata: Metadata = {
  title: SITE_NAME,
  description: TERMINAL_MESSAGE,
};

export default function Home() {
  return (
    <>
      <Terminal />
      <main className="hero">
        <div className="hero-portrait">
          <ProfileFrame alt={SITE_NAME} src={profilePicture} />
          <a
            className="hero-linkedin"
            href={LINKEDIN_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaLinkedin aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
        <div className="hero-intro">
          <h1>{SITE_NAME}</h1>
          <p className="hero-tagline">{SITE_TAGLINE}</p>
          <ul className="hero-orgs">
            {organizations.map((org) => (
              <li key={org.name}>
                <span className="org-logo">
                  <Image alt="" src={org.logo} />
                </span>
                <span>{org.name}</span>
                <span className="org-tag">{org.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
