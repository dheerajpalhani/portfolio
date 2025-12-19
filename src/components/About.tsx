"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/data";
import { Card } from "./ui/card";
import { Brain, Code2, Globe, Rocket } from "lucide-react";

const statsIcons = {
    "Focus": Brain,
    "Experience": Code2,
    "Projects": Rocket,
    "Learning": Globe
};

export default function About() {
    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    {/* <span className="text-blue-400 font-mono">01. About Me</span> */}
                    <h2 className="text-4xl font-bold mt-2">Driven by Innovation</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            {PROFILE.about.summary}
                        </p>
                        <p className="text-gray-400">
                            My approach combines rigorous technical analysis with creative problem-solving. I don't just write code; I engineer solutions that are scalable, efficient, and user-centric.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        {PROFILE.about.stats.map((stat, idx) => {
                            const Icon = statsIcons[stat.label as keyof typeof statsIcons] || Brain;
                            return (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (idx * 0.1) }}
                                >
                                    <Card className="h-full flex flex-col items-center justify-center text-center p-6 glass-card hover:bg-white/10 transition-all duration-300 group">
                                        <div className="w-14 h-14 min-w-14 min-h-14 shrink-0 mx-auto flex items-center justify-center bg-blue-500/10 rounded-full mb-3 group-hover:scale-110 transition-transform duration-300">
                                            <Icon className="text-blue-400" size={24} />
                                        </div>
                                        <h4 className="text-2xl font-bold text-white mb-1">{stat.value}</h4>
                                        <span className="text-sm text-gray-400">{stat.label}</span>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
