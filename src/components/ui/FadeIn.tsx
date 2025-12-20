"use client";

import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
}

/**
 * FadeIn Component
 * Wrapper that reveals children with a fade and slide-up animation when scrolled into view.
 */
export default function FadeIn({ children, delay = 0 }: FadeInProps) {
    const { ref, isVisible } = useScrollReveal();

    return (
        <div
            ref={ref}
            style={{
                transitionDelay: `${delay}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)'
            }}
        >
            {children}
        </div>
    );
}
