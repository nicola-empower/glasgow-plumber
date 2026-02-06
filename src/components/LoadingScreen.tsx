import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          onComplete();
        }
      });

      // Initial state
      gsap.set('.loading-letter', { y: 60, opacity: 0 });
      gsap.set('.loading-tagline', { opacity: 0, y: 20 });
      gsap.set('.loading-line', { scaleX: 0 });
      gsap.set('.loading-glow', { opacity: 0, scale: 0.8 });

      // Animate letters in with stagger
      tl.to('.loading-letter', {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: 'power3.out'
      }, 0.3);

      // Neon glow pulse
      tl.to('.loading-glow', {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out'
      }, 0.6);

      // Accent line expands
      tl.to('.loading-line', {
        scaleX: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, 0.7);

      // Tagline fades in
      tl.to('.loading-tagline', {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power2.out'
      }, 0.9);

      // Hold for a moment
      tl.to({}, { duration: 0.5 });

      // Exit animation
      tl.to('.loading-content', {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in'
      });

      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 0.6,
        ease: 'power3.inOut'
      }, '-=0.2');

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!isVisible) return null;

  const letters = 'Glasgow Plumbing'.split('');

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-royal flex items-center justify-center overflow-hidden"
    >
      {/* Animated background glow */}
      <div className="loading-glow absolute w-[600px] h-[600px] rounded-full bg-neon/10 blur-[120px]" />

      <div className="loading-content relative z-10 text-center">
        {/* Main title with letter animation */}
        <h1 className="font-sora font-extrabold text-4xl sm:text-5xl lg:text-7xl text-offwhite mb-4 overflow-hidden">
          {letters.map((letter, index) => (
            <span
              key={index}
              className={`loading-letter inline-block ${letter === ' ' ? 'w-4' : ''}`}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>

        {/* Accent line */}
        <div className="loading-line w-32 h-0.5 bg-neon mx-auto mb-6 origin-left" />

        {/* Tagline */}
        <p className="loading-tagline text-offwhite/60 font-inter text-sm sm:text-base tracking-wide">
          Fixed fast. Guaranteed workmanship.
        </p>
      </div>

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-8 h-8 border-l-2 border-t-2 border-neon/30" />
      <div className="absolute top-8 right-8 w-8 h-8 border-r-2 border-t-2 border-neon/30" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-l-2 border-b-2 border-neon/30" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-r-2 border-b-2 border-neon/30" />
    </div>
  );
}
