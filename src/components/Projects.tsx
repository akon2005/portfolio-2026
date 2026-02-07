"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RESUME_DATA } from "@/data/resume";
import { Github, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<(typeof RESUME_DATA.projects)[0] | null>(null);

    // Helper to get fallback/placeholder images since real images might not exist in this context
    const getProjectImage = (title: string) => {
        // A simple deterministic way to pick a gradient or placeholder based on title length
        const seed = title.length % 5;
        const gradients = [
            "from-pink-500 to-rose-500",
            "from-indigo-500 to-purple-500",
            "from-blue-500 to-cyan-500",
            "from-emerald-500 to-green-500",
            "from-orange-500 to-amber-500",
        ];
        return gradients[seed];
    };

    return (
        <section id="projects" className="py-20 relative">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Projects</h2>
                    <p className="text-muted-foreground">Highlights of my technical achievements.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {RESUME_DATA.projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            layoutId={`project-card-${project.title}`}
                            onClick={() => setSelectedProject(project)}
                            className="group relative cursor-pointer pt-6"
                        >
                            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
                                {/* Image Placeholder */}
                                <div className={cn("h-48 w-full bg-gradient-to-br flex items-center justify-center relative overflow-hidden", getProjectImage(project.title))}>
                                    <project.icon className="text-white w-16 h-16 opacity-80 group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
                                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.techStack.slice(0, 3).map((tech) => (
                                            <span key={tech} className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-mono">
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 3 && (
                                            <span className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-mono">
                                                +{project.techStack.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Modal */}
                <AnimatePresence>
                    {selectedProject && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedProject(null)}
                                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            />
                            <motion.div
                                layoutId={`project-card-${selectedProject.title}`}
                                className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
                            >
                                <div className={cn("h-48 w-full bg-gradient-to-br flex items-center justify-center shrink-0", getProjectImage(selectedProject.title))}>
                                    <selectedProject.icon className="text-white w-20 h-20 opacity-90" />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setSelectedProject(null); }}
                                        className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="p-6 md:p-8 overflow-y-auto">
                                    <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
                                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                                        {selectedProject.description}
                                    </p>

                                    <div className="mb-8">
                                        <h3 className="font-semibold mb-3">Tech Stack</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.techStack.map(tech => (
                                                <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <a
                                            href={selectedProject.link?.href}
                                            target="_blank"
                                            className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                                        >
                                            <Github className="w-4 h-4 mr-2" /> View Source
                                        </a>
                                        {/* Add Live Demo button if link exists, currently resume data structure is simple link object */}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
