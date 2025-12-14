"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale } from "@/i18n-config";

interface NavigationDict {
    doctor: string;
    services: string;
    articles: string;
    faq: string;
}

interface HeaderDict {
    brandName: string;
    brandSubtitle: string;
}

export default function Header({
    dict,
    headerDict,
    lang
}: {
    dict: NavigationDict;
    headerDict: HeaderDict;
    lang: Locale;
}) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const redirectedPathName = (locale: string) => {
        if (!pathname) return "/";
        const segments = pathname.split("/");
        // segments[0] is empty because path starts with /
        // segments[1] is the locale (e.g., 'el', 'en')
        segments[1] = locale;
        return segments.join("/");
    };

    const navigation = [
        { name: dict.doctor, href: `/${lang}/doctor` },
        { name: dict.services, href: `/${lang}/services` },
        { name: dict.articles, href: `/${lang}/blog` },
        { name: dict.faq, href: `/${lang}/faq` },
    ];

    const languages = [
        { code: 'el', label: 'EL' },
        { code: 'en', label: 'EN' },
        { code: 'fr', label: 'FR' },
        { code: 'it', label: 'IT' },
        { code: 'ru', label: 'RU' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
                : "bg-gradient-to-b from-black/20 to-transparent py-5"
                }`}
        >
            <div className="w-full px-6 md:px-12 lg:px-24 flex items-center justify-between">
                {/* Logo */}
                <Link href={`/${lang}`} className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xl group-hover:bg-primary-dark transition-colors shadow-sm">
                        B
                    </div>
                    <div className="flex flex-col">
                        <span className={`text-lg font-serif tracking-wide uppercase leading-tight transition-colors ${isScrolled ? 'text-neutral-900' : 'text-white drop-shadow-md'}`}>
                            {headerDict.brandName}
                        </span>
                        <span className={`text-[10px] tracking-[0.2em] uppercase font-bold transition-colors ${isScrolled ? 'text-primary' : 'text-primary-light drop-shadow-sm'}`}>
                            {headerDict.brandSubtitle}
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`text-sm font-medium tracking-wide uppercase hover:text-primary transition-colors ${isScrolled
                                ? "text-neutral-600"
                                : "text-white drop-shadow-md hover:text-primary-light"
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Language Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                            className={`flex items-center gap-1 text-sm font-bold uppercase transition-colors ${isScrolled
                                ? "text-neutral-600 hover:text-primary"
                                : "text-white hover:text-primary-light drop-shadow-md"
                                }`}
                        >
                            {lang.toUpperCase()}
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>

                        {isLangMenuOpen && (
                            <div className="absolute top-full right-0 mt-2 w-24 bg-white rounded-sm shadow-lg border border-neutral-100 py-1 flex flex-col animate-fade-in-up">
                                {languages.map((l) => (
                                    <Link
                                        key={l.code}
                                        href={redirectedPathName(l.code)}
                                        onClick={() => setIsLangMenuOpen(false)}
                                        className={`px-4 py-2 text-xs font-bold text-neutral-600 hover:bg-neutral-50 hover:text-primary block text-center ${lang === l.code ? 'text-primary' : ''}`}
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </nav>

                {/* Mobile Menu Button (Placeholder) */}
                <button className={`md:hidden transition-colors ${isScrolled ? "text-primary" : "text-white drop-shadow-md"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
