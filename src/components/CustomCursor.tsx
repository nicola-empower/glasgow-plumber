import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Check for touch device
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) return;

        const cursor = cursorRef.current;
        const cursorDot = cursorDotRef.current;
        if (!cursor || !cursorDot) return;

        // Hide default cursor
        document.body.style.cursor = 'none';

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        // Smooth follow animation
        const animate = () => {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;

            cursorX += dx * 0.15;
            cursorY += dy * 0.15;

            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

            requestAnimationFrame(animate);
        };
        animate();

        // Track mouse position
        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        // Magnetic effect for buttons
        const magneticElements = document.querySelectorAll('[data-magnetic]');

        magneticElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 2.5, backgroundColor: 'rgba(207, 255, 0, 0.15)', duration: 0.3 });
                gsap.to(cursorDot, { scale: 0, duration: 0.3 });
            });

            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });
                gsap.to(cursorDot, { scale: 1, duration: 0.3 });
                gsap.to(el, { x: 0, y: 0, duration: 0.3 });
            });

            el.addEventListener('mousemove', (e: Event) => {
                const mouseEvent = e as MouseEvent;
                const rect = (el as HTMLElement).getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (mouseEvent.clientX - centerX) * 0.2;
                const deltaY = (mouseEvent.clientY - centerY) * 0.2;

                gsap.to(el, { x: deltaX, y: deltaY, duration: 0.2 });
            });
        });

        // Hover effect for links and buttons
        const interactiveElements = document.querySelectorAll('a, button:not([data-magnetic])');

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 1.5, borderColor: '#CFFF00', duration: 0.3 });
            });

            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, borderColor: 'rgba(245, 247, 255, 0.4)', duration: 0.3 });
            });
        });

        document.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.body.style.cursor = 'auto';
        };
    }, []);

    return (
        <>
            {/* Outer cursor ring */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 pointer-events-none z-[9998] rounded-full border border-offwhite/40 hidden lg:block"
                style={{ willChange: 'transform' }}
            />
            {/* Inner cursor dot */}
            <div
                ref={cursorDotRef}
                className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 pointer-events-none z-[9998] rounded-full bg-neon hidden lg:block"
                style={{ willChange: 'transform' }}
            />
        </>
    );
}
