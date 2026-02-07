"use client";

import { motion } from "framer-motion";
import { RESUME_DATA } from "@/data/resume";
import { Briefcase, Calendar, ExternalLink } from "lucide-react";

export function Experience() {
    return (
        <section id="experience" className="py-20 bg-secondary/20">
            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold tracking-tight text-center mb-16">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                        Professional Journey
                    </span>
                </h2>

                <div className="relative border-l border-primary/20 ml-4 md:ml-10 space-y-12">
                    {RESUME_DATA.work.map((role, index) => (
                        <motion.div
                            key={role.company}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Dot */}
                            <span className="absolute -left-1.5 md:-left-2 top-0 md:top-1 h-3 w-3 md:h-4 md:w-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50"></span>

                            <div className="bg-card border border-border p-6 rounded-xl relative hover:border-primary/50 transition-colors">
                                {/* Arrow */}
                                <div className="absolute top-4 -left-2 w-4 h-4 bg-card border-b border-l border-border transform rotate-45 md:block hidden"></div>

                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold">
                                            <a href={role.link} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
                                                {role.company}
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </h3>
                                        <p className="text-primary font-medium">{role.title}</p>
                                    </div>
                                    <div className="flex items-center text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {role.start} - {role.end}
                                    </div>
                                </div>

                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    {role.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {role.badges?.map(badge => (
                                        <span key={badge} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium border border-primary/20">
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
