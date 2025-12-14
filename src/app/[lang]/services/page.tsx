import { Locale } from '@/i18n-config';
import ExploreServices from '@/components/services/ExploreServices';

// This is a Server Component
export default function ServicesPage({
    params: { lang },
}: {
    params: { lang: Locale };
}) {
    return <ExploreServices />;
}
