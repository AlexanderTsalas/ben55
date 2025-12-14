'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Service } from '@/constants/services';
import { usePathname } from 'next/navigation';

type ServiceCardProps = {
    service: Service;
    index: number;
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
    const pathname = usePathname();
    const currentLang = pathname.split('/')[1]; // naive lang extraction

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="group relative h-[400px] sm:h-[550px] w-full rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
        >
            <Link href={`/${currentLang}/services/${service.slug}`}>
                <div className="absolute inset-0">
                    <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Detailed Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="overflow-hidden">
                            <span className="inline-block px-3 py-1 mb-3 text-xs tracking-wider text-white uppercase bg-primary/90 rounded-full backdrop-blur-sm">
                                {service.subCategory || service.category}
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif text-white leading-tight mb-2 group-hover:text-primary-light transition-colors duration-300">
                            {service.title}
                        </h3>
                        <div className="h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                            <span className="inline-flex items-center text-sm text-white/90 mt-2 gap-2">
                                Περισσότερα
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
