import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CinematicBackground from "@/components/CinematicBackground";
import MotionProvider from "@/components/MotionProvider";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Shreyas Chudmunge | Android & Java Developer",
    description:
        "Portfolio of Shreyas Chudmunge — Android and Java Developer forging robust mobile applications, Firebase architectures, and high-performance software.",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: "cover",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <CinematicBackground />
                <MotionProvider>
                    <Navbar />
                    <main className="page-wrapper">{children}</main>
                    <footer className="site-footer">
                        <div className="container footer-inner">
                            <div style={{ textAlign: "center" }}>
                                <h3 className="footer-brand">
                                    Shreyas<span style={{ color: "var(--accent-red)" }}>.dev</span>
                                </h3>
                                <p className="footer-tagline">
                                    Building Native Android &amp; Java Mobile Applications
                                </p>
                            </div>

                            <div className="footer-divider" aria-hidden="true" />

                            <div className="footer-socials">
                                <a
                                    href="https://github.com/shreyas-96"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="footer-social-link"
                                    aria-label="GitHub Profile"
                                >
                                    <FaGithub size={20} />
                                </a>
                                <a
                                    href="https://linkedin.com/in/shreyaschudmunge96"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="footer-social-link"
                                    aria-label="LinkedIn Profile"
                                >
                                    <FaLinkedin size={20} />
                                </a>
                                <a
                                    href="mailto:chudmungeshreyas0096@gmail.com"
                                    className="footer-social-link"
                                    aria-label="Send Email"
                                >
                                    <Mail size={20} />
                                </a>
                            </div>

                            <p className="footer-copy">
                                © 2026 Shreyas Sunil Chudmunge. All rights reserved.
                            </p>
                        </div>
                    </footer>
                </MotionProvider>
            </body>
        </html>
    );
}
