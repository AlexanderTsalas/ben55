export type Service = {
    id: string;
    title: string;
    category: string;
    subCategory?: string;
    image: string;
    slug: string;
    details?: {
        beforeAfterImages?: string[];
        benefits?: string[];
        complications?: string[];
        recoveryTime?: string;
        procedureSteps?: string[];
        longDescription?: string;
    };
};

export type ServiceCategory = {
    id: string;
    title: string;
    subCategories?: string[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
    {
        id: 'face',
        title: 'Πρόσωπο',
        subCategories: ['Χειρουργική', 'Ενέσιμες Θεραπείες'],
    },
    {
        id: 'skin',
        title: 'Δέρμα',
        subCategories: ['Χειρουργική', 'LASER'],
    },
    {
        id: 'breast',
        title: 'Στήθος',
        subCategories: ['Χειρουργική', 'Μη Επεμβάσιμες'],
    },
    {
        id: 'body',
        title: 'Σώμα',
    },
    {
        id: 'combined',
        title: 'Συνδυαστικές Επεμβάσεις',
    },
    {
        id: 'men',
        title: 'Άνδρες',
    },
];

export const SERVICES_DATA: Service[] = [
    // Face - Surgical
    {
        id: 'facelift',
        title: 'Facelift – Ρυτιδεκτομή Ανόρθωση Προσώπου και Λαιμού',
        category: 'face',
        subCategory: 'Χειρουργική',
        image: '/images/services/facelift.jpg',
        slug: 'facelift',
        details: {
            beforeAfterImages: [
                '/images/services/facelift.jpg', // Placeholder reusing main image
                '/images/services/facelift.jpg'
            ],
            benefits: [
                'Νεανική και ξεκούραστη όψη',
                'Βελτίωση του περιγράμματος του προσώπου',
                'Εξάλειψη βαθιών ρυτίδων',
                'Μακροχρόνια αποτελέσματα'
            ],
            complications: [
                'Οίδημα και εκχυμώσεις (παροδικά)',
                'Πιθανότητα λοίμωξης (σπάνια)',
                'Προσωρινή υπαισθησία'
            ],
            recoveryTime: '10-14 ημέρες για την επιστροφή σε κοινωνικές δραστηριότητες. Πλήρης αποθεραπεία σε 3-6 μήνες.',
            procedureSteps: [
                'Προεγχειρητικός έλεγχος και σχεδιασμός',
                'Χορήγηση αναισθησίας (συνήθως γενική ή μέθη)',
                'Τομές σε δυσδιάκριτα σημεία (π.χ. πίσω από τα αυτιά)',
                'Αναδιανομή λίπους και σύσφιξη μυών',
                'Αφαίρεση περίσσειας δέρματος',
                'Συρραφή τομών'
            ],
            longDescription: 'Το Facelift (Ρυτιδεκτομή) είναι η πιο αποτελεσματική μέθοδος για την αντιμετώπιση της χαλάρωσης του δέρματος και των βαθιών ρυτίδων του προσώπου και του λαιμού. Στόχος της επέμβασης δεν είναι η αλλαγή των χαρακτηριστικών, αλλά η επαναφορά της φρεσκάδας και της νεανικότητας που έχει χαθεί με το πέρασμα του χρόνου. \n\nΗ διαδικασία εξατομικεύεται πλήρως ανάλογα με τις ανάγκες του κάθε προσώπου, συνδυάζοντας συχνά τεχνικές όπως η βλεφαροπλαστική ή η μεταφορά λίπους για ένα ολοκληρωμένο αποτέλεσμα.'
        }
    },
    {
        id: 'blepharoplasty',
        title: 'Βλεφαροπλαστική',
        category: 'face',
        subCategory: 'Χειρουργική',
        image: '/images/services/blepharoplasty.jpg',
        slug: 'blepharoplasty',
    },
    {
        id: 'browlift',
        title: 'Ανόρθωση Μετώπου - Ορφρύων',
        category: 'face',
        subCategory: 'Χειρουργική',
        image: '/images/services/browlift.jpg',
        slug: 'browlift',
    },
    {
        id: 'rhinoplasty',
        title: 'Ρινοπλαστική (Λειτουργική Ρινοπλαστική)',
        category: 'face',
        subCategory: 'Χειρουργική',
        image: '/images/services/rhinoplasty.jpg',
        slug: 'rhinoplasty',
    },
    {
        id: 'otoplasty',
        title: 'Ωτοπλαστική',
        category: 'face',
        subCategory: 'Χειρουργική',
        image: '/images/services/otoplasty.jpg',
        slug: 'otoplasty',
    },
    // Face - Injectables
    {
        id: 'hyaluronic',
        title: 'Υαλουρονικό Οξύ',
        category: 'face',
        subCategory: 'Ενέσιμες Θεραπείες',
        image: '/images/services/hyaluronic.jpg',
        slug: 'hyaluronic-acid',
    },
    {
        id: 'fat-transfer-face',
        title: 'Μεταφορά Λίπους στο Πρόσωπο',
        category: 'face',
        subCategory: 'Ενέσιμες Θεραπείες',
        image: '/images/services/fat-transfer-face.jpg',
        slug: 'fat-transfer-face',
    },
    {
        id: 'wrinkle-treatment',
        title: 'Ενέσιμη θεραπεία ρυτίδων',
        category: 'face',
        subCategory: 'Ενέσιμες Θεραπείες',
        image: '/images/services/wrinkle-treatment.jpg',
        slug: 'wrinkle-treatment',
    },
    {
        id: 'prp',
        title: 'Αυτόλογη Μεσοθεραπεία PRP',
        category: 'face',
        subCategory: 'Ενέσιμες Θεραπείες',
        image: '/images/services/prp.jpg',
        slug: 'prp-mesotherapy',
    },
    {
        id: 'face-rejuvenation',
        title: 'Ανάπλαση Προσώπου',
        category: 'face',
        subCategory: 'Ενέσιμες Θεραπείες',
        image: '/images/services/face-rejuvenation.jpg',
        slug: 'face-rejuvenation',
    },

    // Skin - Surgical
    {
        id: 'skin-lesions',
        title: 'Σπίλοι, Κύστεις, Λιπώματα και Θηλώματα Δέρματος',
        category: 'skin',
        subCategory: 'Χειρουργική',
        image: '/images/services/skin-lesions.jpg',
        slug: 'skin-lesions',
    },
    {
        id: 'skin-cancer',
        title: 'Καρκίνος του Δέρματος',
        category: 'skin',
        subCategory: 'Χειρουργική',
        image: '/images/services/skin-cancer.jpg',
        slug: 'skin-cancer',
    },
    {
        id: 'scar-repair',
        title: 'Επιδιόρθωση Ουλών',
        category: 'skin',
        subCategory: 'Χειρουργική',
        image: '/images/services/scar-repair.jpg',
        slug: 'scar-repair',
    },
    // Skin - LASER
    {
        id: 'laser-resurfacing',
        title: 'LASER Αναδόμησης Δέρματος',
        category: 'skin',
        subCategory: 'LASER',
        image: '/images/services/laser-resurfacing.jpg',
        slug: 'laser-resurfacing',
    },
    {
        id: 'laser-hair-removal',
        title: 'LASER Αποτρίχωση',
        category: 'skin',
        subCategory: 'LASER',
        image: '/images/services/laser-hair-removal.jpg',
        slug: 'laser-hair-removal',
    },
    {
        id: 'photorejuvenation',
        title: 'Φωτοανάπλαση',
        category: 'skin',
        subCategory: 'LASER',
        image: '/images/services/photorejuvenation.jpg',
        slug: 'photorejuvenation',
    },
    {
        id: 'antiaging',
        title: 'Αντιγήρανση',
        category: 'skin',
        subCategory: 'LASER',
        image: '/images/services/antiaging.jpg',
        slug: 'antiaging',
    },

    // Breast - Surgical
    {
        id: 'breast-augmentation',
        title: 'Αυξητική Μαστών με Ένθεμα Σιλικόνης',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/breast-augmentation.jpg',
        slug: 'breast-augmentation',
    },
    {
        id: 'breast-reduction',
        title: 'Μειωτική Μαστών',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/breast-reduction.jpg',
        slug: 'breast-reduction',
    },
    {
        id: 'breast-lift',
        title: 'Ανόρθωση Μαστών - Μαστοπηξία',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/breast-lift.jpg',
        slug: 'breast-lift',
    },
    {
        id: 'mazopexy', // Assuming "Ανιστομαστία - Ασυμμετρία" refers to correction of asymmetry
        title: 'Ανιστομαστία - Ασυμμετρία',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/asymmetry.jpg',
        slug: 'breast-asymmetry',
    },
    {
        id: 'implant-problems',
        title: 'Προβλήματα Ενθεμάτων Σιλικόνης',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/implant-problems.jpg',
        slug: 'implant-problems',
    },
    {
        id: 'inverted-nipples',
        title: 'Εισολκή Θηλών - Ανεστραμμένες Θηλές',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/inverted-nipples.jpg',
        slug: 'inverted-nipples',
    },
    {
        id: 'fat-augmentation',
        title: 'Αυξητική Μαστού με Λίπος',
        category: 'breast',
        subCategory: 'Χειρουργική',
        image: '/images/services/fat-augmentation.jpg',
        slug: 'fat-augmentation',
    },
    // Breast - Non-Invasive (Based on structure provided, labeled "Μη Επεμβάσιμες" but contents look like reconstruction/other)
    // NOTE: The structure provided has "Θεραπεία Καρκίνου", "Ογκοπλαστική" etc under "Μη Επεμβάσιμες". I will follow the structure even if names seem surgical.
    {
        id: 'cancer-treatment',
        title: 'Θεραπεία Καρκίνου',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/breast-cancer-treatment.jpg',
        slug: 'breast-cancer-treatment',
    },
    {
        id: 'oncoplastic',
        title: 'Ογκοπλαστική',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/oncoplastic.jpg',
        slug: 'oncoplastic',
    },
    {
        id: 'silicone-implants-recon',
        title: 'Ενθέματα Σιλικόνης',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/silicone-implants-recon.jpg',
        slug: 'silicone-implants-recon',
    },
    {
        id: 'nipple-recon',
        title: 'Αποκατάσταση Θηλής',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/nipple-recon.jpg',
        slug: 'nipple-reconstruction',
    },
    {
        id: 'abdominal-recon',
        title: 'Αποκατάσταση μέσω Κοιλείας',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/abdominal-recon.jpg',
        slug: 'abdominal-reconstruction',
    },
    {
        id: 'back-recon',
        title: 'Αποκατάσταση μέσω Πλάτης',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/back-recon.jpg',
        slug: 'back-reconstruction',
    },
    {
        id: 'thigh-gluteal-recon',
        title: 'Αποκατάσταση μέσω Μηρού & Γλουτού',
        category: 'breast',
        subCategory: 'Μη Επεμβάσιμες',
        image: '/images/services/thigh-gluteal-recon.jpg',
        slug: 'thigh-gluteal-reconstruction',
    },

    // Body
    {
        id: 'liposuction',
        title: 'Λιποαναρρόφηση',
        category: 'body',
        image: '/images/services/liposuction.jpg',
        slug: 'liposuction',
    },
    {
        id: 'abdominoplasty',
        title: 'Κοιλιοπλαστική',
        category: 'body',
        image: '/images/services/abdominoplasty.jpg',
        slug: 'abdominoplasty',
    },
    {
        id: 'brachioplasty',
        title: 'Βραχιονοπλαστική',
        category: 'body',
        image: '/images/services/brachioplasty.jpg',
        slug: 'brachioplasty',
    },
    {
        id: 'thigh-lift',
        title: 'Ανόρθωση Μηρών',
        category: 'body',
        image: '/images/services/thigh-lift.jpg',
        slug: 'thigh-lift',
    },
    {
        id: 'labioplasty',
        title: 'Αιδοιοπλαστική',
        category: 'body',
        image: '/images/services/labioplasty.jpg',
        slug: 'labioplasty',
    },
    {
        id: 'brazilian-butt-lift',
        title: 'Ανόρθωση Γλουτών με Λίπος',
        category: 'body',
        image: '/images/services/bbl.jpg',
        slug: 'brazilian-butt-lift',
    },

    // Combined
    {
        id: 'mommy-makeover',
        title: 'Mommy Makeover',
        category: 'combined',
        image: '/images/services/mommy-makeover.jpg',
        slug: 'mommy-makeover',
    },
    {
        id: 'facial-makeover',
        title: 'Facial Makeover',
        category: 'combined',
        image: '/images/services/facial-makeover.jpg',
        slug: 'facial-makeover',
    },
    {
        id: 'massive-weight-loss',
        title: 'Πλαστική Μετά από Μαζική Απώλεια Βάρους',
        category: 'combined',
        image: '/images/services/massive-weight-loss.jpg',
        slug: 'massive-weight-loss',
    },

    // Men
    {
        id: 'gynecomastia',
        title: 'Μειωτική Ανδρικών Μαστών – Γυναικομαστία',
        category: 'men',
        image: '/images/services/gynecomastia.jpg',
        slug: 'gynecomastia',
    },
    {
        id: 'men-face',
        title: 'Αισθητική Χειρουργική Προσώπου για τον Άνδρα',
        category: 'men',
        image: '/images/services/men-face.jpg',
        slug: 'men-face',
    },
    {
        id: 'men-body',
        title: 'Χειρουργικές Επεμβάσεις Σώματος για τον Άνδρα',
        category: 'men',
        image: '/images/services/men-body.jpg',
        slug: 'men-body',
    },
];
