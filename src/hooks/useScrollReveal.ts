"use client";

import { useState, useEffect, useRef } from 'react';

/**
 * useScrollReveal Hook
 * Controls visibility based on IntersectionObserver with a failsafe timeout.
 */
export function useScrollReveal() {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Failsafe timeout to prevent invisible content on hydration errors
        const timer = setTimeout(() => setIsVisible(true), 500);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    clearTimeout(timer);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.05 }
        );

        const currentRef = ref.current;
        if (currentRef) observer.observe(currentRef);

        return () => {
            if (currentRef) observer.unobserve(currentRef);
            observer.disconnect();
            clearTimeout(timer);
        };
    }, []);

    return { ref, isVisible };
}
