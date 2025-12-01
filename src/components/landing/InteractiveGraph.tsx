"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function InteractiveGraph() {
    const [dataPoints, setDataPoints] = useState<{ x: number; y: number }[]>([]);

    useEffect(() => {
        // Generate some initial data
        const points = [];
        for (let i = 0; i <= 20; i++) {
            points.push({ x: i * 5, y: 50 + Math.sin(i * 0.5) * 30 + Math.random() * 10 });
        }
        setDataPoints(points);
    }, []);

    // SVG Path generator
    const generatePath = (points: { x: number; y: number }[]) => {
        if (points.length === 0) return "";
        const d = points.map((p, i) =>
            `${i === 0 ? "M" : "L"} ${p.x}% ${100 - p.y}%`
        ).join(" ");
        return d;
    };

    return (
        <div className="relative w-full h-[300px] md:h-[400px] bg-card rounded-xl border border-border shadow-2xl overflow-hidden p-6">
            {/* Grid Lines */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <div key={`v-${i}`} className="border-r border-border/30 h-full w-full" />
                ))}
                {[...Array(5)].map((_, i) => (
                    <div key={`h-${i}`} className="border-b border-border/30 w-full h-full" />
                ))}
            </div>

            {/* Axis Labels */}
            <div className="absolute left-2 top-0 bottom-6 flex flex-col justify-between text-xs text-muted-foreground font-mono">
                <span>100</span>
                <span>50</span>
                <span>0</span>
            </div>
            <div className="absolute left-6 right-0 bottom-2 flex justify-between text-xs text-muted-foreground font-mono">
                <span>0s</span>
                <span>5s</span>
                <span>10s</span>
                <span>15s</span>
                <span>20s</span>
            </div>

            {/* Graph Area */}
            <div className="absolute inset-6 left-10 bottom-8">
                <svg className="w-full h-full overflow-visible">
                    {/* Gradient Fill */}
                    <defs>
                        <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    <motion.path
                        d={generatePath(dataPoints) + " L 100% 100% L 0% 100% Z"}
                        fill="url(#gradient)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    />

                    {/* Line */}
                    <motion.path
                        d={generatePath(dataPoints)}
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />

                    {/* Points */}
                    {dataPoints.map((p, i) => (
                        <motion.circle
                            key={i}
                            cx={`${p.x}%`}
                            cy={`${100 - p.y}%`}
                            r="4"
                            fill="var(--background)"
                            stroke="var(--primary)"
                            strokeWidth="2"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.5 + i * 0.05 }}
                            whileHover={{ scale: 1.5, fill: "var(--primary)" }}
                        />
                    ))}
                </svg>
            </div>

            {/* Floating Tooltip Simulation */}
            <motion.div
                className="absolute top-10 right-10 bg-popover/90 backdrop-blur text-popover-foreground p-3 rounded-lg shadow-lg border border-border text-xs font-mono"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
            >
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="font-semibold">Dataset A</span>
                </div>
                <div>R² = 0.985</div>
                <div>p &lt; 0.001</div>
            </motion.div>
        </div>
    );
}
