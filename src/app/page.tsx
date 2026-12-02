import { Hero } from "@/components/hero";
import { About, Stack } from "@/components/about-stack";
import { Projects } from "@/components/projects";
import { Contact, Footer } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
