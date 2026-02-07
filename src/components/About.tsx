"use client";

import { motion } from "framer-motion";
import { RESUME_DATA } from "@/data/resume";
import { Code, Cpu, Globe } from "lucide-react";

const stats = [
    { label: "Projects Built", value: "10+", icon: Code },
    { label: "AI Accuracy", value: "95%", icon: Cpu },
    { label: "Internships", value: "2", icon: Globe },
];

export function About() {
    return (
        <section id="about" className="py-20 bg-secondary/30 relative overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight mb-6 relative">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                                About Me
                            </span>
                            <span className="absolute -bottom-2 left-0 w-20 h-1 bg-primary rounded-full"></span>
                        </h2>
                        <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                {RESUME_DATA.about}
                            </p>
                            <p>
                                I believe in a "user-first" approach to development, ensuring that every line of code serves a purpose.
                                My journey in Tech started with {RESUME_DATA.education[1].school}, and has since evolved into a passion for building scalable solutions.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-3 gap-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-background/50 backdrop-blur-sm border border-border p-4 rounded-xl text-center hover:border-primary/50 transition-colors"
                                >
                                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                    >
                        <div className="aspect-square relative rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-500 group">
                            {/* Placeholder for actual image if available, else standard avatar */}
                            <img
                                src={RESUME_DATA.avatarUrl}
                                alt={RESUME_DATA.name}
                                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                            <div className="absolute bottom-6 left-6 text-white pointer-events-none">
                                <div className="font-bold text-xl">{RESUME_DATA.name}</div>
                                <div className="text-sm opacity-80">{RESUME_DATA.title}</div>
                            </div>
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-dashed border-primary/30 rounded-2xl"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
