import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Get in touch with the Nexpho team for projects and partnerships.",
};

export default function ContactPage() {
    return (
        <main className="bg-white text-gray-900">
            <section className="mx-auto max-w-3xl px-6 pb-20 pt-20">
                <h1 className="text-4xl font-extrabold tracking-tight">Contact Us</h1>
                <p className="mt-4 text-gray-600">
                    Share a few details and we’ll reach out quickly.
                </p>

                <form className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <input className="rounded-md border border-gray-300 bg-white px-4 py-3 outline-none placeholder:text-gray-500 md:col-span-1" placeholder="First name" />
                    <input className="rounded-md border border-gray-300 bg-white px-4 py-3 outline-none placeholder:text-gray-500 md:col-span-1" placeholder="Last name" />
                    <input className="rounded-md border border-gray-300 bg-white px-4 py-3 outline-none placeholder:text-gray-500 md:col-span-2" placeholder="Work email" />
                    <input className="rounded-md border border-gray-300 bg-white px-4 py-3 outline-none placeholder:text-gray-500 md:col-span-2" placeholder="Company" />
                    <textarea className="min-h-40 rounded-md border border-gray-300 bg-white px-4 py-3 outline-none placeholder:text-gray-500 md:col-span-2" placeholder="How can we help?" />
                    <div className="md:col-span-2">
                        <button className="w-full rounded-md bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 font-semibold text-white hover:from-sky-400 hover:to-blue-500">
                            Send Message
                        </button>
                    </div>
                </form>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="text-sm font-semibold">Email</div>
                        <div className="text-sm text-gray-600">hello@nexpho.com</div>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="text-sm font-semibold">Phone</div>
                        <div className="text-sm text-gray-600">+1 (000) 000‑0000</div>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="text-sm font-semibold">HQ</div>
                        <div className="text-sm text-gray-600">Add your address here</div>
                    </div>
                </div>
            </section>
        </main>
    );
}


