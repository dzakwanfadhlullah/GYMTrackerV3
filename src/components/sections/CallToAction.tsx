"use client";

import React from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * CallToAction Component
 * Final high-impact banner before the footer to drive conversions.
 */
export default function CallToAction() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <ScrollAnimation type="scale">
                    <div className="relative overflow-hidden bg-primary rounded-[3rem] p-12 sm:p-20 text-center">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 blur-[60px] rounded-full translate-y-1/2 -translate-x-1/2" />

                        {/* Content */}
                        <div className="relative z-10">
                            <h2 className="text-4xl sm:text-6xl font-bold font-heading text-black mb-6 leading-[1.1]">
                                Stop Guessing.<br />Start Growing.
                            </h2>
                            <p className="text-black/70 text-lg sm:text-xl max-w-xl mx-auto mb-10 font-medium">
                                Join thousands of athletes who use LiftNode to architect their strength and monitor every detail of their physical evolution.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="h-14 px-8 bg-black text-white rounded-full font-bold flex items-center justify-center gap-3 hover:translate-y-[-2px] transition-transform active:scale-95 shadow-xl">
                                    <Icon icon="mdi:apple" className="size-6" />
                                    <span>Download iOS</span>
                                </button>
                                <button className="h-14 px-8 bg-white/20 backdrop-blur-md border border-black/10 text-black rounded-full font-bold flex items-center justify-center gap-3 hover:bg-white/30 transition-colors active:scale-95">
                                    <Icon icon="mdi:android" className="size-6" />
                                    <span>Android coming soon</span>
                                </button>
                            </div>
                        </div>

                        {/* Sub-text */}
                        <div className="mt-12 text-black/40 text-sm font-bold uppercase tracking-widest">
                            No subscription required. Total focus included.
                        </div>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
