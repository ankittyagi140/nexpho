import Image from "next/image";
import Link from "next/link";
import OfferCarousel from "./components/OfferCarousel";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-sky-600">Transforming Workflows, Ensuring Trust</div>
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          From Data to Decisions — <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">End‑to‑End AI Solutions</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          “At Nexpho, we specialize in developing end-to-end digital solutions tailored for businesses in highly regulated industries. From concept to deployment, we design platforms that streamline operations, enhance data accuracy, and ensure complete compliance with industry standards. Our mission is to empower organizations with intelligent, scalable, and future-ready technology that drives efficiency and trust.”
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/services" className="rounded-md bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow hover:from-sky-400 hover:to-blue-500">
            Our Services
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50"
          >
            Connect With Us
          </Link>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(75%_70%_at_50%_0%,rgba(37,99,235,0.15),rgba(255,255,255,0))]" />
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">Why Choose Us</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Domain Expertise",
              desc: "Deep understanding of compliance-driven industries.",
              icon: "shield",
            },
            {
              title: "Tailored Solutions",
              desc: "Every solution is customized to fit specific workflows.",
              icon: "puzzle",
            },
            {
              title: "Innovation First",
              desc: "Leveraging AI, automation, and cloud to create future‑ready systems.",
              icon: "spark",
            },
            {
              title: "Proven Reliability",
              desc: "Trusted by businesses to handle mission‑critical operations.",
              icon: "check",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 ring-1 ring-sky-100">
                  {item.icon === "shield" && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-blue-600"><path d="M12 3l7 4v5c0 4.418-3.582 8-7 8s-7-3.582-7-8V7l7-4z" strokeWidth="1.5" /><path d="M9.5 13.5l2 2 3-4" strokeWidth="1.5" /></svg>
                  )}
                  {item.icon === "puzzle" && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-sky-600"><rect x="3" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" strokeWidth="1.5" /><path d="M14 17h7" strokeWidth="1.5" /></svg>
                  )}
                  {item.icon === "spark" && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-indigo-600"><path d="M12 3a7 7 0 0 0-7 7c0 2.2 1 3.6 2.2 4.7.8.7 1.3 1.7 1.3 2.8V19h7v-1.5c0-1.1.5-2.1 1.3-2.8C18 13.6 19 12.2 19 10a7 7 0 0 0-7-7z" strokeWidth="1.5" /><path d="M9 21h6" strokeWidth="1.5" /></svg>
                  )}
                  {item.icon === "check" && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-emerald-600"><rect x="3" y="5" width="18" height="14" rx="2" strokeWidth="1.5" /><path d="M8.5 12.5l2 2 4-4" strokeWidth="1.5" /></svg>
                  )}
                </div>
                <div>
                  <div className="text-base font-semibold">{item.title}</div>
                  <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Offer */}
      <section id="solutions" className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">What We Offer</h2>
        <OfferCarousel />
      </section>





      {/* Testimonial */}


      {/* Our Customers */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-3 text-center text-2xl font-bold text-gray-900">Our Customers</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center text-sm text-gray-600">
          We partner with businesses that prioritize quality, safety, and compliance. Our solutions are trusted by organizations in pharmaceuticals, food & feed, consumer products, and personal care industries.
        </p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: "Winsun Lifesciences Pvt. Ltd.", logo: "/clients/winsun_logo.png", url: "https://www.winsunlifesciences.com/" },
            { name: "Advaith Lifesciences Pvt. Ltd.", logo: "/clients/Advaith-Logo.png", url: "https://advaithlifesciences.com/" },
            { name: "Euroasia Scientific India Pvt. Ltd.", logo: "/clients/euroasia_logo.webp", url: "https://www.euroasiasci.com//" }
          ].map((client, i) => (
            <a key={i} href={client.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 p-6 text-center hover:border-gray-300">
              <Image src={client.logo} alt={`${client.name} logo`} width={120} height={48} className="h-12 w-auto object-contain opacity-90" unoptimized />
            </a>
          ))}
        </div>

      </section>

      {/* Contact */}
      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 p-8 text-white shadow">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h3 className="text-2xl font-bold">Looking for a technology partner who understands compliance, data accuracy, and operational excellence?</h3>
            <p className="mt-2 text-white/90">Let’s build your end-to-end solution together.</p>
            <a href="/contact" className="mt-6 inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-100">
              Talk to Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
