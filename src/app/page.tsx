
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />

      <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border mt-20">
        <p>© {new Date().getFullYear()} Vinayak Tripathy. Built with Next.js, Tailwind & Framer Motion.</p>
      </footer>
    </>
  );
}
