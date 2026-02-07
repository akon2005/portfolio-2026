import { motion } from "framer-motion";
import { RESUME_DATA } from "../data/resume";
import { Github, ExternalLink } from "lucide-react";

export const Projects = () => {
    return (
        <section id="work" className="py-24 bg-card/30">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured Projects</h2>
                    <p className="text-white/60">A selection of my recent work</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {RESUME_DATA.projects.map((project, index) => {
                        const Icon = project.icon;
                        return (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:translate-y-[-5px] transition-all duration-300"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-primary/20 rounded-xl">
                                        <Icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <div className="flex gap-2">
                                        <a href={project.link.href} className="p-2 hover:text-white text-white/50 transition-colors">
                                            <Github className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>

                                <p className="text-white/60 text-sm mb-6 leading-relaxed line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-white/80 border border-white/5">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};
