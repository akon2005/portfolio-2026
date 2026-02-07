"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type SkillCategory = "All" | "Frontend" | "Backend" | "AI/Tools";

const skillsData = [
    { name: "React.js", category: "Frontend", level: 90 },
    { name: "Next.js", category: "Frontend", level: 85 },
    { name: "Tailwind CSS", category: "Frontend", level: 95 },
    { name: "JavaScript", category: "Frontend", level: 90 },
    { name: "Python", category: "AI/Tools", level: 92 },
    { name: "OpenCV", category: "AI/Tools", level: 80 },
    { name: "Machine Learning", category: "AI/Tools", level: 75 },
    { name: "Node.js", category: "Backend", level: 85 },
    { name: "Express.js", category: "Backend", level: 80 },
    { name: "MongoDB", category: "Backend", level: 75 },
    { name: "Java", category: "Backend", level: 70 },
    { name: "Git/GitHub", category: "AI/Tools", level: 88 },
];

export function Skills() {
    const [filter, setFilter] = useState<SkillCategory>("All");

    const filteredSkills = skillsData.filter(
        (skill) => filter === "All" || skill.category === filter
    );

    return (
        <section id="skills" className="py-20">
            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Technical Proficiency</h2>
                    <p className="text-muted-foreground">My technical arsenal and expertise level.</p>
                </div>

                {/* Filters */}
                <div className="flex justify-center gap-2 mb-12 flex-wrap">
                    {(["All", "Frontend", "Backend", "AI/Tools"] as SkillCategory[]).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                filter === cat
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredSkills.map((skill) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                key={skill.name}
                                className="bg-card border border-border p-5 rounded-xl hover:shadow-md transition-all hover:border-emerald-400/50"
                            >
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-semibold text-lg">{skill.name}</span>
                                    <span className="text-sm text-primary font-mono">{skill.level}%</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
