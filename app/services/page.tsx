import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Server, Workflow, BrainCircuit, Cable, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Services",
    description: "Custom platforms, automation, AI insights, integrations, and secure infrastructure.",
};

type Service = {
    title: string;
    description: string;
    bullets: string[];
    icon: ReactNode;
};

const services: Service[] = [
    {
        title: "Custom Digital Platforms",
        description:
            "We design and build cloud‑native platforms for testing, reporting, and compliance. Our systems streamline complex lab and QA workflows while maintaining rock‑solid auditability.",
        bullets: [
            "Modular architecture with clear domain boundaries",
            "Self‑service portals for customers and partners",
            "Role‑based access, audit trails, and e‑signatures",
        ],
        icon: <Server className="h-7 w-7 text-sky-600" />,
    },
    {
        title: "Workflow Automation",
        description:
            "Automate routine steps across your operations to reduce manual errors and accelerate turnaround times.",
        bullets: [
            "Task orchestration with SLAs and alerts",
            "No‑code rules for approvals and escalations",
            "Auto‑generation of reports and certificates",
        ],
        icon: <Workflow className="h-7 w-7 text-blue-600" />,
    },
    {
        title: "AI‑Powered Insights",
        description:
            "Bring real‑time analytics to quality, safety, and productivity with applied AI and MLOps best practices.",
        bullets: [
            "Anomaly detection and trending",
            "Intelligent data validation and enrichment",
            "Dashboards for management and operations",
        ],
        icon: <BrainCircuit className="h-7 w-7 text-indigo-600" />,
    },
    {
        title: "End‑to‑End Integration",
        description:
            "Connect instruments, LIMS/ERP, customer portals, and certification systems into one unified flow.",
        bullets: [
            "Standards‑based APIs and event streams",
            "Instrument data ingestion and normalization",
            "Secure data exchange with partners",
        ],
        icon: <Cable className="h-7 w-7 text-cyan-600" />,
    },
    {
        title: "Secure & Scalable Infrastructure",
        description:
            "Enterprise‑grade security and reliability from day one, with environments that scale to meet demand.",
        bullets: [
            "Cloud foundations, IaC, and observability",
            "Least‑privilege access, encryption, backups",
            "Validated deployments and change control",
        ],
        icon: <ShieldCheck className="h-7 w-7 text-blue-700" />,
    },
];

export default function ServicesPage() {
    return (
        <main className="bg-white text-gray-900">
            {/* Hero */}
            <section className="mx-auto max-w-7xl px-6 pb-12 pt-20">
                <h1 className="text-4xl font-extrabold tracking-tight">Services</h1>
                <p className="mt-4 max-w-3xl text-lg text-gray-600">
                    We deliver end‑to‑end digital solutions for compliance‑driven industries. Below is a
                    closer look at what we offer and how it helps your teams operate with speed and trust.
                </p>
            </section>

            {/* Services Grid */}
            <section className="mx-auto max-w-7xl grid grid-cols-1 gap-6 px-6 pb-16 md:grid-cols-2">
                {services.map((s) => (
                    <div key={s.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                        <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 ring-1 ring-sky-100">
                                {s.icon}
                            </div>
                            <div>
                                <div className="text-base font-semibold">{s.title}</div>
                                <p className="mt-1 text-sm text-gray-600">{s.description}</p>
                                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-600">
                                    {s.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24">
                <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 p-8 text-white shadow">
                    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                        <h3 className="text-2xl font-bold">Ready to scope your solution?</h3>
                        <p className="mt-2 text-white/90">Tell us your priorities and timelines—our team will respond quickly.</p>
                        <Link href="/contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-100">
                            Contact Nexpho <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}


