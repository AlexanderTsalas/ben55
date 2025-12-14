"use client";

interface TestimonialsDict {
    title: string;
    items: {
        name: string;
        text: string;
        rating: number;
    }[];
}

export default function Testimonials({ dict }: { dict: TestimonialsDict }) {
    return (
        <section className="py-24 bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4 text-neutral-900">
                        {dict.title}
                    </h2>
                    <div className="w-12 h-1 bg-primary mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dict.items.map((item, index) => (
                        <div
                            key={index}
                            className="bg-neutral-50 p-8 rounded-none border border-transparent hover:border-neutral-200 hover:shadow-sm transition-all duration-300"
                        >
                            <div className="flex mb-4 text-primary text-xs tracking-widest">
                                {[...Array(item.rating)].map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                            </div>
                            <p className="text-neutral-600 italic mb-6 leading-relaxed font-light">
                                "{item.text}"
                            </p>
                            <div className="font-bold text-sm uppercase tracking-wide text-neutral-900">
                                {item.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
