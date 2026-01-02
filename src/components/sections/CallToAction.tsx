"use client";

import React, { useState, useRef } from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * CallToAction Component
 * Final CTA banner with focus on free/privacy messaging and APK download.
 */
export default function CallToAction() {
    const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
    const btnRef = useRef<HTMLAnchorElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!btnRef.current) return;
        const btn = btnRef.current.getBoundingClientRect();
        const centerX = btn.left + btn.width / 2;
        const centerY = btn.top + btn.height / 2;
        const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

        if (dist < 100) {
            setMagneticPos({ x: (e.clientX - centerX) * 0.3, y: (e.clientY - centerY) * 0.3 });
        } else {
            setMagneticPos({ x: 0, y: 0 });
        }
    };

    return (
        <section className="py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <ScrollAnimation type="scale">
                    <div className="relative overflow-hidden bg-primary rounded-[3rem] p-12 sm:p-20 text-center">
                        {/* Decorative Radials */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 blur-[60px] rounded-full translate-y-1/2 -translate-x-1/2" />

                        {/* Content */}
                        <div className="relative z-10">
                            <h2 className="text-4xl sm:text-6xl font-bold text-black mb-6 leading-[1.1]">
                                Just You and<br />Your Gains.
                            </h2>
                            <p className="text-black/70 text-lg sm:text-xl max-w-xl mx-auto mb-10">
                                No account required. No cloud sync. No ads. Track your workouts with complete privacy—everything stays on your device.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/liftnode-beta-v1.apk"
                                    download
                                    ref={btnRef}
                                    onMouseMove={handleMouseMove}
                                    onMouseLeave={() => setMagneticPos({ x: 0, y: 0 })}
                                    style={{ transform: `translate(${magneticPos.x}px, ${magneticPos.y}px)` }}
                                    className="h-14 px-8 bg-black text-white rounded-full font-bold flex items-center justify-center gap-3 hover:shadow-xl transition-all active:scale-95"
                                >
                                    <Icon icon="mdi:android" className="size-6" />
                                    <span>Download Beta v1 (APK)</span>
                                </a>
                                <button className="h-14 px-8 bg-white/20 backdrop-blur-md border border-black/10 text-black rounded-full font-bold flex items-center justify-center gap-3 hover:bg-white/30 transition-colors active:scale-95">
                                    <Icon icon="mdi:apple" className="size-6" />
                                    <span>iOS Coming Soon</span>
                                </button>
                            </div>
                        </div>

                        {/* Sub-text */}
                        <div className="mt-12 text-black/40 text-sm font-semibold">
                            🟢 Beta v1 — Fully functional and ready for daily tracking
                        </div>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
