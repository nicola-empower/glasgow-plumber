import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: 'Sarah M.',
        location: 'Bearsden',
        rating: 5,
        text: "Absolutely brilliant service. They fixed our boiler on a Sunday morning during the coldest week of the year. Can't thank them enough!",
        service: 'Emergency Heating',
    },
    {
        name: 'James K.',
        location: 'Glasgow West End',
        rating: 5,
        text: "Professional from start to finish. Clear pricing, on time, and left everything spotless. Will definitely use again.",
        service: 'Bathroom Plumbing',
    },
    {
        name: 'Linda & Tom W.',
        location: 'East Kilbride',
        rating: 5,
        text: "They sorted a drainage nightmare that two other companies couldn't fix. Worth every penny. Highly recommend!",
        service: 'Drainage',
    },
];

export function TestimonialsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger in cards
            gsap.fromTo('.testimonial-card',
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    }
                }
            );

            // Title animation
            gsap.fromTo('.testimonials-title',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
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
            id="testimonials"
            className="relative bg-royal py-20 lg:py-32 z-60 overflow-hidden"
        >
            {/* Background accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon/5 rounded-full blur-[100px]" />

            <div className="relative z-10 px-6 lg:px-[10vw]">
                {/* Section header */}
                <div className="testimonials-title text-center mb-12 lg:mb-16">
                    <p className="text-neon font-sora text-sm uppercase tracking-widest mb-3">
                        What customers say
                    </p>
                    <h2 className="text-offwhite font-sora font-bold text-3xl lg:text-4xl xl:text-5xl">
                        Trusted across Glasgow
                    </h2>
                </div>

                {/* Testimonial cards */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="testimonial-card group relative bg-royal-dark/50 backdrop-blur-sm border border-offwhite/10 p-6 lg:p-8 hover:border-neon/30 transition-colors duration-300"
                        >
                            {/* Quote mark */}
                            <div className="absolute top-4 right-4 text-neon/20 text-6xl font-serif leading-none">
                                "
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-neon text-neon" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-offwhite/80 font-inter text-sm lg:text-base leading-relaxed mb-6">
                                "{testimonial.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-offwhite font-sora font-semibold text-sm">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-offwhite/50 text-xs">
                                        {testimonial.location}
                                    </p>
                                </div>
                                <span className="text-neon/60 text-xs font-medium uppercase tracking-wide">
                                    {testimonial.service}
                                </span>
                            </div>

                            {/* Hover glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-t from-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

                {/* Google rating badge */}
                <div className="mt-10 lg:mt-14 flex justify-center">
                    <div className="flex items-center gap-3 bg-offwhite/5 px-5 py-3 border border-offwhite/10">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-neon text-neon" />
                            ))}
                        </div>
                        <span className="text-offwhite font-sora font-semibold">4.9</span>
                        <span className="text-offwhite/50 text-sm">from 120+ Google reviews</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
