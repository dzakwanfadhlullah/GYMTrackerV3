import React from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';

const REVIEWS = [
    { name: "Alex M.", img: 45, text: "Best tracker since Strong app. The data visualization is exactly what I needed." },
    { name: "Sarah K.", img: 22, text: "Finally, a dark mode native app that doesn't blind me during early morning sessions." },
    { name: "James R.", img: 12, text: "The plate calculator alone is worth the download. So smooth." },
    { name: "Emily T.", img: 67, text: "Clean, fast, and no ads. This is how all utility apps should be built." },
    { name: "Marcus D.", img: 91, text: "The rest timer integration is seamless. Never missing a set interval again." },
];

/**
 * Reviews Component
 * Infinite horizontal scroll ticker for community testimonials.
 */
export default function Reviews() {
    return (
        <section className="py-16 bg-background border-y border-white/5 overflow-hidden group">
            <div className="max-w-7xl mx-auto mb-8 px-6 text-center">
                <h2 className="text-lg font-bold uppercase tracking-widest text-zinc-500">
                    Community Verdict
                </h2>
            </div>

            <div className="relative w-full overflow-hidden whitespace-nowrap">
                {/* Ticker Wrapper */}
                <div className="inline-flex gap-6 animate-scroll">
                    {[...REVIEWS, ...REVIEWS].map((review, i) => (
                        <div
                            key={i}
                            className="w-80 bg-card border border-zinc-800 p-6 rounded-2xl shrink-0 whitespace-normal hover:border-primary/50 transition-colors cursor-default"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="relative size-10 rounded-full grayscale overflow-hidden bg-zinc-800">
                                    <Image
                                        alt={review.name}
                                        src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${review.img}.jpg`}
                                        fill
                                        sizes="40px"
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">{review.name}</div>
                                    <div className="flex gap-0.5 text-primary text-[10px]">
                                        {[1, 2, 3, 4, 5].map(star => <Icon key={star} icon="solar:star-bold" />)}
                                    </div>
                                </div>
                            </div>
                            <p className="text-zinc-400 text-sm italic">"{review.text}"</p>
                        </div>
                    ))}
                </div>

                {/* Gradient Masks */}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
            </div>
        </section>
    );
}
