"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Zap,
    FileCheck,
    Share2,
    Calculator,
    Layers
} from "lucide-react";

const features = [
    {
        icon: <BarChart3 className="w-6 h-6" />,
        title: "Publication-Ready Graphs",
        description: "Export high-resolution figures (TIFF, EPS, PDF) that meet strict journal guidelines automatically."
    },
    {
        icon: <Calculator className="w-6 h-6" />,
        title: "Advanced Curve Fitting",
        description: "Non-linear regression made easy. Choose from 100+ equations or define your own custom models."
    },
    {
        icon: <Zap className="w-6 h-6" />,
        title: "Instant Analysis",
        description: "Real-time statistical updates as you modify data. t-tests, ANOVA, and more in a single click."
    },
    {
        icon: <Layers className="w-6 h-6" />,
        title: "Dataset Management",
        description: "Organize experiments with ease. Link raw data to final figures with full traceability."
    },
    {
        icon: <FileCheck className="w-6 h-6" />,
        title: "Smart Templates",
        description: "Save your favorite analysis pipelines and graph styles to reuse across experiments."
    },
    {
        icon: <Share2 className="w-6 h-6" />,
        title: "Collaborative Workspaces",
        description: "Share projects with your lab. Comment, review, and approve results in real-time."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Everything you need for <span className="text-primary">scientific discovery</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Built by researchers, for researchers. PrismLab streamlines the path from raw data to published results.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow group"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
