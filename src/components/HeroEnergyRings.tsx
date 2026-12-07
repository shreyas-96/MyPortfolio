'use client';

import React from 'react';

/**
 * Layer 5 — Animated Circular Energy Rings & Arcs
 * Sits strictly behind the hero illustration (z-index: 1, pointer-events: none).
 */
export default function HeroEnergyRings() {
    return (
        <div className="hero-energy-rings" aria-hidden="true">
            {/* Soft radial energy core behind the illustration */}
            <div className="hero-energy-core" />

            {/* Rotating conic energy sweep */}
            <div className="hero-energy-sweep" />

            {/* Outer segmented red-orange energy arc */}
            <svg
                className="energy-ring energy-ring--outer"
                viewBox="0 0 500 500"
                fill="none"
            >
                <defs>
                    <linearGradient id="ringRedOrange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF3A40" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#FF6B2B" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#FFB84D" stopOpacity="0.15" />
                    </linearGradient>
                </defs>
                <circle
                    cx="250"
                    cy="250"
                    r="232"
                    stroke="url(#ringRedOrange)"
                    strokeWidth="2"
                    strokeDasharray="130 42 70 28 190 54"
                    strokeLinecap="round"
                />
                <circle
                    cx="250"
                    cy="250"
                    r="218"
                    stroke="rgba(255, 107, 43, 0.22)"
                    strokeWidth="1"
                    strokeDasharray="8 14"
                />
            </svg>

            {/* Mid counter-rotating fiery arc */}
            <svg
                className="energy-ring energy-ring--mid"
                viewBox="0 0 500 500"
                fill="none"
            >
                <defs>
                    <linearGradient id="ringFireSweep" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E62429" stopOpacity="0.1" />
                        <stop offset="55%" stopColor="#FF5E24" stopOpacity="0.78" />
                        <stop offset="100%" stopColor="#FFD07B" stopOpacity="0.92" />
                    </linearGradient>
                </defs>
                <circle
                    cx="250"
                    cy="250"
                    r="186"
                    stroke="url(#ringFireSweep)"
                    strokeWidth="2.5"
                    strokeDasharray="175 140 90 120"
                    strokeLinecap="round"
                />
                {/* Energy accent nodes on mid ring */}
                <circle cx="250" cy="64" r="3.5" fill="#FFB84D" opacity="0.9" />
                <circle cx="436" cy="250" r="3" fill="#FF3A40" opacity="0.85" />
            </svg>

            {/* Inner subtle ice-blue tech ring complementing hero_visual.png */}
            <svg
                className="energy-ring energy-ring--inner"
                viewBox="0 0 500 500"
                fill="none"
            >
                <defs>
                    <linearGradient id="ringIceBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
                        <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#FF5E24" stopOpacity="0.4" />
                    </linearGradient>
                </defs>
                <circle
                    cx="250"
                    cy="250"
                    r="148"
                    stroke="url(#ringIceBlue)"
                    strokeWidth="1.5"
                    strokeDasharray="64 24 22 18 92 36"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
