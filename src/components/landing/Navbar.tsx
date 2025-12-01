"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border/40"
        >
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 22H22L12 2Z" fill="currentColor" className="text-primary-foreground" />
                    </svg>
                </div>
                <span className="text-xl font-bold tracking-tight text-foreground">PrismLab</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</Link>
                <Link href="#solutions" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Solutions</Link>
                <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">Log in</Link>
                <Button className="shadow-lg shadow-primary/20">
                    Get Started
                </Button>
            </div>
        </motion.nav>
    );
}
