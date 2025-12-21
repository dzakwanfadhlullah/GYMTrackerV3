"use client";

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/Icon';

/**
 * Footer Component: The "System Dashboard"
 * A high-tech diagnostic-style footer that reinforces the app's technical precision.
 */
export default function Footer() {
    const currentYear = new Date().getFullYear();
    const [systemLoad, setSystemLoad] = useState(12);

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemLoad(Math.floor(Math.random() * 5) + 10);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const sections = [
        {
            title: "Navigation",
            links: ["Features", "Pricing", "Reviews", "Support"]
        },
        {
            title: "Legal_Core",
            links: ["Privacy Policy", "Terms of Service"]
        }
    ];

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="pt-24 pb-8 px-6 bg-background relative overflow-hidden border-t border-white/5">
            {/* Background Scanner Effect */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan" style={{ animation: 'scan 4s linear infinite' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">

                    {/* Brand & Diagnostics Panel */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="p-4 sm:p-6 bg-zinc-900/50 border border-white/10 rounded-2xl relative group overflow-hidden">
                            {/* Decorative Corners */}
                            <div className="absolute top-0 left-0 size-2 border-t-2 border-l-2 border-primary/40" />
                            <div className="absolute bottom-0 right-0 size-2 border-b-2 border-r-2 border-primary/40" />

                            <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => scrollTo('hero')}>
                                <img src="/logo.png" alt="LiftNode" className="size-6 object-contain" />
                                <span className="font-bold tracking-tight text-white uppercase">LIFTNODE_OS</span>
                            </div>

                            <p className="text-zinc-500 text-xs leading-relaxed uppercase tracking-widest mb-6">
                                High-bandwidth workout telemetry. Redefining human potential through precise data architecture.
                            </p>

                            {/* System Status Display */}
                            <div className="grid grid-cols-2 xs:grid-cols-3 gap-4 border-t border-white/5 pt-6">
                                <div>
                                    <div className="text-[8px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-1">Status</div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                                        <span className="text-[10px] font-bold text-white uppercase">Active</span>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[8px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-1">Load</div>
                                    <span className="text-[10px] font-bold text-white tracking-widest">{systemLoad}%</span>
                                </div>
                                <div className="hidden xs:block">
                                    <div className="text-[8px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-1">Uptime</div>
                                    <span className="text-[10px] font-bold text-white tracking-widest">99.98%</span>
                                </div>
                            </div>
                        </div>

                        {/* Social Frequency Modulators */}
                        <div className="flex gap-3">
                            {['mdi:twitter', 'mdi:instagram', 'mdi:discord', 'mdi:github'].map((icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="size-10 bg-zinc-900 border border-white/5 rounded-lg flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary/40 transition-all duration-300 group"
                                >
                                    <Icon icon={icon} className="size-4 group-hover:scale-110" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Technical Links */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {sections.map((section, i) => (
                            <div key={i} className="space-y-6">
                                <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] flex items-center gap-2">
                                    <div className="w-1 h-3 bg-primary/40" />
                                    {section.title}
                                </h4>
                                <ul className="space-y-3">
                                    {section.links.map((link, j) => (
                                        <li key={j}>
                                            <a
                                                href={`#${link.toLowerCase().replace(' ', '-')}`}
                                                className="text-xs font-semibold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest"
                                            >
                                                {`> ${link}`}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Terminal Badge */}
                        <div className="hidden md:block p-4 border border-white/5 rounded-xl bg-zinc-900/30">
                            <div className="text-[8px] font-bold text-zinc-600 mb-2 tracking-widest uppercase text-right">System_Ver</div>
                            <div className="text-xl font-bold text-white/10 text-right leading-none">V03</div>
                            <div className="mt-4 flex justify-end">
                                <div className="px-2 py-0.5 bg-primary/10 rounded flex items-center gap-1">
                                    <div className="size-1 bg-primary rounded-full" />
                                    <span className="text-[8px] font-bold text-primary uppercase">Safe__Mode</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Protocol */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[9px] font-bold text-zinc-600 tracking-widest uppercase text-center md:text-left leading-relaxed">
                        [© {currentYear} LiftNode Labs] <span className="hidden sm:inline">//</span> <br className="sm:hidden" /> [Built for the 1%] <span className="hidden sm:inline">//</span> <br className="sm:hidden" /> [No AI bias detected]
                    </p>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/5 to-transparent mx-8 hidden md:block" />
                    <div className="flex gap-6">
                        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">
                            Loc: GLOBAL-NET
                        </span>
                        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest cursor-wait hover:text-primary transition-colors">
                            Ping: 14ms
                        </span>
                    </div>
                </div>
            </div>

            {/* Corner Decorative Element */}
            <div className="absolute bottom-0 right-0 p-4 opacity-5">
                <div className="text-[150px] font-bold leading-none select-none">LN</div>
            </div>

            <style jsx>{`
                @keyframes scan {
                    0% { transform: translateY(0); opacity: 0; }
                    50% { opacity: 1; }
                    100% { transform: translateY(500px); opacity: 0; }
                }
            `}</style>
        </footer>
    );
}
