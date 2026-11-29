/**
 * Azubross Computers Ltd — Central Business Configuration
 * All details verified from official company flyers.
 */

export const SITE_CONFIG = {
  companyName: 'Azubross Computers Ltd',
  brandShort: 'Azubross Computers',
  shortMark: 'AC',
  tagline: 'Computer Services · Licensed NIN & BVN · Printing Press · POS & Financial Services',
  description:
    'Azubross Computers Ltd provides 24-hour computer maintenance, genuine spare parts supply, licensed NIMC NIN & BVN enrollment, commercial printing, 2-minute passport photography, and POS financial services in Ikeja, Lagos.',

  contact: {
    phoneDisplay: '+234 902 419 1097',
    phoneHref: 'tel:+2349024191097',
    secondaryPhoneDisplay: '+234 806 350 6124',
    secondaryPhoneHref: 'tel:+2348063506124',
    whatsappNumber: '2349024191097',
    whatsappDisplay: '+234 902 419 1097',
    email: 'hello@azubrosscomputers.ng',
    locationShort: 'Ikeja, Lagos, Nigeria',
    addressFull: 'Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos, Nigeria',
    serviceHoursSummary: '24-Hour Services · Home Service Available (T&C Apply)',
    businessHours: [
      { days: 'Service Desk', hours: '24 Hours Daily' },
      { days: 'Walk-In Centre', hours: 'Shop A400, Mammy Market' },
      { days: 'Home Service', hours: 'Available (T&C Apply)' },
    ],
  },

  socials: [
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'X (Twitter)', href: 'https://x.com', icon: 'twitter' },
    { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  ],

  navigation: [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'computer-services', label: 'Computer & IT', path: '/computer-services' },
    { id: 'nin-bvn', label: 'NIN & BVN', path: '/nin-bvn' },
    { id: 'printing', label: 'Printing & Passport', path: '/printing-passport' },
    { id: 'pos-finance', label: 'POS & Finance', path: '/pos-finance' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ],

  hero: {
    image: '/src/assets/images/hero_lagos_it_team_1795917366782.jpg',
    imageAlt: 'Azubross Computers Ltd technical team collaborating in Lagos',
    headline: 'Your Trusted Partner for Smarter IT, Identity & Printing Solutions',
    subheadline:
      '24-hour computer repairs and spare parts, licensed NIN & BVN enrollment, commercial printing press, 2-minute passport photos, and POS financial services in Ikeja, Lagos.',
    primaryCta: 'Request a Free Quote',
    secondaryCta: 'Explore Our Services',
    highlights: [
      {
        id: '24-hour-service',
        title: '24-Hour Service Desk',
        description: 'Dependable round-the-clock support for urgent computer, printing, and POS needs.',
        icon: 'zap',
      },
      {
        id: 'licensed-nin-bvn',
        title: 'Licensed NIN & BVN Agent',
        description: 'Official NIMC & BVN enrollment plus name, DOB, phone, sex, and address corrections.',
        icon: 'checkShield',
      },
      {
        id: 'all-in-one',
        title: 'Home Service Available',
        description: 'Comfort-zone printing orders and mobile NIN enrollment at your doorstep (T&C apply).',
        icon: 'headset',
      },
    ],
  },

  about: {
    kicker: 'WHO WE ARE',
    heading: "Technology, Identity & Printing Needs? We've Got You Covered.",
    description:
      'Located at Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja, Lagos, Azubross Computers Ltd brings together certified computer technicians, licensed NIMC/BVN enrollment officers, high-grade commercial printing, and reliable POS financial services under one roof.',
    secondaryNote:
      'From diagnosing laptops and supplying computer spare parts to delivering 2-minute passport photographs, flex banners, and NIN/BVN data corrections, we serve individuals, families, and businesses 24 hours a day.',
    image: '/src/assets/images/about_laptop_technician_1795917369054.jpg',
    imageAlt: 'Azubross computer technician servicing a laptop motherboard at our Lagos workshop',
    ctaLabel: 'Why Choose Azubross',
  },

  services: [
    {
      id: 'computer-service-maintenance',
      pageId: 'computer-services',
      path: '/computer-services',
      title: 'Computer Service & Maintenance',
      shortDescription: 'Professional computer repair, preventive maintenance, OS installation, and system troubleshooting.',
      icon: 'laptop',
      turnaround: '24-Hour Service Desk',
      deliverables: [
        'Desktop and laptop hardware diagnostics and board-level repair',
        'Regular computer maintenance, cooling renewal, and virus cleanup',
        'Windows & software installation, configuration, and driver updates',
        'Performance upgrades including RAM and SSD installations',
      ],
      overview:
        'Our technical workshop handles complete computer servicing, fault diagnostics, and preventive maintenance so your laptops and desktops stay fast and reliable.',
    },
    {
      id: 'spare-parts-training',
      pageId: 'computer-services',
      path: '/computer-services',
      title: 'Computer Spare Parts & Training',
      shortDescription: 'Sales and supply of genuine computer spare parts plus practical ICT & computer training.',
      icon: 'cpu',
      turnaround: 'In-Stock & Custom Order',
      deliverables: [
        'Sales and suppliers of genuine computer spare parts, batteries, and chargers',
        'Replacement screens, keyboards, SSDs, RAM modules, and accessories',
        'Hands-on computer training for beginners, students, and office staff',
        'Online portal registration, typesetting, and book shop stationery supplies',
      ],
      overview:
        'Source dependable computer components and accessories directly from our Ikeja centre, or enroll in structured computer training designed for real-world productivity.',
    },
    {
      id: 'nin-bvn-enrollment',
      pageId: 'nin-bvn',
      path: '/nin-bvn',
      title: 'Licensed NIN & BVN Enrollment',
      shortDescription: 'Authorized NIMC National Identification Number (NIN) & BVN registration and data correction.',
      icon: 'shield',
      turnaround: 'Walk-In or Home Service',
      deliverables: [
        'New NIN enrollment and BVN biometric registration',
        'Correction of Name and Date of Birth (DOB)',
        'Correction of Phone Number, Sex, and Residential Address',
        'Convenient home service enrollment available (T&C apply)',
      ],
      overview:
        'As a licensed NIN and BVN enrollment agent, Azubross Computers Ltd processes new registrations and official NIMC data corrections accurately without stress.',
    },
    {
      id: 'printing-press',
      pageId: 'printing',
      path: '/printing-passport',
      title: 'Commercial Printing Press',
      shortDescription: 'Best quality printing from your comfort zone: flex banners, ID cards, wedding cards, calendars & receipts.',
      icon: 'printer',
      turnaround: 'Express Turnaround',
      deliverables: [
        'Plastic ID cards, complimentary/business cards, and official letterheads',
        'Flex banners, posters, calendars, and receipt booklets',
        'Wedding invitation cards and event stationery',
        'Photocopy, scanning, typesetting, laminating, and spiral binding',
      ],
      overview:
        'Azubross Printing Press delivers sharp, durable commercial prints for corporate offices, events, and everyday documents—available in-shop or from your comfort zone.',
    },
    {
      id: 'express-passport',
      pageId: 'printing',
      path: '/printing-passport',
      title: '2-Minute Express Passport Photos',
      shortDescription: 'Crisp, regulation-ready passport photographs printed in 2 minutes: 4 copies ₦750 · 8 copies ₦1,000.',
      icon: 'camera',
      turnaround: 'Ready in 2 Minutes',
      deliverables: [
        'Studio lighting and clean background compliant with visa & ID standards',
        '4 Passport Copies — ₦750',
        '8 Passport Copies — ₦1,000',
        'Instant digital copy or physical print delivery',
      ],
      overview:
        'Need urgent passport photographs for official forms, school admissions, or travel? Walk in and leave with studio-grade prints in just 2 minutes.',
    },
    {
      id: 'pos-daily-contribution',
      pageId: 'pos-finance',
      path: '/pos-finance',
      title: 'POS & Daily Contribution Services',
      shortDescription: 'Fast POS withdrawals & transfers (Visa, Mastercard, Verve) plus structured daily contribution savings.',
      icon: 'creditCard',
      turnaround: '24-Hour Financial Desk',
      deliverables: [
        'Instant POS cash withdrawals, deposits, and bank transfers',
        'Full support for Visa, Mastercard, and Verve debit cards',
        'Trusted Daily Contribution (thrift savings) management',
        'Safe, transparent transaction receipts at Mammy Market, Ikeja',
      ],
      overview:
        'Access cash, execute transfers across Nigerian banks, and build consistent savings through our dependable Daily Contribution and POS financial desk.',
    },
  ],

  whyChooseUs: {
    heading: 'Why Customers & Businesses Trust Azubross',
    subtext:
      'Serving TA Lagbaja Cantonment, Ikeja, and greater Lagos with honest service, fast turnaround, and reliable expertise around the clock.',
    image: '/src/assets/images/why_choose_server_engineer_1795917368019.jpg',
    imageAlt: 'Azubross technical specialist inspecting enterprise computer and network hardware',
    points: [
      {
        title: '24-Hour Service Availability',
        detail: 'Round-the-clock service desk for urgent document, computer, and financial needs.',
      },
      {
        title: 'Licensed NIMC NIN & BVN Agent',
        detail: 'Authorized biometric enrollment and official data corrections you can trust.',
      },
      {
        title: 'Home Service Option (T&C Apply)',
        detail: 'Request mobile NIN enrollment or comfort-zone printing delivery anywhere in Ikeja.',
      },
      {
        title: 'Genuine Computer Spare Parts',
        detail: 'Tested replacement parts, accessories, and dependable hardware repairs.',
      },
      {
        title: '2-Minute Express Studio & Printing',
        detail: 'Instant passport photos (₦750 / ₦1,000) and sharp commercial printing finishes.',
      },
      {
        title: 'Transparent & Friendly Pricing',
        detail: 'Clear upfront pricing with zero hidden charges across every service division.',
      },
    ],
    // Editable placeholder metrics — update with verified business figures anytime
    metrics: [
      { id: 'availability', target: 24, suffix: 'hr', label: 'Round-the-Clock Service Desk' },
      { id: 'passportSpeed', target: 2, suffix: ' min', label: 'Express Passport Turnaround' },
      { id: 'servicesCount', target: 20, suffix: '+', label: 'IT, NIN, Print & POS Services' },
    ],
  },

  processSteps: [
    {
      number: '01',
      title: 'Visit or Call Us',
      description: 'Walk into Shop A400, Mammy Market, Ikeja, or call +234 902 419 1097 / +234 806 350 6124.',
    },
    {
      number: '02',
      title: 'Confirm Requirements',
      description: 'We assess your computer, NIN/BVN update, printing specification, or financial request.',
    },
    {
      number: '03',
      title: 'Fast Execution',
      description: 'Our specialists deliver prompt repairs, biometric capture, express passports, or printing.',
    },
    {
      number: '04',
      title: 'Ready for Pickup or Delivery',
      description: 'Collect at our Ikeja desk or opt for home/comfort-zone service where applicable.',
    },
  ],

  projects: [
    {
      id: 'computer-repairs-parts',
      category: 'Computer & IT',
      title: 'Laptop Diagnostics, Maintenance & Spare Parts Supply',
      location: 'Ikeja, Lagos',
      scope: 'Computer Service & Spare Parts',
      summary:
        'Complete motherboard servicing, SSD/RAM upgrades, screen replacements, and genuine spare parts supply for individual and office systems.',
      outcome: 'Restored peak system speed and extended device reliability.',
      image: '/src/assets/images/project_laptop_diagnostics_1795917369332.jpg',
      imageAlt: 'Laptop motherboard maintenance and diagnostics on a clean ESD workbench',
      visualType: 'image',
    },
    {
      id: 'workstation-upgrades-training',
      category: 'Computer & IT',
      title: 'Desktop Workstation Upgrades & ICT Training Setup',
      location: 'TA Lagbaja Cantonment, Ikeja',
      scope: 'Hardware & Computer Training',
      summary:
        'Configured high-speed desktop workstations with fresh operating systems, productivity suites, and hands-on training workspaces.',
      outcome: 'Equipped staff and students with fast, ready-to-use computing tools.',
      image: '/src/assets/images/project_workstation_upgrade_1795917368969.jpg',
      imageAlt: 'Upgraded desktop workstation open on an engineering bench',
      visualType: 'image',
    },
    {
      id: 'office-it-online-reg',
      category: 'Printing & Passport',
      title: 'Office Document Processing, Printing & Online Registration',
      location: 'Ikeja, Lagos',
      scope: 'Printing Press & Digital Desk',
      summary:
        'Delivered corporate letterheads, plastic ID cards, flex banners, spiral-bound manuals, and online portal registrations.',
      outcome: 'Single-desk turnaround from typesetting to laminated finishing.',
      image: '/src/assets/images/project_office_deployment_1795917367588.jpg',
      imageAlt: 'Modern Lagos office equipped with dual-monitor workstations and printed documentation',
      visualType: 'image',
    },
    {
      id: 'nin-bvn-pos-hub',
      category: 'NIN & BVN',
      title: 'Licensed NIN / BVN Enrollment & 24-Hour POS Desk',
      location: 'Shop A400, Mammy Market, Ikeja',
      scope: 'Identity & Financial Services',
      summary:
        'Integrated biometric enrollment station for NIN/BVN registrations and data corrections alongside Visa, Mastercard, and Verve POS & Daily Contribution services.',
      outcome: 'Fast, compliant identity and cash services 24 hours daily.',
      image: null,
      imageAlt: 'Azubross NIN, BVN, and POS service architecture diagram',
      visualType: 'service-blueprint',
    },
  ],

  divisions: {
    computerServices: {
      subtitle: 'Workshop Repairs · Genuine Spare Parts · ICT Training · Online Services',
      cards: [
        {
          title: 'Computer Service & Maintenance',
          description:
            'Hardware troubleshooting, motherboard servicing, OS installation, virus removal, and routine preventive maintenance for laptops and desktop PCs.',
        },
        {
          title: 'Sales & Suppliers of Computer Spare Parts',
          description:
            'Reliable supply of laptop chargers, batteries, LED/LCD screens, keyboards, hard drives, NVMe SSDs, RAM modules, mice, and system accessories.',
        },
        {
          title: 'Computer Training',
          description:
            'Practical, step-by-step computer literacy, office productivity (Word, Excel, PowerPoint), typesetting, and foundational IT skills.',
        },
        {
          title: 'Online Registration & Book Shop',
          description:
            'Accurate assistance with online portal registrations, institutional applications, exam forms, plus everyday stationery and book shop supplies.',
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
    printing: {
      subtitle: 'Best Quality Printing Ever — From Your Comfort Zone',
      passportPricing: [
        { copies: '4 Copies', price: '₦750', note: 'Ready in 2 minutes' },
        { copies: '8 Copies', price: '₦1,000', note: 'Ready in 2 minutes' },
      ],
      catalog: [
        'Plastic I.D Cards',
        'Letter Heading',
        'Posters & Flex Banners',
        'Wedding Cards & Invitation Cards',
        'Complimentary / Business Cards',
        'Calendars',
        'Receipts & Invoice Booklets',
        'Photocopy & Scanning',
        'Typesetting',
        'Laminating & Spiral Binding',
      ],
    },
    posFinance: {
      subtitle: 'Shop A400, Mammy Market, TA Lagbaja Cantonment, Ikeja · 24-Hour Services',
      cardsSupported: ['Visa', 'Mastercard', 'Verve'],
      offerings: [
        {
          title: 'POS Cash Withdrawals & Transfers',
          description:
            'Fast, reliable POS transactions supporting Visa, Mastercard, and Verve cards with instant transaction receipts.',
        },
        {
          title: 'Daily Contribution (Thrift / Savings)',
          description:
            'Structured daily contribution plans helping traders, professionals, and Cantonment residents save consistently.',
        },
        {
          title: 'Bill Payments & Airtime / Data',
          description:
            'Convenient utility bill settlements, cable TV subscriptions, and mobile top-ups at our 24-hour desk.',
        },
      ],
    },
  },
};
