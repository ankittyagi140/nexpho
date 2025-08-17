import Link from "next/link";
import Image from "next/image";
import { Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative border-t border-gray-200 bg-white py-12 text-gray-600">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-500/40 via-blue-600/40 to-sky-500/40" />
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-4">
                <div className="space-y-3">
                    <div className="inline-flex items-center rounded-md bg-gradient-to-r from-sky-500/10 to-blue-600/10 p-2 ring-1 ring-blue-100">
                        <Image src="/nexpho_logo.png" alt="Nexpho" width={200} height={40} className="h-10 w-auto" unoptimized />
                    </div>
                    <p className="text-sm">AI-driven solutions for pharma, testing, and beyond.</p>
                    <p className="text-xs text-gray-500">Transforming workflows, ensuring trust.</p>
                    <div className="flex gap-3 pt-1">
                        <Link href="#" aria-label="LinkedIn" className="text-gray-400 transition-colors hover:text-blue-600"><Linkedin className="h-5 w-5" /></Link>
                        <Link href="#" aria-label="Twitter" className="text-gray-400 transition-colors hover:text-blue-600"><Twitter className="h-5 w-5" /></Link>
                        <Link href="#" aria-label="GitHub" className="text-gray-400 transition-colors hover:text-blue-600"><Github className="h-5 w-5" /></Link>
                    </div>
                </div>
                <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-900">Company</div>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/about" className="hover:text-gray-900">About</Link></li>
                        <li><Link href="/contact" className="hover:text-gray-900">Contact</Link></li>
                        <li><Link href="/services" className="hover:text-gray-900">Services</Link></li>
                    </ul>
                </div>
                <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-900">Services</div>
                    <ul className="space-y-2 text-sm">
                        <li>Custom Digital Platforms</li>
                        <li>Workflow Automation</li>
                        <li>AI‑Powered Insights</li>
                        <li>End‑to‑End Integration</li>
                        <li>Secure & Scalable Infrastructure</li>
                    </ul>
                </div>
                <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-900">Get in touch</div>
                    <p className="text-sm">hello@nexpho.com</p>
                </div>
            </div>
            <div className="mx-auto mt-8 max-w-7xl px-6 text-center text-xs text-gray-500">© 2025 Nexpho. All rights reserved.</div>
        </footer>
    );
}


