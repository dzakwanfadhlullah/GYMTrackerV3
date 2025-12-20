"use client";

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/Icon';

/**
 * Header Component
 * Contains navigation, scroll spy logic, and mobile menu.
 */
export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    const sections = ['hero', 'features', 'pricing'];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(section);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = id === 'hero' ? 0 : element.offsetTop - 100;
            window.scrollTo({
                top: offset,
                behavior: 'smooth'
            });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav className="fixed top-6 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
            <div className="w-full max-w-[600px] h-16 bg-background/70 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-between px-6 shadow-2xl shadow-black/50 pointer-events-auto relative">
                {/* Logo / Home */}
                <div
                    className="font-bold tracking-tight text-lg z-50 cursor-pointer text-white"
                    onClick={() => scrollTo('hero')}
                >
                    GymTracker
                </div>

                {/* Desktop Nav */}
                <div className="hidden sm:flex items-center gap-6">
                    {sections.map((section) => (
                        <span
                            key={section}
                            onClick={() => scrollTo(section)}
                            className={`text-sm cursor-pointer transition-colors capitalize ${activeSection === section ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'}`}
                        >
                            {section === 'hero' ? 'Philosophy' : section}
                        </span>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex sm:hidden items-center">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-white focus:outline-none p-2"
                        aria-label="Toggle menu"
                    >
                        <Icon icon="solar:hamburger-menu" className="size-6" />
                    </button>
                </div>

                {/* Desktop Action Button */}
                <button className="hidden sm:block bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors shadow-[0_0_15px_-5px_#B6F09C]">
                    Get App
                </button>

                {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
                    <div className="absolute top-20 left-0 right-0 bg-card border border-border p-4 rounded-2xl flex flex-col gap-4 shadow-2xl sm:hidden animate-in fade-in slide-in-from-top-4 duration-200">
                        {['Philosophy', 'Features', 'Pricing'].map((item, idx) => {
                            const sectionId = idx === 0 ? 'hero' : item.toLowerCase();
                            return (
                                <span
                                    key={item}
                                    onClick={() => scrollTo(sectionId)}
                                    className={`text-sm cursor-pointer transition-colors p-3 hover:bg-white/5 rounded-lg ${activeSection === sectionId ? 'text-primary font-bold' : 'text-zinc-400'}`}
                                >
                                    {item}
                                </span>
                            );
                        })}
                        <button className="bg-primary text-black font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary/90 transition-colors w-full mt-2">
                            Get App
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}
