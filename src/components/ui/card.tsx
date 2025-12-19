"use client";

import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card = ({ children, className }: CardProps) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={cn(
                "glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/50 transition-colors duration-300",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
};
