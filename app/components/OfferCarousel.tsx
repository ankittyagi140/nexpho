"use client";

import { useRef, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Server, Workflow, BrainCircuit, Cable, ShieldCheck } from "lucide-react";

type Offer = {
    title: string;
    desc: string;
    icon: ReactNode;
};

const offers: Offer[] = [
    {
        title: "Custom Digital Platforms",
        desc: "Build cloud-native platforms for testing, reporting, and compliance.",
        icon: <Server className="h-7 w-7 text-sky-600" />,
    },
    {
        title: "Workflow Automation",
        desc: "Automate routine processes to minimize errors and save time.",
        icon: <Workflow className="h-7 w-7 text-blue-600" />,
    },
    {
        title: "AI-Powered Insights",
        desc: "Integrate AI for real-time analytics, quality tracking, and reporting.",
        icon: <BrainCircuit className="h-7 w-7 text-indigo-600" />,
    },
    {
        title: "End‑to‑End Integration",
        desc: "Seamlessly connect lab operations, customer portals, and certification systems.",
        icon: <Cable className="h-7 w-7 text-cyan-600" />,
    },
    {
        title: "Secure & Scalable Infrastructure",
        desc: "Ensure enterprise-grade security and scalability for growing demands.",
        icon: <ShieldCheck className="h-7 w-7 text-blue-700" />,
    },
];

export default function OfferCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
        Autoplay({ delay: 3500, stopOnInteraction: true, stopOnMouseEnter: true })
    ]);

    return (
        <div className="relative">
            <div className="flex items-center justify-between pb-3">
                <div className="text-lg font-semibold">Explore our capabilities</div>
            </div>
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-4">
                    {offers.map((item) => (
                        <div key={item.title} className="min-w-[280px] flex-[0_0_80%] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:flex-[0_0_45%] md:flex-[0_0_33%] min-h-[168px]">
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 ring-1 ring-sky-100">
                                    {item.icon}
                                </div>
                                <div>
                                    <div className="text-base font-semibold">{item.title}</div>
                                    <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Pagination dots */}
                <div className="mt-4 flex justify-center gap-2">
                    {offers.map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Go to slide ${i + 1}`}
                            onClick={() => emblaApi?.scrollTo(i)}
                            className="h-2 w-2 cursor-pointer rounded-full bg-gray-300 transition-colors hover:bg-gray-400"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}


