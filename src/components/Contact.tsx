"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/lib/data";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate network delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Construct mailto link
        const email = PROFILE.social.email.replace("mailto:", "");
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;

        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;

        setIsSubmitting(false);
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });

        // Reset status after 3 seconds
        setTimeout(() => setStatus("idle"), 3000);
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">

            {/* Ambient Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6">
                        Let&apos;s Build Something Amazing
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Have a project in mind or just want to chat about AI? Drop me a message and let&apos;s create the future together.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                >
                    {/* Glowing Border Container */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl opacity-30 blur-lg group-hover:opacity-50 transition duration-1000" />

                    <div className="relative glass-card p-8 md:p-12 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        suppressHydrationWarning
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        suppressHydrationWarning
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-semibold text-gray-300 tracking-wide uppercase">Your Message</label>
                                <textarea
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    suppressHydrationWarning
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent transition-all duration-300 hover:bg-white/10 resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                suppressHydrationWarning
                                className={`w-full py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl font-bold text-white text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed`}
                            >
                                <span className="relative z-10">
                                    {isSubmitting ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
                                </span>
                                <Send size={20} className={`relative z-10 transition-transform ${isSubmitting ? "animate-pulse" : "group-hover:translate-x-1"}`} />
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>
                        </form>

                        <div className="mt-12 flex justify-center items-center gap-8 border-t border-white/10 pt-10">
                            {[
                                { icon: Github, href: PROFILE.social.github, color: "hover:text-white" },
                                { icon: Linkedin, href: PROFILE.social.linkedin, color: "hover:text-blue-400" },
                                { icon: Mail, href: PROFILE.social.email, color: "hover:text-purple-400" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    className={`p-4 bg-white/5 rounded-full border border-white/10 text-gray-400 ${social.color} hover:scale-110 hover:bg-white/10 transition-all duration-300 backdrop-blur-md group`}
                                >
                                    <social.icon size={24} className="group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
