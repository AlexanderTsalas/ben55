'use client';

import { useState, useMemo } from 'react';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '@/constants/services';
import ServiceFilter from './ServiceFilter';
import ServiceCard from './ServiceCard';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExploreServices() {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [activeSubCategory, setActiveSubCategory] = useState<string>('');

    const filteredServices = useMemo(() => {
        let filtered = SERVICES_DATA;

        if (activeCategory !== 'all') {
            filtered = filtered.filter((service) => service.category === activeCategory);
        }

        if (activeSubCategory) {
            filtered = filtered.filter((service) => service.subCategory === activeSubCategory);
        }

        return filtered;
    }, [activeCategory, activeSubCategory]);

    const handleCategoryChange = (id: string) => {
        setActiveCategory(id);
        setActiveSubCategory(''); // Reset subcategory when category changes
    };

    return (
        <section className="min-h-screen bg-neutral-50 py-12 lg:py-24">
            <div className="w-full px-6 md:px-12 lg:px-24">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Filter Sidebar */}
                    <ServiceFilter
                        categories={SERVICE_CATEGORIES}
                        activeCategory={activeCategory}
                        activeSubCategory={activeSubCategory}
                        onSelectCategory={handleCategoryChange}
                        onSelectSubCategory={setActiveSubCategory}
                    />

                    {/* Main Grid */}
                    <div className="flex-1">
                        <div className="mb-8">
                            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
                                {activeCategory === 'all'
                                    ? 'Όλες οι Υπηρεσίες'
                                    : SERVICE_CATEGORIES.find(c => c.id === activeCategory)?.title}
                            </h1>
                            <p className="text-gray-600 text-lg max-w-2xl">
                                Ανακαλύψτε τις εξειδικευμένες υπηρεσίες μας, σχεδιασμένες για να αναδείξουν την φυσική σας ομορφιά με ασφάλεια και υπευθυνότητα.
                            </p>
                        </div>

                        {filteredServices.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <p className="text-xl text-gray-400 font-serif">Δεν βρέθηκαν υπηρεσίες.</p>
                            </div>
                        ) : (
                            <motion.div
                                layout
                                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                            >
                                <AnimatePresence mode='popLayout'>
                                    {filteredServices.map((service, index) => (
                                        <ServiceCard key={service.id} service={service} index={index} />
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
