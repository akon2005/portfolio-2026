import { motion } from "framer-motion";
import { RESUME_DATA } from "../data/resume";
import { Mail, Send } from "lucide-react";

export const Contact = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-card border border-white/10 rounded-3xl p-12 backdrop-blur-xl"
                >
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="w-8 h-8 text-primary" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's work together</h2>
                    <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <a
                        href={`mailto:${RESUME_DATA.contact.email}`}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary-dark transition-all hover:scale-105 active:scale-95"
                    >
                        Say Hello <Send className="w-4 h-4" />
                    </a>
                </motion.div>

                <footer className="mt-20 text-white/40 text-sm">
                    <p>© {new Date().getFullYear()} {RESUME_DATA.name}. Built with React, Tailwind & Framer Motion.</p>
                </footer>
            </div>
        </section>
    );
};
