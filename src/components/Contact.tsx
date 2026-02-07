"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RESUME_DATA } from "@/data/resume";
import { Mail, Send, Copy, Check, Github, Linkedin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function Contact() {
    const [copied, setCopied] = useState(false);
    const [phoneCopied, setPhoneCopied] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(RESUME_DATA.contact.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleCopyPhone = () => {
        navigator.clipboard.writeText(RESUME_DATA.contact.tel);
        setPhoneCopied(true);
        setTimeout(() => setPhoneCopied(false), 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="contact" className="py-20 bg-secondary/30 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-24">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight mb-6">Let&apos;s Connect</h2>
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                            I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                        </p>

                        <div className="mb-8">
                            <div className="flex items-center gap-4 mb-4 group cursor-pointer" onClick={handleCopyEmail}>
                                <div className="p-3 bg-background border border-border rounded-lg group-hover:border-primary/50 transition-colors">
                                    <Mail className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <div className="text-sm text-muted-foreground">Email</div>
                                    <div className="font-medium flex items-center gap-2">
                                        {RESUME_DATA.contact.email}
                                        {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mb-4 group cursor-pointer" onClick={handleCopyPhone}>
                                <div className="p-3 bg-background border border-border rounded-lg group-hover:border-primary/50 transition-colors">
                                    <Phone className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <div className="text-sm text-muted-foreground">Phone</div>
                                    <div className="font-medium flex items-center gap-2">
                                        {RESUME_DATA.contact.tel}
                                        {phoneCopied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            {RESUME_DATA.contact.social.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-background border border-border rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
                                    aria-label={social.name}
                                >
                                    <social.icon className="w-6 h-6" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-card border border-border rounded-2xl p-8 shadow-sm"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || submitted}
                                className={cn(
                                    "w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all",
                                    submitted
                                        ? "bg-green-500 hover:bg-green-600 text-white"
                                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                                )}
                            >
                                {isSubmitting ? (
                                    <span className="animate-pulse">Sending...</span>
                                ) : submitted ? (
                                    <>
                                        Sent! <Check className="w-5 h-5" />
                                    </>
                                ) : (
                                    <>
                                        Send Message <Send className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
