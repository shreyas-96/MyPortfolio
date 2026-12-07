'use client';

import PageTransition from '@/components/PageTransition';
import HeroEnergyRings from '@/components/HeroEnergyRings';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Download,
    ArrowRight,
    CheckCircle2,
    Database,
    Code2,
    X,
    ExternalLink,
    Zap,
    Shield,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { useState } from 'react';

const PROCESS_STEPS = [
    { num: '01', title: 'Strategy', desc: 'Requirements analysis & mobile blueprint' },
    { num: '02', title: 'UI Design', desc: 'Intuitive, modern Material UX design' },
    { num: '03', title: 'Development', desc: 'Robust Java & Android native code' },
    { num: '04', title: 'Integration', desc: 'Firebase Firestore & REST API pipelines' },
    { num: '05', title: 'Testing', desc: 'Comprehensive testing & bug fixing' },
    { num: '06', title: 'Deployment', desc: 'Production release & ongoing support' },
];

const WHY_ME_POINTS = [
    'Clean, intuitive & responsive mobile UI',
    'Real-time Firebase Firestore & Database mastery',
    'Practical, production-proven Android engineering',
    'Secure API & third-party integrations',
    'Swift & responsive communication',
    'Dedicated to reliability, speed, and precision',
];

const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.11,
            delayChildren: 0.06,
        },
    },
};

const heroItemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
};

export default function Home() {
    const [showPdf, setShowPdf] = useState(false);
    const [pdfError, setPdfError] = useState(false);

    return (
        <PageTransition>
            {/* ── PDF VIEWER OVERLAY ── */}
            <AnimatePresence>
                {showPdf && (
                    <motion.div
                        className="pdf-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setShowPdf(false);
                        }}
                    >
                        <div className="pdf-overlay-header">
                            <span
                                style={{
                                    fontFamily: 'Outfit, sans-serif',
                                    fontWeight: 700,
                                    color: 'var(--accent-bright)',
                                    fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                                }}
                            >
                                Shreyas Sunil Chudmunge — Resume
                            </span>
                            <div
                                style={{
                                    display: 'flex',
                                    gap: '0.75rem',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                }}
                            >
                                <a
                                    href="/resume.pdf"
                                    download="Shreyas_Resume.pdf"
                                    className="btn btn-primary"
                                    style={{ padding: '0.5rem 1.1rem', fontSize: '0.82rem' }}
                                >
                                    <Download size={15} /> Download
                                </a>
                                <a
                                    href="/resume.pdf"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-secondary"
                                    style={{ padding: '0.5rem 1.1rem', fontSize: '0.82rem' }}
                                >
                                    <ExternalLink size={15} /> Open in Tab
                                </a>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    style={{ padding: '0.5rem 0.75rem' }}
                                    onClick={() => setShowPdf(false)}
                                    aria-label="Close resume"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="pdf-frame-wrap">
                            {pdfError ? (
                                <div
                                    style={{
                                        padding: '3rem',
                                        textAlign: 'center',
                                        background: 'rgba(16,23,38,0.95)',
                                        color: 'var(--text-secondary)',
                                        fontSize: '1rem',
                                    }}
                                >
                                    <p
                                        style={{
                                            marginBottom: '1rem',
                                            color: 'var(--accent-bright)',
                                            fontFamily: 'Outfit, sans-serif',
                                        }}
                                    >
                                        Could not load PDF preview
                                    </p>
                                    <a
                                        href="/resume.pdf"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary"
                                    >
                                        <ExternalLink size={16} /> Open PDF in New Tab
                                    </a>
                                </div>
                            ) : (
                                <iframe
                                    src="/resume.pdf"
                                    title="Shreyas Resume"
                                    onError={() => setPdfError(true)}
                                />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ══════════════════════════════════════════════
                HERO SECTION — Cinematic First Impression
            ══════════════════════════════════════════════ */}
            <section className="section container hero-section">
                <div className="hero-grid">
                    <motion.div
                        className="hero-copy"
                        variants={heroContainerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={heroItemVariants}>
                            <div className="badge-red hero-badge">
                                <Zap size={12} /> Android &amp; Java Developer
                            </div>
                        </motion.div>

                        <motion.h1 variants={heroItemVariants} className="heading-xl mb-4 hero-title">
                            Hi, I&apos;m Shreyas
                            <br />
                            <span className="text-gradient text-gradient--animated">
                                Android &amp; Java
                            </span>
                            <br />
                            Developer
                        </motion.h1>

                        <motion.p variants={heroItemVariants} className="text-body mb-8 hero-desc">
                            Android/Java developer with 11 months of internship experience in mobile
                            application development, Firebase-backed systems, and clean user
                            experiences.
                        </motion.p>

                        <motion.div variants={heroItemVariants} className="hero-cta-row mb-6">
                            <Link href="/projects" className="btn btn-primary btn-cinematic">
                                View My Projects <ArrowRight size={18} />
                            </Link>
                            <Link href="/contact" className="btn btn-secondary">
                                Contact Me
                            </Link>
                        </motion.div>

                        <motion.div variants={heroItemVariants} className="hero-secondary-row">
                            <a
                                href="https://linkedin.com/in/shreyaschudmunge96"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-secondary btn-icon-round"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin size={20} />
                            </a>
                            <button
                                id="btn-resume"
                                type="button"
                                className="btn btn-secondary"
                                style={{ padding: '0.75rem 1.5rem' }}
                                onClick={() => {
                                    setPdfError(false);
                                    setShowPdf(true);
                                }}
                                aria-label="View Resume"
                            >
                                <Download size={18} /> Resume
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Hero Visual + Layer 5 Energy Rings */}
                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.94, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
                    >
                        {/* Layer 5 — Animated circular energy arcs behind the illustration */}
                        <HeroEnergyRings />

                        {/* Glowing illustration frame */}
                        <div className="hero-image-frame">
                            <Image
                                src="/images/hero_visual.png"
                                alt="Android and Java Developer Technology Illustration"
                                width={600}
                                height={400}
                                className="hero-image"
                                sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 560px"
                                priority
                            />
                        </div>

                        {/* Floating Badge — Java */}
                        <motion.div
                            className="glass-card hero-float-badge hero-float-badge--java"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <Code2 color="#FF3A40" size={20} />
                            <span>Java</span>
                        </motion.div>

                        {/* Floating Badge — Firebase */}
                        <motion.div
                            className="glass-card hero-float-badge hero-float-badge--firebase"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                        >
                            <Database color="#FFB84D" size={20} />
                            <span>Firebase</span>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════
                WORK PROCESS — Numbered Steps
            ══════════════════════════════════════════════ */}
            <section className="section container">
                <div className="text-center mb-8">
                    <div className="badge-gold" style={{ display: 'inline-flex', marginBottom: '1rem' }}>
                        <Zap size={12} /> My Process
                    </div>
                    <h2 className="heading-lg">Development Workflow</h2>
                    <div className="got-divider">
                        <span>◆</span>
                    </div>
                    <p className="text-body">
                        How ideas are engineered into high-performing mobile reality
                    </p>
                </div>

                <div className="process-grid">
                    {PROCESS_STEPS.map((step, index) => (
                        <motion.div
                            key={step.num}
                            className="glass-card process-card"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: index * 0.08, duration: 0.45 }}
                        >
                            <div className="process-step-num">{step.num}</div>
                            <h3 className="process-step-title">{step.title}</h3>
                            <p className="process-step-desc">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ══════════════════════════════════════════════
                WHY WORK WITH ME
            ══════════════════════════════════════════════ */}
            <section className="section container">
                <div className="two-col-grid">
                    <div>
                        <div className="badge-gold" style={{ marginBottom: '1rem' }}>
                            <Shield size={12} /> Why Choose Me
                        </div>
                        <h2 className="heading-lg mb-4">Why Work With Me</h2>
                        <div className="red-line" style={{ marginBottom: '2rem' }} />
                        <p className="text-body mb-8" style={{ lineHeight: 1.8 }}>
                            I unite rigorous technical discipline with meticulous attention to user
                            experience, building mobile software that executes flawlessly and
                            captivates users.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.1rem' }}>
                            {WHY_ME_POINTS.map((point, index) => (
                                <motion.div
                                    key={point}
                                    initial={{ opacity: 0, x: -18 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-30px' }}
                                    transition={{ delay: index * 0.08, duration: 0.4 }}
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}
                                >
                                    <div className="why-check-icon">
                                        <CheckCircle2 color="#FF3A40" size={18} />
                                    </div>
                                    <span
                                        style={{
                                            fontSize: 'clamp(0.88rem, 2vw, 1rem)',
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        {point}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Card */}
                    <div className="glass-card cta-highlight-card">
                        <div className="cta-icon-box">
                            <Zap size={24} />
                        </div>
                        <h3 className="heading-md mb-4">Ready To Build Your App?</h3>
                        <p className="text-body mb-6" style={{ fontSize: '1rem' }}>
                            Let&apos;s turn your vision into a production-grade mobile application.
                        </p>
                        <Link href="/contact" className="btn btn-primary btn-cinematic w-full">
                            Start A Project
                        </Link>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
}
