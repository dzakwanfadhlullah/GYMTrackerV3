"use client";

import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type AnimationType = 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale' | 'blur';

interface ScrollAnimationProps {
    children: React.ReactNode;
    type?: AnimationType;
    delay?: number;
    duration?: number;
    className?: string;
    threshold?: number;
}

/**
 * ScrollAnimation Component
 * Enhanced variety of scroll-triggered animations.
 */
export default function ScrollAnimation({
    children,
    type = 'fade',
    delay = 0,
    duration = 800,
    className = "",
}: ScrollAnimationProps) {
    const { ref, isVisible } = useScrollReveal();

    const getInitialStyles = () => {
        switch (type) {
            case 'slide-up':
                return { opacity: 0, transform: 'translateY(40px)' };
            case 'slide-left':
                return { opacity: 0, transform: 'translateX(40px)' };
            case 'slide-right':
                return { opacity: 0, transform: 'translateX(-40px)' };
            case 'scale':
                return { opacity: 0, transform: 'scale(0.9)' };
            case 'blur':
                return { opacity: 0, filter: 'blur(10px)', transform: 'translateY(20px)' };
            case 'fade':
            default:
                return { opacity: 0 };
        }
    };

    const getVisibleStyles = () => {
        const base = { opacity: 1, transform: 'none', filter: 'none' };
        return base;
    };

    const styles = isVisible ? getVisibleStyles() : getInitialStyles();

    return (
        <div
            ref={ref}
            className={className}
            style={{
                ...styles,
                transition: `all ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

interface StaggerContainerProps {
    children: React.ReactNode;
    delayStep?: number;
    startDelay?: number;
    type?: AnimationType;
    className?: string;
}

export function StaggerContainer({
    children,
    delayStep = 100,
    startDelay = 0,
    type = 'slide-up',
    className = "",
}: StaggerContainerProps) {
    return (
        <div className={className}>
            {React.Children.map(children, (child, index) => {
                if (React.isValidElement(child)) {
                    return (
                        <ScrollAnimation
                            type={type}
                            delay={startDelay + index * delayStep}
                        >
                            {child}
                        </ScrollAnimation>
                    );
                }
                return child;
            })}
        </div>
    );
}
