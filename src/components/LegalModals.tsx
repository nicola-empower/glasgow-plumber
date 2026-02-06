import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';

interface LegalModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
}

export function LegalModal({ isOpen, onClose, title, content }: LegalModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' });
            gsap.fromTo(modalRef.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.2)' }
            );
        } else {
            document.body.style.overflow = '';
            gsap.to(overlayRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' });
            gsap.to(modalRef.current, { y: 20, opacity: 0, scale: 0.95, duration: 0.2, ease: 'power2.in' });
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                ref={modalRef}
                className="relative w-full max-w-2xl bg-royal border border-white/10 rounded-2xl shadow-2xl overflow-hidden opacity-0 max-h-[80vh] flex flex-col"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10 bg-royal-light">
                    <h2 className="text-xl font-sora font-semibold text-offwhite">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-full transition-colors text-offwhite/60 hover:text-offwhite"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8 overflow-y-auto text-offwhite/80 font-inter text-sm leading-relaxed space-y-4 custom-scrollbar">
                    {content}
                </div>
            </div>
        </div>
    );
}

export const TermsContent = (
    <>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">1. Agreement to Terms</h3>
        <p>By accessing or using our website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">2. Use License</h3>
        <p>Permission is granted to temporarily download one copy of the materials (information or software) on Glasgow Plumbing Solutions' website for personal, non-commercial transitory viewing only.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">3. Disclaimer</h3>
        <p>The materials on Glasgow Plumbing Solutions' website are provided on an 'as is' basis. Glasgow Plumbing Solutions makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">4. Limitations</h3>
        <p>In no event shall Glasgow Plumbing Solutions or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Glasgow Plumbing Solutions' website.</p>
    </>
);

export const PrivacyContent = (
    <>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">1. Information We Collect</h3>
        <p>We may collect personal information that you provide to us directly when you fill out a contact form, including your name, email address, phone number, and details of your inquiry.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">2. How We Use Your Information</h3>
        <p>We use the information we collect to communicate with you, provide our services, and improve our website and customer service experience.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">3. Data Security</h3>
        <p>We implement appropriate technical and organizational measures to maintain the safety of your personal information. However, please note that no method of transmission over the Internet or method of electronic storage is 100% secure.</p>

        <h3 className="text-lg font-semibold text-offwhite mt-4 mb-2">4. Third-Party Links</h3>
        <p>Our website may contain links to third-party websites. We have no control over the content and privacy practices of these sites and encourage you to review their privacy policies.</p>
    </>
);
