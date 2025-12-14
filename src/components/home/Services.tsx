"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Static Imports
import imgFace from "@/images/service-face.png";
import imgBreast from "@/images/service-breast.png";
import imgBody from "@/images/service-body.png";
import imgSkin from "@/images/service-skin.png";
import imgMen from "@/images/service-men.png";
import imgCombined from "@/images/service-combined.png";

interface ServiceCategory {
    title: string;
    description: string;
    items: string[];
}

interface ServicesDict {
    badge: string;
    titleMain: string;
    titleSub: string;
    description: string;
    cta: string;
    categories: {
        face: ServiceCategory;
        breast: ServiceCategory;
        body: ServiceCategory;
        skin: ServiceCategory;
        men: ServiceCategory;
        combined: ServiceCategory;
    };
}

export default function Services({ dict }: { dict: ServicesDict }) {
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

    const categoriesList = [
        { id: "face", ...dict.categories.face, image: imgFace },
        { id: "breast", ...dict.categories.breast, image: imgBreast },
        { id: "body", ...dict.categories.body, image: imgBody },
        { id: "skin", ...dict.categories.skin, image: imgSkin },
        { id: "men", ...dict.categories.men, image: imgMen },
        { id: "combined", ...dict.categories.combined, image: imgCombined },
    ];

    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            <div className="container-custom mb-16 text-center space-y-4">
                <span className="inline-block text-xs font-bold tracking-[0.2em] text-primary uppercase mb-2">
                    {dict.badge}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-neutral-900">
                    {dict.titleMain} <span className="italic block text-neutral-400 mt-2">{dict.titleSub}</span>
                </h2>
                <p className="max-w-2xl mx-auto text-neutral-600 leading-relaxed">
                    {dict.description}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-[800px]">
                {categoriesList.map((category) => (
                    <div
                        key={category.id}
                        className="relative group overflow-hidden cursor-pointer h-[400px] lg:h-auto"
                        onMouseEnter={() => setHoveredCategory(category.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                    >
                        {/* Background Image */}
                        <Image
                            src={category.image}
                            alt={category.title}
                            fill
                            placeholder="blur"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Overlay - Gradient vs Solid on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 opacity-90 group-hover:opacity-0" />
                        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Content */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-end group-hover:justify-center text-white transition-all duration-500">
                            <h3 className="text-3xl font-serif mb-2 transform group-hover:-translate-y-4 transition-transform duration-500">
                                {category.title}
                            </h3>

                            <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                                <p className="text-white/90 mb-6 font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                    {category.description}
                                </p>
                                <ul className="space-y-2 mb-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                                    {category.items.slice(0, 3).map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm font-medium">
                                            <div className="w-1 h-1 bg-white rounded-full" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <span className="inline-block text-sm font-bold tracking-widest uppercase border-b border-white pb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-300">
                                    {dict.cta}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
