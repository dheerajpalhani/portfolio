"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/data";

import { ArrowRight, Download, Cpu, Database, Code, Network } from "lucide-react";
import Typewriter from "typewriter-effect";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">

            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-blue-400 font-mono mb-4 block">Hello, I&apos;m</span>
                        <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tight">
                            {PROFILE.name}
                        </h1>
                        <h2 className="text-3xl md:text-6xl font-semibold mb-8 h-auto leading-tight">
                            <span className="text-gradient block h-[1.2em]">
                                <Typewriter
                                    options={{
                                        strings: ["AI & ML Engineer", "Software Developer", "Full Stack Dev"],
                                        autoStart: true,
                                        loop: true,
                                    }}
                                />
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                            {PROFILE.tagline}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a
                            href="#projects"
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-medium flex items-center gap-2 transition-all hover:scale-105"
                        >
                            View Projects <ArrowRight size={18} />
                        </a>
                        <a
                            href={PROFILE.resumeUrl}
                            className="px-8 py-3 border border-gray-700 hover:border-gray-500 rounded-full font-medium flex items-center gap-2 transition-all hover:scale-105"
                        >
                            Download CV <Download size={18} />
                        </a>
                    </motion.div>
                </div>

                {/* Visual Content - Floating Icons */}
                <div className="relative h-[400px] flex items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="relative w-64 h-64 md:w-80 md:h-80 border border-dashed border-gray-700 rounded-full"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] p-3 rounded-full border border-gray-800">
                            <Cpu className="text-blue-400" size={32} />
                        </div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-[#0a0a0a] p-3 rounded-full border border-gray-800">
                            <Database className="text-purple-400" size={32} />
                        </div>
                        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] p-3 rounded-full border border-gray-800">
                            <Code className="text-green-400" size={32} />
                        </div>
                        <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] p-3 rounded-full border border-gray-800">
                            <Network className="text-cyan-400" size={32} />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="absolute inset-0 m-auto w-40 h-40 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-xl opacity-20 animate-pulse" />
                        <div className="glass w-32 h-32 rounded-2xl flex items-center justify-center border border-white/10 relative z-10">
                            <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">AI</span>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
