'use client';

import React, { useEffect, useRef } from 'react';

/* ═══════════════════════════════════════════════════════════════
   CINEMATIC LAYERED BACKGROUND SYSTEM
   Layer 1: Base Background (deep black/midnight navy + red undertones)
   Layer 2: Ambient Lighting (slow drifting red-orange & blue glows)
   Layer 3: Floating Particles & Scan Sweep (canvas embers + orbs)
   Layer 4: Diagonal Neon Streaks (red-orange + subtle blue trails)
   Layer 5: Energy Rings (rendered behind Hero illustration)
   Layer 6: Cinematic Finishing (vignette, blue rim highlights)
   ═══════════════════════════════════════════════════════════════ */

interface Particle {
    x: number;
    y: number;
    size: number;
    vx: number;
    vy: number;
    alpha: number;
    maxAlpha: number;
    pulsePhase: number;
    pulseSpeed: number;
    life: number;
    maxLife: number;
    kind: 'orb' | 'ember' | 'spark';
    palette: 'crimson' | 'orange' | 'gold' | 'blue';
}

const PALETTE_RGB: Record<Particle['palette'], [number, number, number]> = {
    crimson: [235, 38, 46],
    orange: [255, 102, 34],
    gold: [255, 178, 68],
    blue: [56, 189, 248],
};

function getParticleCount(width: number): number {
    if (width < 480) return 22;
    if (width < 768) return 32;
    if (width < 1280) return 44;
    return 58;
}

function ParticleCanvasLayer() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let reducedMotion = motionQuery.matches;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let animId = 0;
        let resizeTimer: ReturnType<typeof setTimeout> | null = null;
        let isHidden = document.hidden;

        const setCanvasSize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        setCanvasSize();

        const pickPalette = (): Particle['palette'] => {
            const roll = Math.random();
            if (roll < 0.44) return 'crimson';
            if (roll < 0.78) return 'orange';
            if (roll < 0.90) return 'gold';
            return 'blue';
        };

        const createParticle = (spawnAnywhere = false): Particle => {
            const isSmallScreen = width < 768;
            const kindRoll = Math.random();
            const kind: Particle['kind'] =
                kindRoll < 0.36 ? 'ember' : kindRoll < 0.72 ? 'orb' : 'spark';
            const palette = pickPalette();

            const baseSize =
                kind === 'ember'
                    ? 1.1 + Math.random() * 1.8
                    : kind === 'orb'
                        ? 1.8 + Math.random() * (isSmallScreen ? 2.4 : 3.4)
                        : 0.7 + Math.random() * 1.1;

            const maxAlpha =
                kind === 'ember'
                    ? 0.48 + Math.random() * 0.36
                    : kind === 'orb'
                        ? 0.28 + Math.random() * 0.26
                        : 0.38 + Math.random() * 0.36;

            return {
                x: Math.random() * width,
                y: spawnAnywhere ? Math.random() * height : height + 16 + Math.random() * 60,
                size: baseSize,
                vx: (Math.random() - 0.38) * 0.36, // subtle rightward/diagonal drift
                vy: -(0.22 + Math.random() * 0.52),
                alpha: 0,
                maxAlpha: isSmallScreen ? maxAlpha * 0.85 : maxAlpha,
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: 0.02 + Math.random() * 0.035,
                life: 0,
                maxLife: 240 + Math.floor(Math.random() * 320),
                kind,
                palette,
            };
        };

        let particles: Particle[] = [];
        const syncParticles = () => {
            const target = getParticleCount(width);
            if (particles.length < target) {
                while (particles.length < target) {
                    const p = createParticle(true);
                    p.life = Math.floor(Math.random() * p.maxLife);
                    particles.push(p);
                }
            } else if (particles.length > target) {
                particles = particles.slice(0, target);
            }
        };

        syncParticles();

        let phase = 0;

        const drawFrame = (advance: boolean) => {
            ctx.clearRect(0, 0, width, height);
            if (advance) phase += 0.012;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                if (advance) {
                    p.life += 1;
                    p.pulsePhase += p.pulseSpeed;
                    p.x += p.vx + Math.sin(phase + i * 0.65) * 0.14;
                    p.y += p.vy;

                    const t = p.life / p.maxLife;
                    const envelope =
                        t < 0.16
                            ? t / 0.16
                            : t > 0.78
                                ? Math.max(0, (1 - t) / 0.22)
                                : 1;
                    const pulse = 0.72 + 0.28 * Math.sin(p.pulsePhase);
                    p.alpha = p.maxAlpha * envelope * pulse;

                    if (
                        p.life >= p.maxLife ||
                        p.y < -30 ||
                        p.x < -30 ||
                        p.x > width + 30
                    ) {
                        particles[i] = createParticle(false);
                        continue;
                    }
                } else {
                    p.alpha = p.maxAlpha * 0.65;
                }

                const [r, g, b] = PALETTE_RGB[p.palette];

                if (p.kind === 'ember') {
                    // Radial glow halo + crisp incandescent core (no shadowBlur overhead)
                    const haloRadius = p.size * 4.2;
                    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloRadius);
                    grad.addColorStop(0, `rgba(255, 240, 215, ${Math.min(1, p.alpha * 1.15)})`);
                    grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${p.alpha * 0.85})`);
                    grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${p.alpha * 0.24})`);
                    grad.addColorStop(1, 'transparent');

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, haloRadius, 0, Math.PI * 2);
                    ctx.fill();
                } else if (p.kind === 'orb') {
                    const orbRadius = p.size * 3.8;
                    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, orbRadius);
                    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${p.alpha})`);
                    grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${p.alpha * 0.42})`);
                    grad.addColorStop(1, 'transparent');

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, orbRadius, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };

        const loop = () => {
            if (reducedMotion || isHidden) return;
            drawFrame(true);
            animId = requestAnimationFrame(loop);
        };

        if (reducedMotion) {
            drawFrame(false);
        } else {
            animId = requestAnimationFrame(loop);
        }

        const handleResize = () => {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                setCanvasSize();
                syncParticles();
                if (reducedMotion) drawFrame(false);
            }, 120);
        };

        const handleVisibility = () => {
            isHidden = document.hidden;
            cancelAnimationFrame(animId);
            if (!isHidden && !reducedMotion) {
                animId = requestAnimationFrame(loop);
            }
        };

        const handleMotionChange = (e: MediaQueryListEvent) => {
            reducedMotion = e.matches;
            cancelAnimationFrame(animId);
            if (reducedMotion) {
                drawFrame(false);
            } else if (!isHidden) {
                animId = requestAnimationFrame(loop);
            }
        };

        window.addEventListener('resize', handleResize, { passive: true });
        document.addEventListener('visibilitychange', handleVisibility);
        motionQuery.addEventListener('change', handleMotionChange);

        return () => {
            cancelAnimationFrame(animId);
            if (resizeTimer) clearTimeout(resizeTimer);
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('visibilitychange', handleVisibility);
            motionQuery.removeEventListener('change', handleMotionChange);
        };
    }, []);

    return <canvas ref={canvasRef} className="bg-particles-canvas" aria-hidden="true" />;
}

interface StreakConfig {
    id: string;
    top: string;
    left: string;
    width: string;
    duration: string;
    delay: string;
    tone: 'red-orange' | 'orange-gold' | 'ice-blue';
    desktopOnly?: boolean;
}

const NEON_STREAKS: StreakConfig[] = [
    { id: 's1', top: '12%', left: '-18%', width: '320px', duration: '9.5s', delay: '-2s', tone: 'red-orange' },
    { id: 's2', top: '28%', left: '-22%', width: '240px', duration: '12s', delay: '-7s', tone: 'orange-gold' },
    { id: 's3', top: '46%', left: '-20%', width: '360px', duration: '10.5s', delay: '-4.5s', tone: 'red-orange', desktopOnly: true },
    { id: 's4', top: '62%', left: '-15%', width: '210px', duration: '13.5s', delay: '-9s', tone: 'ice-blue' },
    { id: 's5', top: '76%', left: '-24%', width: '290px', duration: '11s', delay: '-1.5s', tone: 'orange-gold', desktopOnly: true },
    { id: 's6', top: '20%', left: '-25%', width: '185px', duration: '14.5s', delay: '-11s', tone: 'ice-blue', desktopOnly: true },
    { id: 's7', top: '86%', left: '-18%', width: '260px', duration: '10s', delay: '-5.5s', tone: 'red-orange' },
];

export default function CinematicBackground() {
    return (
        <div className="cinematic-bg-root" aria-hidden="true">
            {/* Layer 1 — Base Background: deep black & midnight navy + dark red undertones */}
            <div className="bg-layer-base" />
            <div className="bg-layer-atmo" />
            <div className="bg-layer-grid" />

            {/* Layer 2 — Ambient Lighting: slow moving red-orange & subtle blue glows */}
            <div className="bg-layer-ambient">
                <div className="ambient-orb ambient-orb--crimson" />
                <div className="ambient-orb ambient-orb--orange" />
                <div className="ambient-orb ambient-orb--core" />
                <div className="ambient-orb ambient-orb--blue" />
            </div>

            {/* Layer 3 — Floating Particles + Scanning Light Effect */}
            <div className="bg-scan-sweep bg-scan-sweep--primary" />
            <div className="bg-scan-sweep bg-scan-sweep--secondary" />
            <ParticleCanvasLayer />

            {/* Layer 4 — Diagonal Neon Streaks */}
            <div className="bg-layer-streaks">
                {NEON_STREAKS.map((streak) => (
                    <div
                        key={streak.id}
                        className={`neon-streak neon-streak--${streak.tone}${streak.desktopOnly ? ' neon-streak--desktop-only' : ''}`}
                        style={
                            {
                                '--streak-top': streak.top,
                                '--streak-left': streak.left,
                                '--streak-width': streak.width,
                                '--streak-duration': streak.duration,
                                '--streak-delay': streak.delay,
                            } as React.CSSProperties
                        }
                    />
                ))}
            </div>

            {/* Layer 6 — Cinematic Finishing: blue rim highlights, vignette, navbar fade */}
            <div className="bg-layer-blue-rim" />
            <div className="bg-layer-vignette" />
            <div className="bg-layer-top-fade" />
        </div>
    );
}
