/**
 * Azubross Computers Ltd — Central Business Configuration
 * Focused strictly on Commercial Printing, Home Service Printing (Mainland Lagos Delivery),
 * 2-Minute Express Passport Studio, and Licensed NIN & BVN Enrollment.
 */

export const SITE_CONFIG = {
  companyName: 'Azubross Computers Ltd',
  brandShort: 'Azubross',
  shortMark: 'AZ',
  tagline: 'Commercial Printing Press · Home Service Printing · Licensed NIN & BVN Services',
  description:
    'Azubross Computers Ltd delivers 24-hour commercial printing, 2-minute passport photography, Home Service Printing directly to your doorstep within Mainland, Lagos, and licensed NIMC NIN & BVN enrollment from our Ikeja Head Office and Onigbongbo Branch Office.',

  contact: {
    phoneDisplay: '+234 902 419 1097',
    phoneHref: 'tel:+2349024191097',
    secondaryPhoneDisplay: '+234 806 350 6124',
    secondaryPhoneHref: 'tel:+2348063506124',
    whatsappNumber: '2349024191097',
    whatsappDisplay: '+234 902 419 1097',
    email: 'azubrossconcerns@gmail.com',
    locationShort: 'Ikeja, Mainland Lagos',
    headOffice: {
      label: 'Head Office',
      address: 'Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos',
    },
    branchOffice: {
      label: 'Branch Office',
      address: 'No 22B Ibadiaran Street, Onigbongbo, Ikeja, Lagos',
    },
    addressFull: 'Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos',
    topBarAddress: 'Ikeja Head Office (Mammy Market) & Onigbongbo Branch (22B Ibadiaran St)',
    serviceHoursSummary: '24-Hour Services · We Print & Deliver Within Mainland, Lagos',
    businessHours: [
      { days: 'Service Desk', hours: '24 Hours Daily' },
      { days: 'Head Office', hours: 'Shop A400, Mammy Market' },
      { days: 'Branch Office', hours: '22B Ibadiaran St, Onigbongbo' },
      { days: 'Doorstep Delivery', hours: 'Mainland, Lagos' },
    ],
  },

  socials: [
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'X (Twitter)', href: 'https://x.com', icon: 'twitter' },
    { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  ],

  navigation: [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'printing', label: 'Printing Press', path: '/printing' },
    { id: 'passport', label: 'Express Passport', path: '/passport' },
    { id: 'home-service', label: 'Home Service Printing', path: '/home-service-printing', isBold: true },
    { id: 'nin-bvn', label: 'NIN & BVN', path: '/nin-bvn' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ],

  hero: {
    image: '/src/assets/images/hero_printing_identity_team_1795964037363.jpg',
    imageAlt: 'Azubross Computers Ltd printing press and identity services team reviewing printed proofs in Lagos',
    headline: 'Your Trusted Partner for Printing & NIN/BVN',
    subheadline:
      'From commercial printing and 2-minute passport photos to licensed NIN & BVN enrollment—plus Home Service Printing delivered to your doorsteps within Mainland, Lagos.',
    primaryCta: 'Request a Quote',
    secondaryCta: 'Explore Services',
    highlights: [
      {
        id: 'home-service-printing',
        title: 'Home Service Printing',
        isBoldTitle: true,
        description: 'Order from your comfort zone—we print and deliver straight to your doorsteps within Mainland, Lagos.',
      },
      {
        id: 'licensed-nin-bvn',
        title: 'Licensed NIN & BVN Agent',
        isBoldTitle: false,
        description: 'Official NIMC & BVN enrollment plus Name, DOB, Phone Number, Sex, and Address corrections.',
      },
      {
        id: '24-hour-press',
        title: '24-Hour Print & Passport Studio',
        isBoldTitle: false,
        description: 'Round-the-clock printing press and 2-minute express passport photographs (₦750 / ₦1,000).',
      },
    ],
  },

  about: {
    kicker: 'WHO WE ARE',
    heading: 'Quality Printing & Licensed Identity Enrollment Under One Roof.',
    description:
      'Located at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos, with our branch at No 22B Ibadiaran Street, Onigbongbo, Ikeja, Azubross Computers Ltd combines a full-scale commercial printing press, a 2-minute express passport studio, and a licensed NIMC NIN & BVN enrollment centre.',
    secondaryNote:
      'Need prints without leaving your home or office? Through our Home Service Printing desk, we print and deliver directly to your doorsteps within Mainland, Lagos—24 hours a day.',
    image: '/src/assets/images/about_printing_press_studio_1795964037220.jpg',
    imageAlt: 'Modern commercial digital printing press producing crisp flyers, wedding invitations, letterheads, and calendars',
    ctaLabel: 'Why Choose Azubross',
  },

  services: [
    {
      id: 'commercial-printing-press',
      pageId: 'printing',
      path: '/printing',
      title: 'Commercial Printing Press',
      shortDescription:
        'High-resolution flex banners, posters, plastic ID cards, wedding cards, calendars, letterheads, and receipts.',
      icon: 'printer',
      turnaround: '24-Hour Print Desk',
      deliverables: [
        'Plastic ID cards, complimentary business cards, and official letterheads',
        'Flex banners, posters, custom calendars, and receipt/invoice booklets',
        'Wedding cards, invitation cards, and event programmes',
        'Photocopy, scanning, typesetting, laminating, and spiral binding',
      ],
      overview:
        'Azubross Printing Press delivers sharp, vibrant commercial and event prints with clean finishing—available at our Ikeja press or delivered across Mainland, Lagos.',
    },
    {
      id: 'nin-bvn-enrollment',
      pageId: 'nin-bvn',
      path: '/nin-bvn',
      title: 'Licensed NIN & BVN Enrollment',
      shortDescription:
        'Authorized NIMC National Identification Number (NIN) & BVN registration and official data corrections.',
      icon: 'shield',
      turnaround: 'Walk-In or Home Service',
      deliverables: [
        'New NIN enrollment and BVN biometric registration',
        'Correction of Name and Date of Birth (DOB)',
        'Correction of Phone Number, Sex, and Residential Address',
        'Convenient home service biometric enrollment available (T&C apply)',
      ],
      overview:
        'As a licensed NIN and BVN agent, Azubross Computers Ltd processes new registrations and official NIMC data updates accurately and without delay.',
    },
    {
      id: 'home-service-printing',
      pageId: 'home-service',
      path: '/home-service-printing',
      isBoldTitle: true,
      title: 'Home Service Printing',
      shortDescription:
        'Send your files from home or office—we print and deliver directly to your doorsteps within Mainland, Lagos.',
      icon: 'truck',
      turnaround: 'Mainland Lagos Delivery',
      deliverables: [
        'Remote file submission via WhatsApp or email from your comfort zone',
        'Pre-press proofing before production begins',
        'Doorstep courier delivery anywhere within Mainland, Lagos',
        'Available for bulk flyers, ID cards, invitations, receipts, and flex banners',
      ],
      overview:
        'Skip traffic and queues with Home Service Printing. Send us your design or text, approve your proof, and we print and deliver to your doorsteps within Mainland, Lagos.',
    },
    {
      id: 'express-passport',
      pageId: 'passport',
      path: '/passport',
      title: '2-Minute Express Passport Photos',
      shortDescription:
        'Studio-grade passport photographs ready in 2 minutes: 4 copies ₦750 · 8 copies ₦1,000.',
      icon: 'camera',
      turnaround: 'Ready in 2 Minutes',
      deliverables: [
        'Studio lighting and clean background compliant with visa & official standards',
        '4 Passport Copies — ₦750',
        '8 Passport Copies — ₦1,000',
        'Instant physical prints and optional digital copy',
      ],
      overview:
        'Walk into our Ikeja studio and receive crisp, regulation-ready passport photographs printed and neatly trimmed in just 2 minutes.',
    },
    {
      id: 'document-finishing-stationery',
      pageId: 'printing',
      path: '/printing',
      title: 'Document Finishing & Book Shop',
      shortDescription:
        'Typesetting, photocopy, scanning, laminating, spiral binding, online registration, and everyday stationery.',
      icon: 'fileText',
      turnaround: 'Same-Hour Service',
      deliverables: [
        'Precision document typesetting, photocopy, and high-DPI scanning',
        'Heavy-duty thermal laminating and neat spiral binding',
        'Online portal registration assistance and document preparation',
        'Book shop stationery, envelopes, and office paper supplies',
      ],
      overview:
        'Complete document handling under one roof—from raw manuscript typesetting and scanning to laminated, spiral-bound final presentations.',
    },
  ],

  whyChooseUs: {
    heading: 'Why Clients Across Mainland Lagos Trust Azubross',
    subtext:
      'Serving TA Lagbaja Cantonment, Ikeja, and all Mainland Lagos neighbourhoods with crisp print quality, licensed identity services, and doorstep convenience.',
    image: '/src/assets/images/why_nin_bvn_desk_1795964038576.jpg',
    imageAlt: 'Licensed NIMC enrollment officer at the Azubross identity registration desk',
    points: [
      {
        title: 'Home Service Printing & Doorstep Delivery',
        isBoldTitle: true,
        detail: 'We print and deliver directly to your doorsteps within Mainland, Lagos.',
      },
      {
        title: 'Licensed NIMC NIN & BVN Agent',
        detail: 'Authorized biometric enrollment plus Name, DOB, Phone, Sex & Address updates.',
      },
      {
        title: '24-Hour Printing & Service Desk',
        detail: 'Round-the-clock production for urgent business, academic, and event deadlines.',
      },
      {
        title: '2-Minute Express Passport Studio',
        detail: 'Transparent pricing: 4 copies for ₦750 and 8 copies for ₦1,000.',
      },
      {
        title: 'Best Quality Printing Finishes',
        detail: 'Crisp colour accuracy on flex banners, wedding cards, plastic ID cards & calendars.',
      },
      {
        title: 'Home Service NIN Enrollment (T&C Apply)',
        detail: 'Mobile biometric capture available for families, executives, and offices.',
      },
    ],
    metrics: [
      { id: 'availability', target: 24, suffix: 'hr', label: 'Round-the-Clock Print & Support Desk' },
      { id: 'passportSpeed', target: 2, suffix: ' min', label: 'Express Passport Turnaround' },
      { id: 'mainlandCoverage', target: 100, suffix: '%', label: 'Mainland Lagos Doorstep Delivery' },
    ],
  },

  processSteps: [
    {
      number: '01',
      title: 'Send Order or Walk In',
      description: 'Visit Shop A400, Mammy Market, Ikeja, or send your print brief on WhatsApp.',
    },
    {
      number: '02',
      title: 'Confirm Proof & Details',
      description: 'We verify your print artwork, passport count, or NIN/BVN enrollment records.',
    },
    {
      number: '03',
      title: 'Fast Production or Capture',
      description: 'Your prints roll off the press or your biometric NIN/BVN capture is completed.',
    },
    {
      number: '04',
      title: 'Mainland Doorstep Delivery',
      description: 'Pick up at our Ikeja desk or let us deliver right to your doorstep in Mainland, Lagos.',
    },
  ],

  projects: [
    {
      id: 'passport-id-studio',
      category: 'Passport & ID',
      title: '2-Minute Express Passports & Plastic Staff ID Cards',
      location: 'Ikeja, Lagos',
      scope: 'Express Passport & ID Printing',
      summary:
        'Studio-lit passport photographs (4 copies ₦750 · 8 copies ₦1,000), laminated PVC plastic ID cards, and crisp complimentary business cards.',
      outcome: 'Delivered same-day with clean cuts and durable lamination.',
      image: '/src/assets/images/project_passport_id_studio_1795964038389.jpg',
      imageAlt: 'Express passport photographs, PVC plastic ID cards, and complimentary business cards',
      visualType: 'image',
    },
    {
      id: 'commercial-wedding-printing',
      category: 'Printing Press',
      title: 'Wedding Cards, Calendars, Spiral Binding & Flex Proofs',
      location: 'Ikeja, Lagos',
      scope: 'Commercial Printing Press',
      summary:
        'Produced foil-accented wedding invitations, wall calendars, receipt booklets, spiral-bound manuals, posters, and vibrant flex banners.',
      outcome: 'Sharp colour consistency from proof to finished batch.',
      image: '/src/assets/images/project_commercial_prints_1795964037956.jpg',
      imageAlt: 'Printed wedding invitations, calendars, spiral-bound booklets, and receipt books',
      visualType: 'image',
    },
    {
      id: 'mainland-doorstep-delivery',
      category: 'Home Service Printing',
      title: 'Home Service Printing & Mainland Lagos Doorstep Dispatch',
      location: 'Mainland, Lagos',
      scope: 'Doorstep Print Delivery',
      summary:
        'Remote print orders carefully packaged and dispatched directly to client homes and offices across Ikeja, Yaba, Surulere, and Mainland Lagos.',
      outcome: 'Zero traffic hassle—we print and deliver right to your doorsteps.',
      image: '/src/assets/images/azubross_mainland_delivery_1795964482580.jpg',
      imageAlt: 'Azubross sealed print packages and rolled posters ready for Mainland Lagos doorstep delivery',
      visualType: 'image',
    },
    {
      id: 'nin-bvn-enrollment-hub',
      category: 'NIN & BVN',
      title: 'Licensed NIMC NIN & BVN Enrollment & Data Corrections',
      location: 'Shop A400, Mammy Market, Ikeja',
      scope: 'Identity Services',
      summary:
        'Authorized processing for new NIN and BVN enrollment plus Name, Date of Birth, Phone Number, Sex, and Address corrections—with home service available.',
      outcome: 'Fast, compliant biometric enrollment walk-in or at home.',
      image: null,
      imageAlt: 'Licensed NIMC NIN and BVN enrollment service schematic',
      visualType: 'identity-blueprint',
    },
  ],

  divisions: {
    printing: {
      subtitle: 'Best Quality Printing Ever — Shop A400, Mammy Market, Ikeja & Mainland Delivery',
      catalog: [
        'Plastic I.D Cards',
        'Letter Heading',
        'Posters & Flex Banners',
        'Wedding Cards & Invitation Cards',
        'Complimentary / Business Cards',
        'Calendars',
        'Receipts & Invoice Booklets',
        'Photocopy & Scanning',
        'Typesetting & Online Registration',
        'Laminating, Spiral Binding & Book Shop',
      ],
    },
    passport: {
      subtitle: 'Crisp, Regulation-Ready Studio Passport Photographs in 2 Minutes',
      pricing: [
        { copies: '4 Copies', price: '₦750', note: 'Ready in 2 minutes' },
        { copies: '8 Copies', price: '₦1,000', note: 'Ready in 2 minutes' },
      ],
      features: [
        'Clean white or custom studio background compliant with official guidelines',
        'High-resolution instant drying photo paper',
        'Precision die-cut edges ready for passports, visas, schools & IDs',
        'Digital copy option available on request',
      ],
    },
    homeServicePrinting: {
      subtitle: 'We Print and Deliver to Your Doorsteps Within Mainland, Lagos',
      areas: [
        'Ikeja & GRA',
        'Yaba & Ebute Metta',
        'Surulere',
        'Maryland & Anthony',
        'Ojodu & Berger',
        'Ogba & Agege',
        'Gbagada & Bariga',
        'Oshodi & Isolo',
      ],
      steps: [
        {
          title: 'Send Your File or Concept',
          detail: 'Share your document, design, or print instructions via WhatsApp (+234 902 419 1097) or our quote form.',
        },
        {
          title: 'Approve Digital Proof & Quote',
          detail: 'Confirm layout, paper stock, quantity, and transparent delivery fee before we print.',
        },
        {
          title: 'Print & Mainland Doorstep Delivery',
          detail: 'We print, package securely, and deliver directly to your doorstep anywhere within Mainland, Lagos.',
        },
      ],
    },
    ninBvn: {
      subtitle: 'Licensed NIMC Enrollment Agent · Home Service Available (T&C Apply)',
      ninServices: [
        'New NIN Enrollment (Adults & Minors)',
        'Correction of Name',
        'Correction of Date of Birth',
        'Correction of Phone Number',
        'Correction of Sex & Residential Address',
      ],
      bvnServices: [
        'New Bank Verification Number (BVN) Enrollment',
        'BVN Biometric Capture & Verification Support',
        'BVN Record Update Guidance',
      ],
    },
  },
};
