
import { Dock, DockIcon } from "./components/ui/dock";
import { BentoGrid, BentoItem } from "./components/ui/bento-grid";
import { Spotlight } from "./components/ui/spotlight";
import { Grain } from "./components/ui/grain";
// import { ReactLenis } from "@studio-freight/react-lenis";
import { RESUME_DATA } from "./data/resume";
import {
  Home,
  User,
  Briefcase,
  Code,
  Mail,
  Github,
  Linkedin,
  Terminal,
  MapPin,
  Globe,
  ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";

function App() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black bg-dot-white/[0.2] relative overflow-x-hidden selection:bg-primary/30">
      <Grain />
      <Navbar />

      {/* Home / Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center py-20 px-4 min-h-screen">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

        {/* Radial Gradient overlay */}
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

        <div className="max-w-4xl w-full space-y-12 relative z-10">

          {/* Header */}
          <header className="flex flex-col items-start gap-6 mb-12 mt-12 md:mt-0">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-8xl font-display font-bold tracking-tight text-white"
            >
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-white">
                Vinayak
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl md:text-2xl text-neutral-400 max-w-lg leading-relaxed"
            >
              {RESUME_DATA.summary}
            </motion.p>
          </header>

          {/* Main Grid */}
          <BentoGrid className="max-w-4xl mx-auto">

            {/* 1. Profile / Map Widget (Large) */}
            <BentoItem
              className="md:col-span-2 md:row-span-1"
              title={RESUME_DATA.location}
              description="Base of Operations"
              header={
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 relative overflow-hidden group/image">
                  <div className="absolute inset-0 bg-grid-white/[0.02]" />
                  <MapPin className="absolute bottom-4 right-4 w-12 h-12 text-neutral-700 group-hover/image:text-primary transition-colors duration-500" />
                  <div className="p-6 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary blur-md opacity-50 rounded-full animate-pulse-slow"></div>
                        <img src={RESUME_DATA.avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full border-2 border-white/10 relative z-10" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-white">{RESUME_DATA.name}</h3>
                        <p className="text-sm text-neutral-400">{RESUME_DATA.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              }
              icon={<Globe className="h-4 w-4 text-neutral-500" />}
            />

            {/* 2. Skills Widget (Tall) */}
            <BentoItem
              className="md:col-span-1 md:row-span-2"
              title="Tech Stack"
              description="My Arsenal"
              header={
                <div className="flex flex-col gap-2 p-2 h-full overflow-hidden mask-gradient">
                  {RESUME_DATA.skills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-neutral-900/80 border border-white/5 px-3 py-2 rounded-lg text-xs text-neutral-300 font-mono hover:bg-white/10 hover:border-white/20 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              }
              icon={<Terminal className="h-4 w-4 text-neutral-500" />}
            />

            {/* 3. Projects Widgets */}
            {RESUME_DATA.projects.slice(0, 2).map((project, i) => (
              <BentoItem
                key={project.title}
                className={i === 0 ? "md:col-span-1" : "md:col-span-1"}
                title={project.title}
                description={project.techStack.join(" • ")}
                header={
                  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-violet-500/5 to-purple-500/5 border border-white/5 flex items-center justify-center group-hover/bento:bg-violet-500/20 transition-colors relative overflow-hidden">
                    <div className="absolute inset-0 bg-dot-white/[0.1] opacity-0 group-hover/bento:opacity-100 transition-opacity" />
                    <Code className="w-10 h-10 text-violet-400/50 group-hover/bento:text-violet-400 transition-all duration-300 group-hover/bento:scale-110" />
                  </div>
                }
                icon={<ExternalLink className="h-4 w-4 text-neutral-500" />}
              />
            ))}

            {/* 4. Experience Widget */}
            <BentoItem
              className="md:col-span-2"
              title="Experience"
              description="My Innovation Journey"
              header={
                <div className="flex flex-col gap-3 p-4 bg-neutral-900/50 rounded-xl h-full justify-center">
                  {RESUME_DATA.work.slice(0, 2).map(job => (
                    <div key={job.company} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0 group/job">
                      <div>
                        <div className="text-sm font-bold text-white group-hover/job:text-primary transition-colors">{job.company}</div>
                        <div className="text-xs text-neutral-500">{job.title}</div>
                      </div>
                      <div className="text-xs text-neutral-600 font-mono bg-white/5 px-2 py-1 rounded">{job.start} - {job.end}</div>
                    </div>
                  ))}
                </div>
              }
              icon={<Briefcase className="h-4 w-4 text-neutral-500" />}
            />

          </BentoGrid>

          <div className="flex justify-center mt-12 animate-bounce">
            <button onClick={() => scrollTo('about')} className="text-white/50 hover:text-white transition-colors">
              <span className="sr-only">Scroll down</span>
              ↓
            </button>
          </div>

        </div>
      </section>

      {/* Detailed Sections */}
      <About />
      <Experience />
      <Projects />
      <Contact />

      {/* Floating Dock */}
      <Dock>
        <DockIcon onClick={() => scrollTo('home')}><Home /></DockIcon>
        <DockIcon onClick={() => scrollTo('about')}><User /></DockIcon>
        <DockIcon onClick={() => scrollTo('experience')}><Briefcase /></DockIcon>
        <DockIcon onClick={() => scrollTo('work')}><Code /></DockIcon>
        <DockIcon onClick={() => scrollTo('contact')}><Mail /></DockIcon>
        <div className="w-[1px] h-full bg-white/10 mx-2"></div>
        <DockIcon onClick={() => window.open(RESUME_DATA.contact.social[0].url, '_blank')}><Linkedin /></DockIcon>
        <DockIcon onClick={() => window.open(RESUME_DATA.contact.social[1].url, '_blank')}><Github /></DockIcon>
      </Dock>
    </div>
  );
}

export default App;
