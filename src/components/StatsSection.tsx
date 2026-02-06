import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Calendar, Briefcase, Star, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
    {
        icon: Calendar,
        value: 15,
        suffix: '+',
        label: 'Years Experience',
    },
    {
        icon: Briefcase,
        value: 2500,
        suffix: '+',
        label: 'Jobs Completed',
    },
    {
        icon: Star,
        value: 4.9,
        suffix: '',
        label: 'Average Rating',
        decimals: 1,
    },
    {
        icon: Clock,
        value: 60,
        suffix: 'min',
        label: 'Avg Response Time',
    },
];

export function StatsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Counter animation
            stats.forEach((stat, index) => {
                const countEl = countRefs.current[index];
                if (!countEl) return;

                const obj = { value: 0 };
                const decimals = stat.decimals || 0;

                gsap.to(obj, {
                    value: stat.value,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                        toggleActions: 'play none none reverse',
                    },
                    onUpdate: () => {
                        countEl.textContent = decimals > 0
                            ? obj.value.toFixed(decimals)
                            : Math.floor(obj.value).toLocaleString();
                    }
                });
            });

            // Fade in cards with stagger
            gsap.fromTo('.stat-card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    }
                }
            );

            // Icon pulse animation on scroll
            gsap.fromTo('.stat-icon',
                { scale: 0, rotation: -45 },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="stats"
            className="relative bg-royal py-16 lg:py-24 z-15 overflow-hidden"
        >
            {/* Subtle gradient line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/30 to-transparent" />

            <div className="px-6 lg:px-[10vw]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-card text-center group"
                        >
                            {/* Icon */}
                            <div className="stat-icon inline-flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 mb-4 border border-neon/30 bg-neon/5 group-hover:bg-neon/10 transition-colors">
                                <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-neon" />
                            </div>

                            {/* Value */}
                            <div className="flex items-baseline justify-center gap-1 mb-2">
                                <span
                                    ref={(el) => { countRefs.current[index] = el; }}
                                    className="text-offwhite font-sora font-extrabold text-3xl lg:text-4xl xl:text-5xl"
                                >
                                    0
                                </span>
                                <span className="text-neon font-sora font-bold text-xl lg:text-2xl">
                                    {stat.suffix}
                                </span>
                            </div>

                            {/* Label */}
                            <p className="text-offwhite/60 font-inter text-xs lg:text-sm uppercase tracking-wide">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
