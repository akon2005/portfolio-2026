"use client";

import { motion } from "framer-motion";
import { RESUME_DATA } from "@/data/resume";
import { GraduationCap, School, BookOpen, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

// Define interface for education items to handle optional properties
interface EducationItem {
    school: string;
    degree: string;
    start: string;
    end: string;
    location?: string;
    grade?: string;
    description?: string;
    link?: string;
}

export function Education() {
    return (
        <section id="education" className="py-20 relative overflow-hidden">
            {/* Background Image */}
            <motion.div
                className="absolute inset-0 z-0 opacity-60"
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.6, 0.7, 0.6]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <img
                    src="/education-bg.svg"
                    alt=""
                    className="w-full h-full object-cover"
                />
            </motion.div>

            <div className="container px-4 md:px-6 max-w-5xl mx-auto relative z-10">
                <h2 className="text-3xl font-bold tracking-tight text-center mb-16">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                        Education Roadmap
                    </span>
                </h2>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-purple-500/50 to-transparent -translate-x-1/2 md:translate-x-0" />

                    <div className="space-y-12">
                        {RESUME_DATA.education.map((item, index) => {
                            const edu = item as EducationItem;
                            return (
                                <motion.div
                                    key={edu.school}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className={cn(
                                        "relative flex flex-col md:flex-row gap-8 items-center",
                                        index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    )}
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 shadow-[0_0_10px_theme(colors.primary.DEFAULT)] ring-4 ring-background" />

                                    {/* Content Card */}
                                    <div className="w-full md:w-[calc(50%-2rem)] pl-20 md:pl-0">
                                        <div className="bg-card/50 backdrop-blur-sm border border-border/50 p-6 rounded-2xl hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                                    {index === 0 ? <GraduationCap size={20} /> : index === 1 ? <School size={20} /> : <BookOpen size={20} />}
                                                </div>
                                                <span className="text-sm font-mono text-primary/80">{edu.start} - {edu.end}</span>
                                            </div>

                                            <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                                                {edu.link ? (
                                                    <a href={edu.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
                                                        {edu.school}
                                                        <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                ) : (
                                                    edu.school
                                                )}
                                            </h3>
                                            <p className="text-muted-foreground font-medium mb-2">{edu.degree}</p>

                                            {edu.grade && (
                                                <div className="inline-block px-3 py-1 bg-secondary rounded-full text-xs font-semibold mb-2">
                                                    {edu.grade}
                                                </div>
                                            )}

                                            {edu.description && (
                                                <p className="text-sm text-muted-foreground/80 leading-relaxed">
                                                    {edu.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Spacer for the other side */}
                                    <div className="hidden md:block w-[calc(50%-2rem)]" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section >
    );
}
