'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
    { name: 'Home', path: '/' },
    { name: 'About & Skills', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [openOnPath, setOpenOnPath] = useState<string | null>(null);
    const mobileMenuOpen = openOnPath === pathname;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpenOnPath(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mobileMenuOpen]);

    return (
        <nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            aria-label="Primary Navigation"
        >
            <div className="container nav-container">
                <Link href="/" className="logo">
                    <span>Shreyas</span>
                    <span className="logo-dot">.dev</span>
                </Link>

                <div className="nav-links">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={`nav-link ${isActive ? 'active' : ''}`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <span>{link.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active-underline"
                                        className="nav-active-bar"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                    <Link
                        href="/contact"
                        className="btn btn-primary nav-cta"
                    >
                        Let&apos;s Connect
                    </Link>
                </div>

                <button
                    type="button"
                    className="mobile-menu-btn"
                    onClick={() => setOpenOnPath((prev) => (prev === pathname ? null : pathname))}
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-nav-drawer"
                >
                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        id="mobile-nav-drawer"
                        className="mobile-nav-drawer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                        <div className="container mobile-nav-inner">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.path;
                                return (
                                    <Link
                                        key={link.path}
                                        href={link.path}
                                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                                        aria-current={isActive ? 'page' : undefined}
                                        onClick={() => setOpenOnPath(null)}
                                    >
                                        <span>{link.name}</span>
                                        {isActive && <span className="mobile-nav-dot" aria-hidden="true" />}
                                    </Link>
                                );
                            })}
                            <Link
                                href="/contact"
                                className="btn btn-primary w-full"
                                style={{ marginTop: '0.5rem' }}
                                onClick={() => setOpenOnPath(null)}
                            >
                                Let&apos;s Connect
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
