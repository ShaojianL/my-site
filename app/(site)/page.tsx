import type { Metadata } from "next";
import Image from "next/image";
import ProfileFrame from "@/app/components/ProfileFrame";
import Terminal from "@/app/components/Terminal";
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
  title: "Shaojian Liang",
  description: "Hi, I'm Shaojian Liang. Solving problems is magic to me.",
};

export default function Home() {
  return (
    <>
      <Terminal />
      <main className="hero">
        <ProfileFrame alt="Shaojian Liang" src={profilePicture} />
        <div className="hero-intro">
          <h1>Shaojian Liang</h1>
          <p className="hero-tagline">Software developer</p>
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
