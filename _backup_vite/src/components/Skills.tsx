import { motion } from "framer-motion";
import { RESUME_DATA } from "../data/resume";
import { BadgeCheck } from "lucide-react";

export const Skills = () => {
    return (
        <section className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Technical Skills</h2>
                    <p className="text-white/60">Tools and technologies I use to build</p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                    {RESUME_DATA.skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.1, rotate: 2 }}
                            className="px-6 py-3 bg-white/5 border border-white/10 rounded-full flex items-center gap-2 hover:bg-primary/20 hover:border-primary/50 transition-all cursor-default"
                        >
                            <BadgeCheck className="w-4 h-4 text-primary" />
                            <span className="font-medium text-white/80">{skill}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
