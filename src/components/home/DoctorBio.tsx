"use client";

import Image from "next/image";

interface DoctorBioDict {
    title: string;
    subtitle: string;
    description: string;
    cta: string;
}

export default function DoctorBio({ dict }: { dict: DoctorBioDict }) {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Column: Text */}
                    <div className="lg:w-1/2 order-2 lg:order-1">
                        <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
                            {dict.subtitle}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-8 text-neutral-900 leading-tight">
                            {dict.title}
                        </h2>
                        <div className="w-24 h-1 bg-primary/20 mb-8" />
                        <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                            {dict.description}
                        </p>
                        <button className="border-b-2 border-neutral-900 pb-1 text-sm font-bold uppercase tracking-widest hover:text-primary hover:border-primary transition-colors">
                            {dict.cta}
                        </button>
                    </div>

                    {/* Right Column: Image */}
                    <div className="lg:w-1/2 order-1 lg:order-2 relative">
                        <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mr-0">
                            {/* Decorative frame */}
                            <div className="absolute top-4 -right-4 w-full h-full border-2 border-primary/30 -z-10" />

                            <div className="relative w-full h-full bg-neutral-200 overflow-hidden">
                                {/* Placeholder for image since generation failed */}
                                <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
                                    <span className="uppercase tracking-widest text-sm">Doctor Portrait</span>
                                </div>
                                {/* 
                    Ideally we would use next/image here. 
                    If we had the image:
                    <Image src="/images/doctor-bio.jpg" alt={dict.title} fill className="object-cover" />
                 */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
