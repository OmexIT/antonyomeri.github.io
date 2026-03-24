import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Antony Omeri",
  description:
    "Get in touch with Antony Omeri for senior engineering leadership, advisory roles, co-founding opportunities, or conversation about fintech and AI.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
