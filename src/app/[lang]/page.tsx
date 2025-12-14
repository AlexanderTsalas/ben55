import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import SpecializedServices from "@/components/home/SpecializedServices";
import DoctorBio from "@/components/home/DoctorBio";
import Distinctions from "@/components/home/Distinctions";
import Testimonials from "@/components/home/Testimonials";
import { getDictionary } from "@/dictionaries/utils";
import { Locale } from "@/i18n-config";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Hero dict={dict.hero} lang={lang} />
      <Services dict={dict.services} />
      <SpecializedServices dict={dict.specializedServices} />
      <DoctorBio dict={dict.doctorBio} />
      <Distinctions dict={dict.distinctions} />
      <Testimonials dict={dict.testimonials} />
    </div>
  );
}
