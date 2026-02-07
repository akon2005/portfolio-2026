import { motion } from "framer-motion";
import { RESUME_DATA } from "../data/resume";
import { MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export const About = () => {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-30"></div>
                        <div className="relative bg-card border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                            <h3 className="text-2xl font-bold font-display mb-6">Contact Info</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-white/70">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <span>{RESUME_DATA.location}</span>
                                </div>
                                <div className="flex items-center gap-4 text-white/70">
                                    <Mail className="w-5 h-5 text-primary" />
                                    <a href={`mailto:${RESUME_DATA.contact.email}`} className="hover:text-white transition-colors">
                                        {RESUME_DATA.contact.email}
                                    </a>
                                </div>
                                <div className="flex items-center gap-4 text-white/70">
                                    <Phone className="w-5 h-5 text-primary" />
                                    <a href={`tel:${RESUME_DATA.contact.tel}`} className="hover:text-white transition-colors">
                                        {RESUME_DATA.contact.tel}
                                    </a>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
                                {RESUME_DATA.contact.social.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/5"
                                        title={social.name}
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
                        Driven by <span className="text-gradient">Innovation</span>
                    </h2>
                    <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                        <p>
                            I am a {RESUME_DATA.title} from {RESUME_DATA.location}. {RESUME_DATA.about}
                        </p>
                        <p>
                            My journey involves a deep dive into {RESUME_DATA.skills.slice(0, 3).join(", ")} and creating meaningful applications.
                            {RESUME_DATA.work[0]?.description && ` Currently, I'm reflecting on my experience at ${RESUME_DATA.work[0].company}, where I ${RESUME_DATA.work[0].description.split('.')[0].toLowerCase()}.`}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
