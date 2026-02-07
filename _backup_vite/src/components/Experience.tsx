import { motion } from "framer-motion";
import { RESUME_DATA } from "../data/resume";
import { Briefcase, GraduationCap } from "lucide-react";

export const Experience = () => {
    return (
        <section id="experience" className="py-24 bg-card/30">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Experience & Education</h2>
                    <p className="text-white/60">My professional and academic journey</p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Work Experience */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-8">
                            <Briefcase className="w-6 h-6 text-primary" />
                            <h3 className="text-2xl font-bold">Work History</h3>
                        </div>
                        {RESUME_DATA.work.map((role, index) => (
                            <motion.div
                                key={role.company}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 border-l border-white/10 pb-8 last:pb-0 group"
                            >
                                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-primary group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                                <div className="bg-white/5 border border-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                        <h4 className="text-xl font-bold text-white">{role.company}</h4>
                                        <span className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary-light font-medium">
                                            {role.start} — {role.end}
                                        </span>
                                    </div>
                                    <p className="text-secondary font-medium mb-3">{role.title}</p>
                                    <p className="text-white/60 text-sm leading-relaxed">{role.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Education */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="w-6 h-6 text-secondary" />
                            <h3 className="text-2xl font-bold">Education</h3>
                        </div>
                        {RESUME_DATA.education.map((edu, index) => (
                            <motion.div
                                key={edu.school}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 border-l border-white/10 pb-8 last:pb-0 group"
                            >
                                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-secondary group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                <div className="bg-white/5 border border-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                        <h4 className="text-xl font-bold text-white">{edu.school}</h4>
                                        <span className="text-xs px-3 py-1 rounded-full bg-secondary/20 text-blue-300 font-medium">
                                            {edu.start} — {edu.end}
                                        </span>
                                    </div>
                                    <p className="text-secondary font-medium mb-1">{edu.degree}</p>
                                    {edu.grade && <p className="text-white/50 text-sm mb-2">{edu.grade}</p>}
                                    {edu.description && <p className="text-white/60 text-sm">{edu.description}</p>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
