"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { Card } from "./ui/card";
import { X, ExternalLink, Github } from "lucide-react";

export default function Projects() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    {/* <span className="text-cyan-400 font-mono">03. Selected Works</span> */}
                    <h2 className="text-4xl font-bold mt-2">Projects</h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PROJECTS.map((project) => (
                        <motion.div
                            layoutId={`card-container-${project.id}`}
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            className="cursor-pointer"
                        >
                            <Card className="h-full hover:bg-white/10 transition-colors">
                                <motion.div className="aspect-video bg-gray-800 rounded-lg mb-4 overflow-hidden relative group-hover:ring-2 ring-blue-500/50">
                                    {/* Placeholder for project image */}
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-gray-600 bg-gray-900">
                                            {project.title[0]}
                                        </div>
                                    )}
                                </motion.div>
                                <motion.h3 className="text-xl font-bold mb-2 text-white">{project.title}</motion.h3>
                                <motion.p className="text-gray-400 text-sm line-clamp-3 mb-4">{project.description}</motion.p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedId(null)}>
                            {PROJECTS.filter(p => p.id === selectedId).map(project => (
                                <motion.div
                                    layoutId={`card-container-${project.id}`}
                                    key={project.id}
                                    className="glass bg-[#111] max-w-2xl w-full rounded-2xl overflow-hidden relative border border-gray-700"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <button
                                        onClick={() => setSelectedId(null)}
                                        className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-white/20 transition-colors z-10"
                                    >
                                        <X size={20} />
                                    </button>

                                    <div className="p-8">
                                        {project.image && (
                                            <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                                        <div className="flex gap-2 mb-6">
                                            {project.tech.map((t) => (
                                                <span key={t} className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="space-y-4 text-gray-300 mb-8">
                                            <p>{project.description}</p>
                                            <div className="bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                                                <span className="text-blue-400 font-bold block mb-1">Impact</span>
                                                {project.impact}
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
                                            >
                                                <Github size={18} /> Code
                                            </a>
                                            {/*} <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-6 py-2 border border-gray-600 rounded-lg hover:bg-white/5 transition-colors"
                                            >
                                                <ExternalLink size={18} /> Demo
                                            </a> */}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    );
}
