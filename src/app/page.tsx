import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutWork } from "@/components/sections/AboutWork";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <AboutWork />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
