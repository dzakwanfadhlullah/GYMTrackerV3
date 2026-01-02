"use client";

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/Icon';

/**
 * Header Component: The "Smart Bar"
 * A reactive navigation bar that adapts to scroll state and includes high-tech micro-badges.
 */
export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [isScrolled, setIsScrolled] = useState(false);

    const sections = ['hero', 'features', 'pricing'];

    useEffect(() => {
        const handleScroll = () => {
            // Scroll spy logic
            const scrollPosition = window.scrollY + 200;
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(section);
                }
            }

            // Compression logic
            setIsScrolled(window.scrollY > 50);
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
        <nav className="fixed top-0 sm:top-6 left-0 right-0 z-50 px-0 sm:px-4 flex justify-center pointer-events-none transition-all duration-500">
            <div
                className={`
                    flex items-center justify-between px-4 sm:px-6 transition-all duration-500 pointer-events-auto relative
                    ${isScrolled
                        ? 'max-w-[540px] w-[95%] sm:w-full h-14 bg-background/80 backdrop-blur-2xl border-white/10 rounded-none sm:rounded-full mt-0 sm:mt-2 shadow-2xl'
                        : 'max-w-[620px] w-[95%] sm:w-full h-16 bg-background/40 backdrop-blur-md border border-white/5 rounded-none sm:rounded-full mt-0 sm:shadow-lg'
                    }
                    ${!isScrolled && 'sm:border-white/10'}
                `}
            >
                {/* Logo Area */}
                <div
                    className="flex items-center gap-3 z-50 cursor-pointer group"
                    onClick={() => scrollTo('hero')}
                >
                    <div className="relative">
                        <img
                            src="/logo.png"
                            alt="LiftNode Logo"
                            className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_#B6F09C]" />
                    </div>

                    <div className="flex flex-col">
                        <span className="font-black tracking-tighter text-base sm:text-lg text-white leading-none">
                            LIFTNODE
                        </span>
                        <span className="hidden sm:block text-[8px] font-bold text-primary tracking-[0.2em] mt-0.5 opacity-80 uppercase">
                            Beta v1
                        </span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center bg-white/5 rounded-full px-4 py-1.5 border border-white/5 gap-6">
                    {sections.map((section) => (
                        <span
                            key={section}
                            onClick={() => scrollTo(section)}
                            className={`
                                text-[10px] uppercase tracking-[0.15em] font-bold cursor-pointer transition-all
                                ${activeSection === section
                                    ? 'text-primary'
                                    : 'text-zinc-500 hover:text-zinc-300'
                                }
                            `}
                        >
                            {section === 'hero' ? 'Core' : section}
                        </span>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <a href="/liftnode-beta-v1.apk" download className="hidden sm:flex items-center gap-2 bg-white text-black font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg hover:bg-primary transition-all active:scale-95">
                        <Icon icon="mdi:android" className="size-4" />
                        <span>Get APK</span>
                    </a>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-white/50 hover:text-white transition-colors p-2"
                        aria-label="Toggle menu"
                    >
                        <Icon icon={mobileMenuOpen ? "solar:close-circle-bold" : "solar:hamburger-menu"} className="size-6" />
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
                    <div className="absolute top-[calc(100%+8px)] left-4 right-4 bg-zinc-900/95 backdrop-blur-3xl border border-white/10 p-4 rounded-3xl flex flex-col gap-2 shadow-2xl md:hidden animate-in fade-in zoom-in-95 duration-300">
                        {['CORE', 'FEATURES', 'PRICING'].map((item, idx) => {
                            const sectionId = idx === 0 ? 'hero' : item.toLowerCase();
                            const isActive = activeSection === sectionId;
                            return (
                                <button
                                    key={item}
                                    onClick={() => scrollTo(sectionId)}
                                    className={`
                                        flex items-center justify-between text-[11px] font-black tracking-widest p-4 rounded-2xl transition-all
                                        ${isActive ? 'bg-primary text-black' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}
                                    `}
                                >
                                    <span>{item}</span>
                                    {isActive && <Icon icon="solar:check-circle-bold" className="size-4" />}
                                </button>
                            );
                        })}
                        <div className="mt-2 h-px bg-white/5 w-full" />
                        <a href="/liftnode-beta-v1.apk" download className="flex items-center justify-center gap-3 bg-white text-black font-black text-[11px] tracking-widest p-4 rounded-2xl mt-2">
                            <Icon icon="mdi:android" className="size-5" />
                            <span>DOWNLOAD BETA APK</span>
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
}

