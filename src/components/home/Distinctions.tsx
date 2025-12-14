"use client";

interface DistinctionsDict {
    title: string;
    items: string[];
}

export default function Distinctions({ dict }: { dict: DistinctionsDict }) {
    return (
        <section className="py-20 bg-neutral-50 border-t border-neutral-100">
            <div className="container-custom text-center">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-400 mb-12">
                    {dict.title}
                </h3>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {dict.items.map((item, index) => (
                        <div key={index} className="text-xl md:text-2xl font-serif font-bold text-neutral-800">
                            {/* Replacing with text for now as logos are not generated */}
                            {item}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
