"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Sparkle {
    id: number;
    x: number;
    y: number;
    size: number;
}

export function CustomCursor() {
    const [sparkles, setSparkles] = useState<Sparkle[]>([]);
    const lastTimeRef = useRef(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const now = Date.now();
            // Rate limit particle creation to avoid too many DOM elements
            if (now - lastTimeRef.current > 30) {
                const newSparkle = {
                    id: now + Math.random(),
                    x: e.clientX,
                    y: e.clientY,
                    size: Math.random() * 10 + 5, // Random size between 5 and 15
                };
                setSparkles((prev) => [...prev, newSparkle].slice(-50)); // Keep max 50
                lastTimeRef.current = now;
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Cleanup old sparkles automatically via AnimatePresence exit or simple timeout?
    // Using AnimatePresence with a self-removing list is complex without a timer.
    // Instead, rely on the list slicing and the animation completion visually. A cleanup interval is safer.
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            setSparkles(prev => prev.filter(p => now - Math.floor(p.id) < 1000));
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            <AnimatePresence>
                {sparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        initial={{ opacity: 0.8, scale: 0, x: sparkle.x, y: sparkle.y }}
                        animate={{
                            opacity: 0,
                            scale: 1.5,
                            x: sparkle.x + (Math.random() - 0.5) * 60, // Scatter
                            y: sparkle.y + (Math.random() - 0.5) * 60,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute rounded-full bg-[#E6E6FA] shadow-[0_0_10px_#E6E6FA,0_0_20px_#E6E6FA]"
                        style={{
                            width: sparkle.size,
                            height: sparkle.size,
                            left: 0,
                            top: 0
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
