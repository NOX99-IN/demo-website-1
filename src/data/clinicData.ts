export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TrustHighlight {
  label: string;
  value: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  duration: string;
  visitType: string;
  priceHint: string;
  iconName: 'sparkles' | 'shieldPlus' | 'smile' | 'layers' | 'sun' | 'heartHandshake';
}

export interface WhyChoosePoint {
  id: string;
  title: string;
  description: string;
  iconName: 'scanLine' | 'shieldCheck' | 'indianRupee' | 'stethoscope';
}

export interface DoctorProfile {
  id: string;
  name: string;
  qualifications: string;
  role: string;
  experience: string;
  registration: string;
  bio: string;
  specialties: string[];
  image: string;
  imageAlt: string;
}

export interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  title: string;
  patientContext: string;
  treatmentUsed: string;
  duration: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeFilterClass?: string;
  afterFilterClass?: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  area: string;
  treatment: string;
  beforeContext: string;
  quote: string;
  visitMonth: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClinicData {
  brand: {
    name: string;
    shortName: string;
    city: string;
    tagline: string;
  };
  navigation: {
    links: NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappUrl: string;
    image: string;
    imageAlt: string;
    trustHighlights: TrustHighlight[];
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    bookActionLabel: string;
    items: ServiceItem[];
  };
  whyChooseUs: {
    kicker: string;
    heading: string;
    subheading: string;
    points: WhyChoosePoint[];
  };
  doctors: {
    kicker: string;
    heading: string;
    subheading: string;
    bookWithDoctorLabel: string;
    profiles: DoctorProfile[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subheading: string;
    dragHint: string;
    ctaLabel: string;
    cases: BeforeAfterCase[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    subheading: string;
    sampleNotice: string;
    items: TestimonialItem[];
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    stillHaveQuestions: string;
    whatsappPrompt: string;
    items: FaqItem[];
  };
  appointment: {
    kicker: string;
    heading: string;
    subheading: string;
    demoNote: string;
    submitLabel: string;
    resetLabel: string;
    successTitle: string;
    successSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      dateLabel: string;
      timeLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    timeSlots: string[];
    serviceOptions: string[];
    highlights: {
      title: string;
      detail: string;
    }[];
  };
  footer: {
    description: string;
    quickLinksHeading: string;
    contactHeading: string;
    timingsHeading: string;
    locationHeading: string;
    addressLines: string[];
    landmark: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    timings: {
      days: string;
      hours: string;
    }[];
    mapTitle: string;
    mapSubtitle: string;
    copyAddressLabel: string;
    copiedAddressLabel: string;
    directionsLabel: string;
    copyright: string;
    demoDisclaimer: string;
  };
}

export const clinicData: ClinicData = {
  brand: {
    name: 'BrightSmile Dental Care',
    shortName: 'BrightSmile',
    city: 'Indiranagar, Bengaluru',
    tagline: 'Gentle, transparent dental care built around your comfort.',
  },
  navigation: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Why Us', href: '#why-choose-us' },
      { label: 'Doctors', href: '#doctors' },
      { label: 'Results', href: '#results' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaLabel: 'Book Appointment',
    ctaHref: '#appointment',
  },
  hero: {
    kicker: 'Indiranagar, Bengaluru · Comprehensive Family & Cosmetic Dentistry',
    headline: 'Your Healthy Smile Starts Here',
    subtext:
      'From gentle teeth cleaning and single-sitting root canals to clear aligners and implants, our specialist team delivers calm, transparent dental care for the whole family.',
    primaryCta: 'Book Appointment',
    secondaryCta: 'WhatsApp Us',
    whatsappUrl:
      'https://wa.me/919845012345?text=Hello%20BrightSmile%20Dental%20Care%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
    image: '/src/assets/images/hero_dental_clinic_1797835206926.jpg',
    imageAlt:
      'BrightSmile Dental Care dentist reviewing digital X-rays with a smiling patient in a bright Indiranagar clinic room',
    trustHighlights: [
      { label: 'Clinic Location', value: '100 Ft Rd, Indiranagar' },
      { label: 'Consultation Hours', value: 'Mon–Sat · 9:30 AM – 8:00 PM' },
      { label: 'Specialist Team', value: '12+ Years Clinical Experience' },
      { label: 'Hygiene Standard', value: 'Class-B Autoclave Sterilized' },
    ],
  },
  services: {
    kicker: 'Clinical Treatments',
    heading: 'Complete Dental Care Under One Roof',
    subheading:
      'Every treatment begins with digital X-rays, a clear explanation on screen, and a written estimate before we start.',
    bookActionLabel: 'Book This Treatment',
    items: [
      {
        id: 'teeth-cleaning',
        number: '01',
        title: 'Teeth Cleaning',
        shortDesc:
          'Ultrasonic scaling and gentle airflow polishing to remove plaque, tartar, and coffee or tea stains without enamel sensitivity.',
        duration: '30–40 mins',
        visitType: 'Single Visit',
        priceHint: 'From ₹1,200',
        iconName: 'sparkles',
      },
      {
        id: 'root-canal',
        number: '02',
        title: 'Root Canal',
        shortDesc:
          'Rotary endodontic treatment under local anaesthesia and digital apex guidance to relieve toothache and save your natural tooth.',
        duration: '45–60 mins',
        visitType: '1–2 Sittings',
        priceHint: 'From ₹4,500',
        iconName: 'shieldPlus',
      },
      {
        id: 'braces',
        number: '03',
        title: 'Braces',
        shortDesc:
          'Self-ligating ceramic braces, metal braces, and custom 3D-scanned clear aligners tailored for teens and working adults.',
        duration: '6–18 months',
        visitType: 'Monthly Checkups',
        priceHint: 'EMI Available',
        iconName: 'smile',
      },
      {
        id: 'dental-implants',
        number: '04',
        title: 'Dental Implants',
        shortDesc:
          '3D CBCT-guided titanium implants paired with natural-shade zirconia crowns that look, feel, and chew like real teeth.',
        duration: 'Guided Placement',
        visitType: 'Custom Crown',
        priceHint: 'From ₹24,000',
        iconName: 'layers',
      },
      {
        id: 'teeth-whitening',
        number: '05',
        title: 'Teeth Whitening',
        shortDesc:
          'Enamel-safe desensitizing LED whitening gel that lifts deep intrinsic stains by multiple shades in one relaxed session.',
        duration: '45 mins',
        visitType: 'Instant Shade Lift',
        priceHint: 'From ₹6,500',
        iconName: 'sun',
      },
      {
        id: 'kids-dentistry',
        number: '06',
        title: 'Kids Dentistry',
        shortDesc:
          'Calm, friendly checkups, fluoride varnish, painless pit-and-fissure sealants, and cavity care designed for young smiles.',
        duration: '30 mins',
        visitType: 'Child-Friendly Care',
        priceHint: 'From ₹800',
        iconName: 'heartHandshake',
      },
    ],
  },
  whyChooseUs: {
    kicker: 'Why Choose BrightSmile',
    heading: 'Thoughtful Dentistry Without the Rush',
    subheading:
      'We designed every part of your clinic visit—from honest treatment plans to hospital-grade sterilization—to replace dental anxiety with clarity.',
    points: [
      {
        id: 'digital-care',
        title: 'Digital Diagnostics & Pain-Free Techniques',
        description:
          'Low-radiation RVG sensors, intraoral cameras, and topical numbing gel before every injection make procedures calm and predictable.',
        iconName: 'scanLine',
      },
      {
        id: 'sterilization',
        title: '7-Step Class-B Autoclave Sterilization',
        description:
          'Every instrument is ultrasonically cleaned, sealed in individual sterile indicator pouches, and opened fresh right in front of you.',
        iconName: 'shieldCheck',
      },
      {
        id: 'transparent-pricing',
        title: 'Upfront Written Estimates in INR',
        description:
          'You receive clear treatment options with exact itemized costs and zero hidden lab surprises before any procedure begins.',
        iconName: 'indianRupee',
      },
      {
        id: 'mds-specialists',
        title: 'MDS Specialists Under One Roof',
        description:
          'Root canals, braces, implants, and pediatric care are handled directly by post-graduate specialists collaborating in one clinic.',
        iconName: 'stethoscope',
      },
    ],
  },
  doctors: {
    kicker: 'Meet Our Specialists',
    heading: 'Experienced Hands, Gentle Approach',
    subheading:
      'Our three lead doctors combine post-graduate training with patient-first communication in English, Hindi, Kannada, and Malayalam.',
    bookWithDoctorLabel: 'Consult with Doctor',
    profiles: [
      {
        id: 'dr-ananya',
        name: 'Dr. Ananya Sharma',
        qualifications: 'MDS, Prosthodontics & Implantology',
        role: 'Clinical Director & Implant Specialist',
        experience: '14 Years Experience',
        registration: 'DCI Reg. A-18492',
        bio: 'Specializes in full-mouth rehabilitation, single-tooth dental implants, and natural-looking ceramic veneers with digital smile design.',
        specialties: ['Dental Implants', 'Porcelain Veneers', 'Crowns & Bridges'],
        image: '/src/assets/images/doctor_ananya_1797835207333.jpg',
        imageAlt: 'Portrait of Dr. Ananya Sharma, Clinical Director at BrightSmile Dental Care',
      },
      {
        id: 'dr-rohan',
        name: 'Dr. Rohan Deshmukh',
        qualifications: 'MDS, Conservative Dentistry & Endodontics',
        role: 'Senior Micro-Endodontist',
        experience: '11 Years Experience',
        registration: 'DCI Reg. A-22104',
        bio: 'Focuses on painless single-sitting root canal treatments, re-root canal rescues, and minimally invasive tooth-colored restorations.',
        specialties: ['Root Canal', 'Tooth-Coloured Fillings', 'Teeth Whitening'],
        image: '/src/assets/images/doctor_rohan_1797835206741.jpg',
        imageAlt: 'Portrait of Dr. Rohan Deshmukh, Senior Micro-Endodontist at BrightSmile Dental Care',
      },
      {
        id: 'dr-meera',
        name: 'Dr. Meera Nair',
        qualifications: 'MDS, Orthodontics & Preventive Pediatric Care',
        role: 'Lead Orthodontist & Kids Specialist',
        experience: '9 Years Experience',
        registration: 'DCI Reg. A-25618',
        bio: 'Known for putting nervous children at ease and crafting discreet clear aligner and ceramic brace plans for teens and adults.',
        specialties: ['Braces & Aligners', 'Kids Dentistry', 'Preventive Cleaning'],
        image: '/src/assets/images/doctor_meera_1797835214610.jpg',
        imageAlt: 'Portrait of Dr. Meera Nair, Lead Orthodontist at BrightSmile Dental Care',
      },
    ],
  },
  gallery: {
    kicker: 'Clinical Results',
    heading: 'Before & After Smile Transformations',
    subheading:
      'Slide across the clinical photographs below to compare pre-treatment condition with completed dental outcomes (illustrative demo cases).',
    dragHint: 'Drag slider or use arrow keys to compare',
    ctaLabel: 'Book a Smile Assessment',
    cases: [
      {
        id: 'alignment-veneers',
        tabLabel: 'Aligners & Whitening',
        title: 'Upper Arch Alignment & Shade Brightening',
        patientContext: 'Mild incisor crowding and coffee staining addressed without invasive drilling.',
        treatmentUsed: 'Clear Aligners + LED Whitening',
        duration: '7 Months · 6 Follow-ups',
        beforeLabel: 'Before Treatment',
        afterLabel: 'After Completion',
        beforeImage: '/src/assets/images/smile_before_1797835205799.jpg',
        afterImage: '/src/assets/images/smile_after_1797835208578.jpg',
        beforeAlt: 'Close-up of teeth before alignment and whitening treatment',
        afterAlt: 'Close-up of aligned, brightened teeth after treatment',
      },
      {
        id: 'laser-whitening',
        tabLabel: 'Enamel Whitening',
        title: 'In-Clinic Desensitizing LED Whitening',
        patientContext: 'Tea and espresso discoloration lifted cleanly in a single 45-minute appointment.',
        treatmentUsed: 'Teeth Cleaning + Philips Zoom LED',
        duration: '1 Visit · 45 Minutes',
        beforeLabel: 'Before Whitening',
        afterLabel: 'After 1 Session',
        beforeImage: '/src/assets/images/smile_after_1797835208578.jpg',
        afterImage: '/src/assets/images/smile_after_1797835208578.jpg',
        beforeFilterClass: 'sepia-[0.45] saturate-[1.35] brightness-[0.91] contrast-[0.97]',
        afterFilterClass: 'brightness-[1.03] contrast-[1.02]',
        beforeAlt: 'Teeth showing warm surface staining prior to clinical whitening',
        afterAlt: 'Brightened natural enamel shade immediately following LED whitening',
      },
      {
        id: 'smile-symmetry',
        tabLabel: 'Composite Bonding',
        title: 'Edge Smoothing & Symmetry Refinement',
        patientContext: 'Uneven incisal edges and spacing balanced using layered nano-hybrid composite.',
        treatmentUsed: 'Scaling + Aesthetic Bonding',
        duration: '2 Visits · Zero Drilling',
        beforeLabel: 'Initial Presentation',
        afterLabel: 'Final Polish',
        beforeImage: '/src/assets/images/smile_before_1797835205799.jpg',
        afterImage: '/src/assets/images/smile_after_1797835208578.jpg',
        beforeFilterClass: 'contrast-[0.98]',
        afterFilterClass: 'brightness-[1.02]',
        beforeAlt: 'Initial tooth alignment and edge profile before composite bonding',
        afterAlt: 'Balanced, symmetrical smile profile after edge bonding and polish',
      },
    ],
  },
  testimonials: {
    kicker: 'Sample Patient Reviews (Demo)',
    heading: 'What Patients Value Most About Their Visit',
    subheading:
      'These sample patient stories illustrate the calm communication, clean environment, and predictable outcomes our clinic strives for.',
    sampleNotice:
      'Note: The reviews displayed below are sample placeholder testimonials created for demonstration purposes.',
    items: [
      {
        id: 'rev-1',
        patientName: 'Karthik Subramanian',
        area: 'HAL 2nd Stage, Bengaluru',
        treatment: 'Root Canal & Crown',
        beforeContext: 'Came in with severe molar pain after avoiding dentists for 5 years.',
        quote:
          'Dr. Rohan explained the X-ray step by step and made sure I felt zero discomfort during the root canal. My zirconia crown fits so naturally I forget which tooth was treated.',
        visitMonth: 'Sample Review · Treated Oct 2026',
      },
      {
        id: 'rev-2',
        patientName: 'Priya Venkatesh',
        area: 'Domlur, Bengaluru',
        treatment: 'Teeth Cleaning & Whitening',
        beforeContext: 'Wanted gentle stain removal before a family wedding without sensitivity.',
        quote:
          'The scaling and polishing were remarkably gentle, and the written fee breakdown beforehand meant no surprises at reception. Everything felt spotless and unhurried.',
        visitMonth: 'Sample Review · Treated Nov 2026',
      },
      {
        id: 'rev-3',
        patientName: 'Siddharth & Aanya Rao',
        area: 'Koramangala, Bengaluru',
        treatment: 'Kids Dentistry & Braces',
        beforeContext: '7-year-old daughter was anxious about her very first cavity checkup.',
        quote:
          'Dr. Meera let our daughter inspect the tiny mirror first and turned the visit into a fun conversation. Now she actually looks forward to her six-month checkups.',
        visitMonth: 'Sample Review · Treated Dec 2026',
      },
    ],
  },
  faq: {
    kicker: 'Common Questions',
    heading: 'Everything You Want to Know Before Visiting',
    subheading:
      'Clear answers about pain management, appointment times, sterilization, and treatment costs.',
    stillHaveQuestions: 'Have a specific symptom or treatment question?',
    whatsappPrompt: 'Message our front desk on WhatsApp',
    items: [
      {
        id: 'faq-1',
        question: 'Is a root canal treatment painful at BrightSmile?',
        answer:
          'No. We apply a flavoured topical numbing gel before administering local anaesthesia, and use quiet rotary instruments with digital apex locators. Most patients report that the procedure feels no different from getting a routine filling.',
      },
      {
        id: 'faq-2',
        question: 'How long does routine teeth cleaning take, and does it weaken enamel?',
        answer:
          'Ultrasonic scaling and polishing typically take 30 to 40 minutes in a single visit. Ultrasonic tips vibrate away hardened tartar using water mist and do not scrape or thin healthy tooth enamel.',
      },
      {
        id: 'faq-3',
        question: 'Should I choose traditional braces or clear aligners?',
        answer:
          'Both move teeth predictably. Clear aligners are removable and nearly invisible for working adults, while self-ligating ceramic or metal braces can be ideal for complex bite corrections. Dr. Meera will scan your teeth and compare timelines and costs for both.',
      },
      {
        id: 'faq-4',
        question: 'How do you sterilize dental instruments between patients?',
        answer:
          'We follow a strict 7-step sterilization protocol using ultrasonic enzymatic cleaning, sealed sterilization pouches with chemical indicators, and a Class-B vacuum autoclave. Pouches are unsealed right before your procedure.',
      },
      {
        id: 'faq-5',
        question: 'What is included in a first consultation appointment?',
        answer:
          'Your first visit includes a thorough oral examination with an MDS dentist, digital X-rays if needed, an intraoral screen walkthrough of any findings, and a clear written treatment plan with options and pricing.',
      },
      {
        id: 'faq-6',
        question: 'At what age should children have their first dental checkup?',
        answer:
          'The Indian Society of Pedodontics recommends a gentle first checkup around age 1 or within 6 months of the first baby tooth appearing, followed by six-monthly preventive visits to keep cavities away.',
      },
    ],
  },
  appointment: {
    kicker: 'Schedule Your Visit',
    heading: 'Book Your Dental Appointment',
    subheading:
      'Pick your preferred treatment, date, and time slot. Our front-desk team confirms bookings promptly via phone or WhatsApp.',
    demoNote:
      'Interactive Demo: Submitting this form validates all fields locally and displays a confirmation summary without sending data to a server.',
    submitLabel: 'Confirm Appointment Request',
    resetLabel: 'Book Another Appointment',
    successTitle: 'Appointment Request Received (Demo)',
    successSubtitle:
      'Thank you! Here is your summary. In a live clinic deployment, our reception desk would confirm this slot on WhatsApp within 15 minutes.',
    fields: {
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Aarav Kulkarni',
      phoneLabel: 'Mobile Number (India)',
      phonePlaceholder: 'e.g. 98450 12345',
      serviceLabel: 'Select Service',
      dateLabel: 'Preferred Date',
      timeLabel: 'Preferred Time Slot',
      messageLabel: 'Notes or Concerns (Optional)',
      messagePlaceholder:
        'Mention tooth sensitivity, preferred doctor, or if this is for a child...',
    },
    timeSlots: [
      '09:30 AM',
      '11:00 AM',
      '12:30 PM',
      '04:00 PM',
      '05:30 PM',
      '07:00 PM',
    ],
    serviceOptions: [
      'Teeth Cleaning',
      'Root Canal',
      'Braces',
      'Dental Implants',
      'Teeth Whitening',
      'Kids Dentistry',
      'General Checkup & Consultation',
    ],
    highlights: [
      {
        title: 'Zero Waiting Policy',
        detail: 'Reserved 30-minute consultation windows keep lobby wait times minimal.',
      },
      {
        title: 'Same-Day Toothache Relief',
        detail: 'We hold daily emergency slots for sudden pain, swelling, or chipped teeth.',
      },
      {
        title: 'Easy Rescheduling',
        detail: 'Need to move your time? Call or WhatsApp us at least 3 hours prior.',
      },
    ],
  },
  footer: {
    description:
      'Modern, ethical family and cosmetic dentistry in Indiranagar, Bengaluru. Built around painless care, hospital-grade hygiene, and clear pricing.',
    quickLinksHeading: 'Quick Links',
    contactHeading: 'Clinic Contact',
    timingsHeading: 'Clinic Timings',
    locationHeading: 'Find Us (Demo Map)',
    addressLines: [
      '2nd Floor, #42, 100 Feet Road',
      'HAL 2nd Stage, Indiranagar',
      'Bengaluru, Karnataka 560038',
    ],
    landmark: 'Opposite 12th Main Junction · 400m from Indiranagar Metro',
    phoneDisplay: '+91 98450 12345',
    phoneHref: 'tel:+919845012345',
    email: 'care@brightsmiledental.example.in',
    timings: [
      { days: 'Monday – Saturday', hours: '9:30 AM – 8:00 PM' },
      { days: 'Sunday', hours: '10:00 AM – 2:00 PM (By Appt)' },
    ],
    mapTitle: 'Indiranagar 100 Feet Road',
    mapSubtitle: 'Placeholder clinic map · Parking available behind building',
    copyAddressLabel: 'Copy Address',
    copiedAddressLabel: 'Address Copied',
    directionsLabel: 'Book Visit',
    copyright: '© 2026 BrightSmile Dental Care. Demo website for presentation purposes.',
    demoDisclaimer: 'All clinic details, reviews, and booking confirmations are placeholder demo data.',
  },
};
