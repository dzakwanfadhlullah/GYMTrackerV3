import React from 'react';

/**
 * Footer Component
 * Static footer with links and large background watermark.
 */
export default function Footer() {
    return (
        <footer className="relative pt-32 pb-10 overflow-hidden">
            {/* Background Watermark */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none">
                <h1 className="text-[12vw] sm:text-[15vw] font-black text-white leading-none opacity-[0.03] whitespace-nowrap">
                    GYMTRACKER
                </h1>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
                <div className="font-bold text-xl tracking-tight text-white">GymTracker</div>

                <div className="flex gap-8 text-sm text-zinc-500">
                    <a href="#" className="hover:text-white transition-colors">
                        Privacy
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        Terms
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        Support
                    </a>
                </div>

                <div className="text-xs text-zinc-700">
                    © {new Date().getFullYear()} GymTracker Inc. All gains reserved.
                </div>
            </div>
        </footer>
    );
}
