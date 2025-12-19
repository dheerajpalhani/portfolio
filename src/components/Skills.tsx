"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative bg-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    {/*<span className="text-purple-400 font-mono">02. Technical Arsenal</span> */}
                    <h2 className="text-4xl font-bold mt-2">Skills & Expertise</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {SKILLS.map((category, idx) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass rounded-2xl p-8"
                        >
                            <h3 className="text-xl font-bold mb-6 text-blue-200 border-b border-white/10 pb-2">
                                {category.category}
                            </h3>
                            <div className="space-y-4">
                                {category.items.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-300">{skill.name}</span>
                                            <span className="text-gray-500">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                transition={{ duration: 1, ease: "easeOut" }}
                                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
