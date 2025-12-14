'use client';

import { motion } from 'framer-motion';

export function InfoCard({ title, icon, items, content, delay }: { title: string, icon: any, items?: string[], content?: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-neutral-100 hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        {icon}
                    </svg>
                </div>
                <h3 className="text-xl font-serif text-neutral-900 font-medium">
                    {title}
                </h3>
            </div>

            <div className="text-gray-600 flex-1">
                {items ? (
                    <ul className="space-y-2">
                        {items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm">{content}</p>
                )}
            </div>
        </motion.div>
    )
}
