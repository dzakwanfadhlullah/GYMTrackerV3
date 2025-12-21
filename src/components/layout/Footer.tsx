"use client";

import React from 'react';
import Icon from '@/components/ui/Icon';

/**
 * Footer Component
 * Clean, high-performance interface with minimal visual noise.
 */
export default function Footer() {
    const currentYear = new Date().getFullYear();

    const sections = [
        {
            title: "Navigation",
            links: ["Hero", "Features", "Pricing"]
        },
        {
            title: "Legal",
            links: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
        },
        {
            title: "Connect",
            links: ["Twitter", "Instagram", "Discord", "GitHub"]
        }
    ];

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="py-12 px-6 bg-zinc-950 border-t border-white/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Brand Section */}
                    <div className="md:col-span-5 space-y-6">
                        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollTo('hero')}>
                            <div className="relative">
                                <img src="/logo.png" alt="LiftNode" className="size-8 object-contain opacity-90 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute -inset-2 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="font-bold tracking-tight text-white text-lg">LIFTNODE</span>
                        </div>

                        <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                            High-bandwidth workout telemetry for those who demand precision.
                            Redefining human potential through data.
                        </p>

                        <div className="flex gap-4 pt-2">
                            {['mdi:twitter', 'mdi:instagram', 'mdi:discord', 'mdi:github'].map((icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="text-zinc-500 hover:text-primary transition-colors duration-200"
                                >
                                    <Icon icon={icon} className="size-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Section */}
                    <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 md:pl-12">
                        {sections.map((section, i) => (
                            <div key={i} className="space-y-4">
                                <h4 className="text-sm font-semibold text-white tracking-wide">
                                    {section.title}
                                </h4>
                                <ul className="space-y-3">
                                    {section.links.map((link, j) => (
                                        <li key={j}>
                                            <a
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    scrollTo(link.toLowerCase());
                                                }}
                                                className="text-sm text-zinc-500 hover:text-white transition-colors block"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-zinc-600 font-medium">
                        © {currentYear} LiftNode Labs. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 rounded-full border border-white/5">
                        <div className="size-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">
                            Systems Nominal
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
