import type { Metadata } from "next";
import Terminal from "./components/Terminal";

export const metadata: Metadata = {
  title: "Shaojian Liang",
  description: "Hi, I'm Shaojian Liang. Solving problems is magic to me.",
};

export default function Home() {
  return <Terminal />;
}
