import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Phone } from 'lucide-react';

interface MobileNavProps {
    onNavigate: (sectionId: string) => void;
}

const navLinks = [
    { label: 'Services', target: 'heating' },
    { label: 'Coverage', target: 'contact' },
    { label: 'Reviews', target: 'testimonials' },
    { label: 'Contact', target: 'contact' },
];

export function MobileNav({ onNavigate }: MobileNavProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuRef.current) return;

        if (isOpen) {
            document.body.style.overflow = 'hidden';

            // Animate menu in
            gsap.fromTo(menuRef.current,
                { clipPath: 'circle(0% at calc(100% - 40px) 40px)' },
                { clipPath: 'circle(150% at calc(100% - 40px) 40px)', duration: 0.5, ease: 'power3.inOut' }
            );

            // Animate links
            gsap.fromTo('.mobile-nav-link',
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.2, ease: 'power2.out' }
            );
        } else {
            document.body.style.overflow = '';

            gsap.to(menuRef.current,
                { clipPath: 'circle(0% at calc(100% - 40px) 40px)', duration: 0.4, ease: 'power3.inOut' }
            );
        }
    }, [isOpen]);

    const handleLinkClick = (target: string) => {
        setIsOpen(false);
        setTimeout(() => onNavigate(target), 400);
    };

    return (
        <div className="lg:hidden">
            {/* Hamburger button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-6 right-6 z-[101] w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                aria-label="Toggle menu"
            >
                <span
                    className={`w-6 h-0.5 bg-offwhite transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                        }`}
                />
                <span
                    className={`w-6 h-0.5 bg-offwhite transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                        }`}
                />
                <span
                    className={`w-6 h-0.5 bg-offwhite transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                        }`}
                />
            </button>

            {/* Full-screen menu */}
            <div
                ref={menuRef}
                className="fixed inset-0 z-[100] bg-royal"
                style={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            >
                <div className="h-full flex flex-col justify-center px-8">
                    {/* Nav links */}
                    <nav ref={linksRef} className="space-y-6">
                        {navLinks.map((link) => (
                            <button
                                key={link.target}
                                onClick={() => handleLinkClick(link.target)}
                                className="mobile-nav-link block text-offwhite font-sora font-bold text-4xl hover:text-neon transition-colors"
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* Phone CTA */}
                    <a
                        href="tel:01415551234"
                        className="mobile-nav-link mt-12 inline-flex items-center gap-3 text-neon font-sora font-semibold text-lg"
                    >
                        <Phone className="w-5 h-5" />
                        0141 555 1234
                    </a>

                    {/* Decorative elements */}
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="w-full h-px bg-gradient-to-r from-neon/30 via-neon to-neon/30 mb-4" />
                        <p className="text-offwhite/40 text-xs">
                            Available 24/7 for emergencies
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
