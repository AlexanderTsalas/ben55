"use client";

interface SpecializedServicesDict {
    title: string;
    description: string;
    items: {
        title: string;
        description: string;
    }[];
}

export default function SpecializedServices({ dict }: { dict: SpecializedServicesDict }) {
    return (
        <section className="py-24 bg-neutral-900 text-white relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-neutral-800/20 skew-x-12 transform translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-50" />

            <div className="container-custom relative z-10">
                <div className="mb-16 max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                        {dict.title}
                    </h2>
                    <p className="text-neutral-400 text-lg leading-relaxed">
                        {dict.description}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {dict.items.map((item, index) => (
                        <div
                            key={index}
                            className="group p-8 border border-neutral-800 bg-neutral-800/30 hover:bg-neutral-800/50 transition-all duration-500 rounded-none relative overflow-hidden"
                        >
                            {/* Hover Highlight */}
                            <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500 ease-in-out" />

                            <div className="mb-6 opacity-50 font-serif text-6xl text-neutral-700 select-none group-hover:text-primary/20 transition-colors">
                                0{index + 1}
                            </div>

                            <h3 className="text-2xl font-serif mb-4 text-white group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
