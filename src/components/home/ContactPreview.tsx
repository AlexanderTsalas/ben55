"use client";

import { useState } from "react";

interface ContactSectionDict {
    title: string;
    subtitle: string;
    description: string;
    info: {
        addressLabel: string;
        phoneLabel: string;
        emailLabel: string;
        addressValue: string;
        phoneValue: string;
        emailValue: string;
    };
    form: {
        nameLabel: string;
        emailLabel: string;
        phoneLabel: string;
        messageLabel: string;
        submitButton: string;
        successMessage: string;
        errorMessage: string;
    };
}

export default function ContactPreview({ dict }: { dict: ContactSectionDict }) {
    const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("submitting");

        // Simulate API call
        setTimeout(() => {
            setFormState("success");
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-white relative overflow-hidden">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl rounded-sm overflow-hidden">
                    {/* Left Column: Info (Tiffany Blue Background) */}
                    <div className="bg-primary p-12 lg:p-16 text-white flex flex-col justify-center relative overflow-hidden">
                        {/* Decorative Circle */}
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

                        <span className="text-white/80 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
                            {dict.subtitle}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                            {dict.title}
                        </h2>
                        <p className="text-white/90 text-lg mb-12 max-w-md leading-relaxed">
                            {dict.description}
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-2">{dict.info.addressLabel}</h3>
                                <p className="text-xl font-medium">{dict.info.addressValue}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-2">{dict.info.phoneLabel}</h3>
                                <p className="text-xl font-medium">{dict.info.phoneValue}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-2">{dict.info.emailLabel}</h3>
                                <p className="text-xl font-medium">{dict.info.emailValue}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form (White Background) */}
                    <div className="bg-neutral-50 p-12 lg:p-16 flex flex-col justify-center">
                        {formState === "success" ? (
                            <div className="text-center py-12 animate-fade-in">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <h3 className="text-2xl font-serif text-neutral-900 mb-2">{dict.form.successMessage}</h3>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2 uppercase tracking-wide">
                                        {dict.form.nameLabel}
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        className="w-full px-0 py-3 border-b border-neutral-300 bg-transparent focus:border-primary focus:ring-0 transition-colors text-neutral-900 placeholder-neutral-400"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2 uppercase tracking-wide">
                                            {dict.form.emailLabel}
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full px-0 py-3 border-b border-neutral-300 bg-transparent focus:border-primary focus:ring-0 transition-colors text-neutral-900"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2 uppercase tracking-wide">
                                            {dict.form.phoneLabel}
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            className="w-full px-0 py-3 border-b border-neutral-300 bg-transparent focus:border-primary focus:ring-0 transition-colors text-neutral-900"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2 uppercase tracking-wide">
                                        {dict.form.messageLabel}
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        required
                                        className="w-full px-0 py-3 border-b border-neutral-300 bg-transparent focus:border-primary focus:ring-0 transition-colors text-neutral-900 resize-none"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={formState === "submitting"}
                                    className="w-full bg-neutral-900 text-white py-4 px-8 uppercase tracking-widest font-bold hover:bg-neutral-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                                >
                                    {formState === "submitting" ? "..." : dict.form.submitButton}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
