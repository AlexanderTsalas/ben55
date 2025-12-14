

import { SERVICES_DATA } from '@/constants/services';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { InfoCard } from '@/components/services/InfoCard';

export async function generateStaticParams() {
    return SERVICES_DATA.map((service) => ({
        slug: service.slug,
    }));
}

export default async function ServiceDetailsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const service = SERVICES_DATA.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    // Data Fallbacks
    const details = service.details || {};
    const {
        beforeAfterImages = [service.image, service.image], // Fallback to main image twice
        benefits = ['Βελτίωση εμφάνισης', 'Αύξηση αυτοπεποίθησης', 'Εξατομικευμένο αποτέλεσμα'],
        complications = ['Συζητούνται κατά την επίσκεψη'],
        recoveryTime = 'Κατόπιν συνεννόησης',
        procedureSteps = ['Συμβουλευτική', 'Θεραπεία', 'Αποθεραπεία'],
        longDescription = `Αναλυτικές πληροφορίες για την υπηρεσία ${service.title}. Ο Dr. Μπενετάτος θα σας ενημερώσει πλήρως για τη διαδικασία κατά την επίσκεψή σας.`
    } = details;

    return (
        <div className="min-h-screen pt-24 pb-12 bg-neutral-50 font-sans">

            {/* Hero / Header Section */}
            <section className="container mx-auto px-6 md:px-12 lg:px-24 mb-12">
                <div className="flex flex-col gap-3 text-center items-center mb-8 animate-fade-in-up">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
                        {service.subCategory || service.category}
                    </span>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-neutral-900 leading-tight">
                        {service.title}
                    </h1>
                </div>

                {/* Before & After Gallery */}
                <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl bg-white p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {beforeAfterImages.slice(0, 2).map((img, idx) => (
                            <div key={idx} className="relative aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden rounded-2xl group shadow-lg">
                                <Image
                                    src={img}
                                    alt={`${service.title} ${idx === 0 ? 'Πριν' : 'Μετά'}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 px-4 py-1 bg-black/60 backdrop-blur-md rounded-full">
                                    <span className="text-white text-sm font-bold uppercase tracking-widest">
                                        {idx === 0 ? 'Πριν' : 'Μετά'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-neutral-500 text-sm mt-4 italic">
                        * Τα αποτελέσματα ενδέχεται να διαφέρουν από ασθενή σε ασθενή.
                    </p>
                </div>
            </section>

            {/* Info Boxes Component */}
            <section className="container mx-auto px-6 md:px-12 lg:px-24 mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {/* Benefits */}
                    <InfoCard
                        title="Οφέλη"
                        icon={<path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                        items={benefits}
                        delay={0.1}
                    />

                    {/* Recovery */}
                    <InfoCard
                        title="Χρόνος Ανάρρωσης"
                        icon={<path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />}
                        content={recoveryTime}
                        delay={0.2}
                    />

                    {/* Steps */}
                    <InfoCard
                        title="Βήματα Διαδικασίας"
                        icon={<path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />}
                        items={procedureSteps}
                        delay={0.3}
                    />

                    {/* Complications */}
                    <InfoCard
                        title="Επιπλοκές"
                        icon={<path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />}
                        items={complications}
                        delay={0.4}
                    />

                </div>
            </section>

            {/* Article Section */}
            <section className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-neutral-100">
                    <h2 className="text-3xl font-serif text-neutral-900 mb-8 pb-4 border-b border-neutral-100">
                        Περιγραφή Διαδικασίας
                    </h2>
                    <article className="prose prose-lg prose-neutral max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                        {longDescription}
                    </article>
                </div>
            </section>

        </div>
    );
}
