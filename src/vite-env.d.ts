// GSAP type declarations (silencing strict type errors)
declare module 'gsap';
declare module 'gsap/ScrollTrigger';
declare module 'gsap/ScrollToPlugin';

// CSS modules
declare module '*.css' {
    const content: { [className: string]: string };
    export default content;
}

declare module 'lucide-react';
