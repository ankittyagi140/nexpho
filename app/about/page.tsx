import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description: "Mission, values, and team behind Nexpho.",
};

export default function AboutPage() {
    return (
        <main className="bg-white text-gray-900">
            <section className="mx-auto max-w-7xl px-6 pb-12 pt-20">
                <h1 className="text-4xl font-extrabold tracking-tight">About Nexpho</h1>
                <p className="mt-4 max-w-3xl text-lg text-gray-600">
                    Nexpho builds intelligent, cloud‑ready solutions that accelerate innovation across
                    pharma, testing, and adjacent industries. We combine deep domain knowledge with
                    modern engineering to deliver measurable outcomes.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-2">
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <div className="font-semibold text-gray-900">What we do</div>
                        <p className="mt-1">We design custom digital platforms, automate workflows, deliver AI‑powered insights, and integrate systems end‑to‑end—built for compliance‑driven environments.</p>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <div className="font-semibold text-gray-900">Who we serve</div>
                        <p className="mt-1">Organizations in pharmaceuticals, food & feed, consumer products, and personal care that value quality, safety, and traceability.</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl grid grid-cols-1 gap-8 px-6 pb-16 md:grid-cols-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold">Our Mission</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Empower organizations with trustworthy AI and robust platforms that shorten
                        cycle times and improve quality, compliance, and scalability.
                    </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold">Our Approach</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Partnership‑first. We meet you where you are, from discovery and PoC to
                        enterprise rollout, supported by strong MLOps and cloud foundations.
                    </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold">Our Values</h2>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                        <li>Outcomes over hype</li>
                        <li>Security and compliance by design</li>
                        <li>Transparency and long‑term support</li>
                    </ul>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-24">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold">Why it matters</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Highly regulated industries require software that is secure, auditable, and reliable. Our team combines product thinking with rigorous engineering to deliver systems you can trust—from proof‑of‑concept to validated production.
                    </p>
                </div>
            </section>
        </main>
    );
}


