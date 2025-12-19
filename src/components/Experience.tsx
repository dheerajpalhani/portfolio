"use client";

import { motion } from "framer-motion";
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "@/lib/data";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative bg-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    {/* <span className="text-green-400 font-mono">04. The Journey</span> */}
                    <h2 className="text-4xl font-bold mt-2">Experience & Bio</h2>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Experience Column */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-200">
                            <Briefcase className="text-blue-400" /> Career
                        </h3>
                        <div className="relative border-l border-gray-800 ml-3 space-y-12">
                            {EXPERIENCE.map((exp, idx) => (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="ml-8 relative"
                                >
                                    <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-[#0a0a0a] bg-blue-500" />
                                    <span className="text-sm text-blue-400 font-mono mb-1 block">{exp.period}</span>
                                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                    <span className="text-gray-400 text-sm mb-2 block">{exp.company}</span>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {exp.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-200">
                            <GraduationCap className="text-purple-400" /> Education
                        </h3>
                        <div className="relative border-l border-gray-800 ml-3 space-y-12">
                            {EDUCATION.map((edu, idx) => (
                                <motion.div
                                    key={edu.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="ml-8 relative"
                                >
                                    <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-[#0a0a0a] bg-purple-500" />
                                    <span className="text-sm text-purple-400 font-mono mb-1 block">{edu.period}</span>
                                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                    <span className="text-gray-400 text-sm mb-2 block">{edu.institution}</span>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {edu.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-200">
                            <Award className="text-yellow-400" /> Certifications
                        </h3>
                        <div className="grid gap-4">
                            {CERTIFICATIONS.map((cert, idx) => (
                                <motion.div
                                    key={cert.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass p-6 rounded-xl border border-white/5 hover:border-yellow-500/30 transition-colors"
                                >
                                    <h4 className="font-bold text-white mb-1">{cert.name}</h4>
                                    <div className="flex justify-between items-center text-sm text-gray-400">
                                        <span>{cert.issuer}</span>
                                        <span>{cert.date}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
