import Link from "next/link";

interface LinkItem {
    name: string;
}

interface FooterDict {
    brandDescription: string;
    colTreatments: string;
    colClinic: string;
    colContact: string;
    copyright: string;
    privacy: string;
    terms: string;
    links: {
        treatments: LinkItem[];
        clinic: LinkItem[];
    };
    address: string;
    city: string;
}

export default function Footer({ dict }: { dict: FooterDict }) {
    // Map static structure to dictionary values, assuming order matches or using keys if dict was object map.
    // Dict structure is arrays of objects {name: string}.
    // We'll trust the order matches the previously hardcoded structure for now, or just iterate content.

    return (
        <footer className="bg-neutral-900 text-white pt-20 pb-10 border-t border-neutral-800">
            <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                {/* Brand Column */}
                <div className="space-y-6">
                    <div className="flex flex-col">
                        <span className="text-2xl font-serif tracking-wide uppercase text-white">Dr. Μπενετάτος</span>
                        <span className="text-xs tracking-[0.3em] uppercase text-primary">Πλαστική Χειρουργική</span>
                    </div>
                    <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                        {dict.brandDescription}
                    </p>
                </div>

                {/* Links Columns */}
                <div>
                    <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-6">{dict.colTreatments}</h3>
                    <ul className="space-y-4">
                        {dict.links.treatments.map((link, idx) => (
                            <li key={idx}>
                                <Link href="#" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-6">{dict.colClinic}</h3>
                    <ul className="space-y-4">
                        {dict.links.clinic.map((link, idx) => (
                            <li key={idx}>
                                <Link href="#" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Column */}
                <div>
                    <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-6">{dict.colContact}</h3>
                    <address className="not-italic space-y-4 text-neutral-400 text-sm">
                        <p>{dict.address}<br />{dict.city}</p>
                        <p><a href="tel:+302101234567" className="hover:text-white transition-colors">+30 210 123 4567</a></p>
                        <p><a href="mailto:info@benetatos.com" className="hover:text-white transition-colors">info@benetatos.com</a></p>
                    </address>
                </div>
            </div>

            <div className="container-custom pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500">
                <p>&copy; {new Date().getFullYear()} {dict.copyright}</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link href="#" className="hover:text-neutral-300">{dict.privacy}</Link>
                    <Link href="#" className="hover:text-neutral-300">{dict.terms}</Link>
                </div>
            </div>
        </footer>
    );
}
