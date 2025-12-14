'use client';

import { motion } from 'framer-motion';
import { ServiceCategory } from '@/constants/services';


type ServiceFilterProps = {
    categories: ServiceCategory[];
    activeCategory: string;
    activeSubCategory?: string;
    onSelectCategory: (id: string) => void;
    onSelectSubCategory: (sub: string) => void;
};

export default function ServiceFilter({
    categories,
    activeCategory,
    activeSubCategory,
    onSelectCategory,
    onSelectSubCategory,
}: ServiceFilterProps) {
    const activeCategoryData = categories.find((c) => c.id === activeCategory);

    return (
        <div className="w-full lg:w-64 flex-shrink-0 lg:h-[calc(100vh-100px)] lg:sticky lg:top-24 flex flex-col gap-6 z-10 transition-all duration-300">

            {/* Mobile Top Scroll */}
            <div className="lg:hidden w-full overflow-x-auto pb-4 scrollbar-hide">
                <div className="flex gap-3 px-4 min-w-max">
                    <button
                        onClick={() => onSelectCategory('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'all'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
                            }`}
                    >
                        Όλες
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => onSelectCategory(category.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category.id
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
                                }`}
                        >
                            {category.title}
                        </button>
                    ))}
                </div>

                {/* Mobile SubCategories */}
                {activeCategoryData?.subCategories && (
                    <div className="flex gap-2 px-4 mt-3 min-w-max border-t pt-2 border-gray-100">
                        <button
                            onClick={() => onSelectSubCategory('')}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${!activeSubCategory
                                ? 'bg-gray-800 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Όλα
                        </button>
                        {activeCategoryData.subCategories.map((sub) => (
                            <button
                                key={sub}
                                onClick={() => onSelectSubCategory(sub)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${activeSubCategory === sub
                                    ? 'bg-gray-800 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {sub}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex flex-col gap-2 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-xl">
                <h3 className="text-xl font-serif text-gray-900 mb-4 px-2">Κατηγορίες</h3>
                <button
                    onClick={() => onSelectCategory('all')}
                    className={`text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between group ${activeCategory === 'all'
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                >
                    <span>Όλες</span>
                    {activeCategory === 'all' && (
                        <motion.div layoutId="activeIndicator" className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                </button>

                {categories.map((category) => (
                    <div key={category.id} className="flex flex-col">
                        <button
                            onClick={() => onSelectCategory(category.id)}
                            className={`text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between group ${activeCategory === category.id
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <span>{category.title}</span>
                            {activeCategory === category.id && (
                                <motion.div layoutId="activeIndicator" className="w-1.5 h-1.5 rounded-full bg-primary" />
                            )}
                        </button>

                        {/* Desktop SubCategories */}
                        {activeCategory === category.id && category.subCategories && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="pl-8 flex flex-col gap-1 mt-1 border-l-2 border-slate-100 ml-4"
                            >
                                <button
                                    onClick={() => onSelectSubCategory('')}
                                    className={`text-left px-3 py-2 text-sm rounded-lg transition-colors ${!activeSubCategory ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    Όλα
                                </button>
                                {category.subCategories.map(sub => (
                                    <button
                                        key={sub}
                                        onClick={() => onSelectSubCategory(sub)}
                                        className={`text-left px-3 py-2 text-sm rounded-lg transition-colors ${activeSubCategory === sub ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        {sub}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
