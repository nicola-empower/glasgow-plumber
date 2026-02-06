import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import { Phone, MapPin, Mail, Clock, CheckCircle } from 'lucide-react';
import './App.css';

import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { MobileNav } from './components/MobileNav';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LegalModal, TermsContent, PrivacyContent } from './components/LegalModals';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Section data for services
const services = [
  {
    id: 'heating',
    headline: 'Heating',
    subheadline: 'Boiler repairs, servicing & installs - kept simple.',
    cta: 'Book heating work',
    microcopy: 'Gas Safe registered • Same-week availability',
    image: '/heating_boiler.jpg',
  },
  {
    id: 'drainage',
    headline: 'Drainage',
    subheadline: 'Unblocks, cleaning & repairs - flow restored fast.',
    cta: 'Book drainage work',
    microcopy: 'CCTV surveys • High-pressure jetting',
    image: '/drainage_pipes.jpg',
  },
  {
    id: 'gas',
    headline: 'Gas',
    subheadline: 'Safe, certified work - installs, leaks & checks.',
    cta: 'Book gas work',
    microcopy: 'Gas Safe Register • Insurance-backed guarantee',
    image: '/gas_stove.jpg',
  },
  {
    id: 'plumbing',
    headline: 'Plumbing',
    subheadline: 'Taps, toilets, pipes & leaks - sorted the same day.',
    cta: 'Book plumbing work',
    microcopy: 'Transparent pricing • Tidy, respectful service',
    image: '/plumbing_tap.jpg',
  },
];

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const contactRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const setServiceRef = (index: number) => (el: HTMLDivElement | null) => {
    serviceRefs.current[index] = el;
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Hero load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Vertical wordmark
      tl.fromTo('.hero-wordmark',
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        0
      );

      // Headline lines
      tl.fromTo('.hero-headline span',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
        0.15
      );

      // Subheadline
      tl.fromTo('.hero-subheadline',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        0.45
      );

      // CTA
      tl.fromTo('.hero-cta',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        0.55
      );

      // Hero image
      tl.fromTo('.hero-image',
        { x: 60, opacity: 0, scale: 1.03 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
        0.2
      );

      // Accent line
      tl.fromTo('.hero-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.4, ease: 'power2.out' },
        0.7
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven animations for pinned sections
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section exit animation
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset hero elements when scrolling back to top
            gsap.set('.hero-headline, .hero-subheadline, .hero-cta, .hero-image, .hero-line', {
              opacity: 1, x: 0, y: 0
            });
          }
        }
      });

      // Hero EXIT (70-100%)
      heroTl.fromTo('.hero-image',
        { x: 0, opacity: 1 },
        { x: '40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      heroTl.fromTo('.hero-headline',
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      heroTl.fromTo('.hero-subheadline',
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.72
      );
      heroTl.fromTo('.hero-cta',
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
      heroTl.fromTo('.hero-line',
        { scaleX: 1, opacity: 1 },
        { scaleX: 0, opacity: 0, ease: 'power2.in' },
        0.78
      );

      // Service sections animations
      serviceRefs.current.forEach((sectionRef, index) => {
        if (!sectionRef) return;

        const serviceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.6,
          }
        });

        // ENTRANCE (0-30%)
        serviceTl.fromTo(`.service-${index}-headline`,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' },
          0
        );
        serviceTl.fromTo(`.service-${index}-subheadline`,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' },
          0.05
        );
        serviceTl.fromTo(`.service-${index}-image`,
          { x: '60vw', opacity: 0, scale: 1.04 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        );
        serviceTl.fromTo(`.service-${index}-cta`,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.05
        );
        serviceTl.fromTo(`.service-${index}-line`,
          { scaleX: 0 },
          { scaleX: 1, ease: 'power2.out' },
          0.1
        );
        serviceTl.fromTo(`.service-${index}-micro`,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.15
        );

        // EXIT (70-100%)
        serviceTl.fromTo(`.service-${index}-headline`,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
        serviceTl.fromTo(`.service-${index}-subheadline`,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.72
        );
        serviceTl.fromTo(`.service-${index}-image`,
          { x: 0, opacity: 1 },
          { x: '40vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
        serviceTl.fromTo(`.service-${index}-cta`,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.75
        );
        serviceTl.fromTo(`.service-${index}-line`,
          { scaleX: 1, opacity: 1 },
          { scaleX: 0, opacity: 0, ease: 'power2.in' },
          0.78
        );
        serviceTl.fromTo(`.service-${index}-micro`,
          { y: 0, opacity: 1 },
          { y: 20, opacity: 0, ease: 'power2.in' },
          0.8
        );
      });

      // Contact section animation (flowing, not pinned)
      gsap.fromTo('.contact-content',
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.6,
          }
        }
      );

      gsap.fromTo('.contact-image',
        { x: '8vw', opacity: 0, scale: 1.03 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 75%',
            end: 'top 40%',
            scrub: 0.6,
          }
        }
      );

      // Global snap for pinned sections
      const pinned = ScrollTrigger.getAll().filter((st: any) => st.vars.pin).sort((a: any, b: any) => a.start - b.start);
      const maxScroll = ScrollTrigger.maxScroll(window);

      if (maxScroll && pinned.length > 0) {
        const pinnedRanges = pinned.map((st: any) => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value: number) => {
              const inPinned = pinnedRanges.some((r: { start: number; end: number; center: number }) => value >= r.start - 0.02 && value <= r.end + 0.02);
              if (!inPinned) return value;

              const target = pinnedRanges.reduce((closest: number, r: { start: number; end: number; center: number }) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
                pinnedRanges[0]?.center ?? 0
              );
              return target;
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: 'power2.out',
          }
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: element, offsetY: 0 },
        ease: 'power2.inOut'
      });
    }
  };

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Custom Cursor (desktop only) */}
      {!isLoading && <CustomCursor />}

      <div ref={mainRef} className="relative">
        {/* Noise overlay */}
        <div className="noise-overlay" />

        {/* Mobile Navigation */}
        <MobileNav onNavigate={scrollToSection} />

        {/* Persistent Header */}
        <header className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-10 py-6 flex justify-between items-center">
          <div className="text-offwhite font-sora font-bold text-lg lg:text-xl tracking-tight">
            Glasgow Plumbing Solutions
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection('heating')} className="text-offwhite/80 hover:text-offwhite text-sm font-medium transition-colors relative group">
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-offwhite/80 hover:text-offwhite text-sm font-medium transition-colors relative group">
              Coverage
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-offwhite/80 hover:text-offwhite text-sm font-medium transition-colors relative group">
              Reviews
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-offwhite/80 hover:text-offwhite text-sm font-medium transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all group-hover:w-full" />
            </button>
          </nav>
        </header>

        {/* Vertical Wordmark */}
        <div className="hero-wordmark fixed left-6 lg:left-10 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
          <span className="vertical-wordmark text-offwhite/40 font-sora text-xs tracking-[0.18em] uppercase">
            Glasgow Plumbing
          </span>
        </div>

        {/* Sticky Phone CTA */}
        <a
          href="tel:01415551234"
          className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-neon text-royal py-6 px-3 font-sora font-semibold text-xs tracking-wide uppercase writing-mode-vertical hidden lg:flex items-center gap-2 hover:bg-neon-dark transition-colors"
          style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}
        >
          <Phone className="w-4 h-4 rotate-90" />
          Call now
        </a>

        {/* Mobile Phone Button */}
        <a
          href="tel:01415551234"
          className="fixed bottom-6 right-6 z-50 bg-neon text-royal p-4 rounded-full lg:hidden shadow-lg"
        >
          <Phone className="w-6 h-6" />
        </a>

        {/* Section 1: Hero */}
        <section
          ref={heroRef}
          id="hero"
          className="section-pinned bg-royal z-10"
        >
          <div className="absolute inset-0 flex">
            {/* Left content */}
            <div className="w-full lg:w-[54vw] h-full flex flex-col justify-center px-6 lg:px-[10vw] pt-20 lg:pt-0">
              <h1 className="hero-headline text-offwhite font-sora font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] tracking-tight mb-6 lg:mb-8">
                <span className="block">Glasgow's most</span>
                <span className="block">reliable <span className="text-accent">plumber</span></span>
              </h1>
              <p className="hero-subheadline text-offwhite/70 font-inter text-base lg:text-lg xl:text-xl max-w-md mb-8 lg:mb-10">
                Fixed fast. Guaranteed workmanship. Available 24/7.
              </p>
              <button
                onClick={() => scrollToSection('contact')}
                className="hero-cta btn-primary w-fit mb-8 lg:mb-10"
                data-magnetic
              >
                Book a visit
              </button>
              <div className="hero-line w-24 lg:w-32 accent-line mb-6" />
              <p className="text-offwhite/50 text-xs lg:text-sm">
                Emergency callouts • Installations • Maintenance
              </p>
            </div>

            {/* Right image */}
            <div className="hidden lg:block absolute right-0 top-0 w-[46vw] h-full">
              <img
                src="/hero_plumber.jpg"
                alt="Professional plumber"
                className="hero-image w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Service Sections */}
        {services.map((service, index) => (
          <section
            key={service.id}
            ref={setServiceRef(index)}
            id={service.id}
            className="section-pinned bg-royal"
            style={{ zIndex: 20 + index * 10 }}
          >
            <div className="absolute inset-0 flex">
              {/* Left content */}
              <div className="w-full lg:w-[54vw] h-full flex flex-col justify-center px-6 lg:px-[10vw] pt-20 lg:pt-0">
                <h2 className={`service-${index}-headline text-accent font-sora font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] tracking-tight mb-6 lg:mb-8`}>
                  {service.headline}
                </h2>
                <p className={`service-${index}-subheadline text-offwhite/70 font-inter text-base lg:text-lg xl:text-xl max-w-md mb-8 lg:mb-10`}>
                  {service.subheadline}
                </p>
                <button
                  onClick={() => scrollToSection('contact')}
                  className={`service-${index}-cta btn-primary w-fit mb-8 lg:mb-10`}
                  data-magnetic
                >
                  {service.cta}
                </button>
                <div className={`service-${index}-line w-24 lg:w-32 accent-line mb-6`} />
                <p className={`service-${index}-micro text-offwhite/50 text-xs lg:text-sm`}>
                  {service.microcopy}
                </p>
              </div>

              {/* Right image */}
              <div className="hidden lg:block absolute right-0 top-0 w-[46vw] h-full">
                <img
                  src={service.image}
                  alt={service.headline}
                  className={`service-${index}-image w-full h-full object-cover`}
                />
              </div>
            </div>
          </section>
        ))}

        {/* Stats Section */}
        <StatsSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Section 6: Contact */}
        <section
          ref={contactRef}
          id="contact"
          className="relative bg-powder min-h-screen z-70"
        >
          <div className="contact-content px-6 lg:px-[10vw] py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Left: Form */}
              <div>
                <h2 className="text-royal font-sora font-bold text-3xl lg:text-4xl xl:text-5xl mb-4">
                  Get a free quote
                </h2>
                <p className="text-royal/70 font-inter text-base lg:text-lg mb-8">
                  Tell us what you need and we'll reply within the hour. For emergencies, call now.
                </p>

                <form className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal placeholder:text-royal/40 font-inter text-sm focus:border-royal focus:outline-none transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal placeholder:text-royal/40 font-inter text-sm focus:border-royal focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal placeholder:text-royal/40 font-inter text-sm focus:border-royal focus:outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Postcode"
                      className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal placeholder:text-royal/40 font-inter text-sm focus:border-royal focus:outline-none transition-colors"
                    />
                  </div>
                  <select className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal/70 font-inter text-sm focus:border-royal focus:outline-none transition-colors appearance-none cursor-pointer">
                    <option value="">Select a service</option>
                    <option value="heating">Heating & Boilers</option>
                    <option value="drainage">Drainage</option>
                    <option value="gas">Gas Work</option>
                    <option value="plumbing">General Plumbing</option>
                    <option value="emergency">Emergency Callout</option>
                  </select>
                  <textarea
                    placeholder="Message"
                    rows={4}
                    className="w-full px-4 py-3 bg-white border-2 border-royal/10 text-royal placeholder:text-royal/40 font-inter text-sm focus:border-royal focus:outline-none transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-royal text-offwhite font-sora font-semibold px-8 py-4 text-sm tracking-wide uppercase hover:bg-royal-dark transition-colors"
                  >
                    Send enquiry
                  </button>
                </form>
              </div>

              {/* Right: Image & Contact Info */}
              <div>
                <div className="contact-image mb-8">
                  <img
                    src="/contact_van.jpg"
                    alt="Service van"
                    className="w-full h-64 lg:h-80 object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <a href="tel:01415551234" className="flex items-center gap-4 text-royal hover:text-royal-dark transition-colors group">
                    <div className="w-12 h-12 bg-royal/10 flex items-center justify-center group-hover:bg-royal/20 transition-colors">
                      <Phone className="w-5 h-5 text-royal" />
                    </div>
                    <div>
                      <p className="text-xs text-royal/60 uppercase tracking-wide">Phone</p>
                      <p className="font-sora font-semibold text-lg">0141 555 1234</p>
                    </div>
                  </a>

                  <a href="mailto:hello@glasgowplumbing.co.uk" className="flex items-center gap-4 text-royal hover:text-royal-dark transition-colors group">
                    <div className="w-12 h-12 bg-royal/10 flex items-center justify-center group-hover:bg-royal/20 transition-colors">
                      <Mail className="w-5 h-5 text-royal" />
                    </div>
                    <div>
                      <p className="text-xs text-royal/60 uppercase tracking-wide">Email</p>
                      <p className="font-sora font-semibold text-lg">hello@glasgowplumbing.co.uk</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-royal">
                    <div className="w-12 h-12 bg-royal/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-royal" />
                    </div>
                    <div>
                      <p className="text-xs text-royal/60 uppercase tracking-wide">Hours</p>
                      <p className="font-sora font-semibold text-lg">Mon–Fri 08:00–18:00</p>
                      <p className="text-sm text-royal/70">Emergency 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage & Trust */}
            <div className="mt-16 pt-12 border-t border-royal/10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div>
                  <p className="text-royal/60 text-sm mb-2">Areas we serve</p>
                  <p className="text-royal font-inter flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Glasgow, Bearsden, Clarkston, East Kilbride & surrounding areas
                  </p>
                </div>

                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-royal">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-sm">Gas Safe Registered</span>
                  </div>
                  <div className="flex items-center gap-2 text-royal">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-sm">Fully Insured</span>
                  </div>
                  <div className="flex items-center gap-2 text-royal">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-sm">24/7 Emergency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-royal px-6 lg:px-[10vw] py-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <p className="text-offwhite/60 text-sm">
                © 2025 Glasgow Plumbing Solutions. All rights reserved. | Website by <a href="https://empowerdigitalsolutions.co.uk" target="_blank" rel="noopener noreferrer" className="text-neon hover:text-white transition-colors">Empower Digital Solutions</a>
              </p>
              <div className="flex gap-6">
                <button onClick={() => setShowPrivacy(true)} className="text-offwhite/60 hover:text-offwhite text-sm transition-colors">Privacy Policy</button>
                <button onClick={() => setShowTerms(true)} className="text-offwhite/60 hover:text-offwhite text-sm transition-colors">Terms of Service</button>
              </div>
            </div>
          </footer>
        </section>
      </div>

      <LegalModal
        isOpen={showPrivacy}
        onClose={() => setShowPrivacy(false)}
        title="Privacy Policy"
        content={PrivacyContent}
      />
      <LegalModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        title="Terms of Service"
        content={TermsContent}
      />
    </>
  );
}

export default App;
