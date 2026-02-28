"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setMounted(true), []);

    // Prevent background scroll when mobile menu is open
    useEffect(() => {
        if (open) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
        return () => document.body.classList.remove("overflow-hidden");
    }, [open]);

    const navLink = (href: string, label: string) => {
        const isActive = href === "/" ? pathname === "/" : pathname?.startsWith(href);
        return (
            <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative transition-colors hover:text-gray-900 ${isActive ? "text-gray-900" : "text-gray-700"
                    }`}
            >
                {label}
                <span className={`absolute -bottom-2 left-0 h-0.5 w-full rounded bg-blue-600 transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`} />
            </Link>
        );
    };

    return (
        <header className={`sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur ${scrolled ? "shadow-sm" : ""}`}>
            <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:py-4">
                <div className="flex items-center gap-3">
                    <Link aria-label="Nexpho Home" href="/" className="flex items-center">
                        <Image
                            src="/nexpho_logo.png"
                            alt="Nexpho"
                            width={320}
                            height={62}
                            priority
                            unoptimized
                            className="h-14 w-auto md:h-16"
                        />
                    </Link>
                </div>
                <nav aria-label="Main navigation" className="hidden gap-8 text-sm font-medium md:flex">
                    {navLink("/", "Home")}
                    {navLink("/services", "Services")}
                    {navLink("/about", "About")}
                    {navLink("/contact", "Contact")}
                </nav>
                <button
                    className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 ring-1 ring-gray-300 hover:bg-gray-50 md:hidden"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5"><path d="M6 6l12 12M18 6L6 18" strokeWidth="2" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5"><path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" /></svg>
                    )}
                </button>

                {/* Mobile overlay */}
                {mounted && open && createPortal(
                    <div className="fixed inset-0 z-[999] md:hidden">
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
                        <div className="absolute right-0 top-0 h-full w-80 translate-x-0 overflow-y-auto border-l border-gray-200 bg-white p-4 shadow-xl">
                            <div className="flex items-center justify-between">
                                <Image src="/nexpho_logo.png" alt="Nexpho" width={200} height={40} unoptimized className="h-8 w-auto" />
                                <button aria-label="Close" onClick={() => setOpen(false)} className="rounded p-2 hover:bg-gray-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5"><path d="M6 6l12 12M18 6L6 18" strokeWidth="2" /></svg>
                                </button>
                            </div>
                            <div className="mt-6 flex flex-col gap-2 text-sm font-medium">
                                <Link onClick={() => setOpen(false)} href="/" className="rounded px-3 py-2 hover:bg-gray-50">Home</Link>
                                <Link onClick={() => setOpen(false)} href="/services" className="rounded px-3 py-2 hover:bg-gray-50">Services</Link>
                                <Link onClick={() => setOpen(false)} href="/about" className="rounded px-3 py-2 hover:bg-gray-50">About</Link>
                                <Link onClick={() => setOpen(false)} href="/contact" className="rounded px-3 py-2 hover:bg-gray-50">Contact</Link>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
            </div>
        </header>
    );
}


