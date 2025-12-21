"use client";

import React, { useRef, useState } from 'react';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * TiltCard Component
 * Wraps content with a 3D tilt effect on mouse hover.
 */
export default function TiltCard({ children, className = "" }: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [glare, setGlare] = useState({ x: 0, y: 0, opacity: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        const tiltX = (y - 0.5) * 15; // Max 15 degrees
        const tiltY = (x - 0.5) * -15;

        setTilt({ x: tiltX, y: tiltY });
        setGlare({ x: x * 100, y: y * 100, opacity: 0.15 });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setGlare(prev => ({ ...prev, opacity: 0 }));
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative perspective-1000 transition-transform duration-200 ease-out ${className}`}
            style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
        >
            <div className="h-full relative overflow-hidden rounded-3xl">
                {children}

                {/* Glare Effect */}
                <div
                    className="pointer-events-none absolute inset-0 z-50 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.2) 0%, transparent 80%)`,
                        opacity: glare.opacity,
                    }}
                />
            </div>
        </div>
    );
}
