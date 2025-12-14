import Link from "next/link";

interface HeroDict {
    titleMain: string;
    titleSub: string;
    description: string;
    ctaResults: string;
    ctaContact: string;
}

export default function Hero({ dict, lang }: { dict: HeroDict; lang: string }) {
    return (
        <section className="relative h-screen flex items-center overflow-hidden">
            {/* Background Video */}
            <video
                key="hero-video"
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src="/videos/hero.mp4" type="video/mp4" />
                {/* Fallback for browsers that don't support video */}
                <div className="bg-neutral-900 w-full h-full" />
            </video>

            {/* Overlay to dim the video for text readability */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10" />

            {/* Content */}
            <div className="w-full px-6 md:px-12 lg:px-24 relative z-20 text-white">
                <div className="max-w-3xl space-y-6 animate-fade-in-up text-left">
                    <h1 className="text-5xl lg:text-7xl font-serif leading-[1.1] mb-2">
                        {dict.titleMain}
                    </h1>
                    <h2 className="text-2xl lg:text-3xl font-light tracking-wide text-neutral-200">
                        {dict.titleSub}
                    </h2>

                    <p className="text-lg lg:text-xl text-neutral-100 max-w-xl leading-relaxed pt-4">
                        {dict.description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-8 justify-start">
                        <Link
                            href={`/${lang}/services`}
                            className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold tracking-widest uppercase transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/20 rounded-sm text-center"
                        >
                            {dict.ctaResults}
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 border border-white hover:bg-white hover:text-neutral-900 text-white font-bold tracking-widest uppercase transition-all rounded-sm text-center"
                        >
                            {dict.ctaContact}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
