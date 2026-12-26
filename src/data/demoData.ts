export interface DentalService {
  id: string;
  slug: string;
  category: string;
  title: string;
  shortTitle: string;
  summary: string;
  durationOrBadge: string;
  icon: string;
  ctaLabel: string;
  href: string;
  priceRange?: string;
}

export interface DoctorCredential {
  icon: string;
  title: string;
  institution: string;
}

export interface DoctorSpecialtyTag {
  icon: string;
  label: string;
}

export interface DoctorServiceSummary {
  title: string;
  meta: string;
  href: string;
}

export interface DoctorScheduleRow {
  day: string;
  hours: string;
  unavailable?: boolean;
}

export interface DoctorProfile {
  id: string;
  slug: string;
  name: string;
  shortBookingName?: string;
  credentials: string;
  role: string;
  bio: string;
  longBio?: string[];
  experienceYears: number;
  specialties: string[];
  specialtyTags?: DoctorSpecialtyTag[];
  education: string;
  educationCredentials?: DoctorCredential[];
  languages: string[];
  availabilitySummary?: string;
  weeklySchedule?: DoctorScheduleRow[];
  servicesOffered?: DoctorServiceSummary[];
  visitTypes?: string[];
  upcomingSlots?: string[];
  rating?: string;
  reviewCount?: number;
  imageUrl?: string;
  acceptingNewPatients: boolean;
  nextAvailableSlot: string;
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  visitType: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ClinicHoursRow {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export const CLINIC_INFO = {
  brandName: "BrightNest",
  brandSubname: "Dental Studio",
  fullName: "BrightNest Dental Studio",
  studioLocationName: "Willowbrook Studio",
  tagline: "Brighter, healthier smiles for every stage of life",
  description:
    "Modern family and cosmetic dentistry rooted in gentle care, transparent pricing, and a calm studio atmosphere.",
  phoneDisplay: "(555) 234-8910",
  phoneHref: "tel:5552348910",
  email: "care@brightnestdental.com",
  addressLine1: "420 Willowbrook Ave, Suite 200",
  addressLine2: "Willowbrook, CA 94025",
  parkingNote: "Free patient parking behind the studio",
  ratingScore: "4.9 / 5.0",
  reviewCountLabel: "840+ verified patient reviews",
  yearsInCommunity: "15+ Years in Willowbrook",
  familiesServed: "Trusted by 4,200+ local families",
  acceptedInsuranceProviders: [
    "Delta Dental",
    "Cigna Dental",
    "MetLife",
    "Aetna",
    "BlueCross",
    "Guardian",
  ],
  hours: [
    { days: "Monday - Wednesday", hours: "8:00 AM - 6:00 PM" },
    { days: "Thursday", hours: "8:00 AM - 7:00 PM" },
    { days: "Friday", hours: "8:00 AM - 5:00 PM" },
    { days: "Saturday", hours: "9:00 AM - 2:00 PM" },
    { days: "Sunday", hours: "Closed", isClosed: true },
  ] as ClinicHoursRow[],
};

export const DEMO_SERVICES: DentalService[] = [
  {
    id: "general-cleanings",
    slug: "general",
    category: "Preventive",
    title: "Cleanings & Digital Exams",
    shortTitle: "General",
    summary:
      "Gentle ultrasonic cleanings, low-dose X-rays, and thorough gum health checks.",
    durationOrBadge: "45 min",
    icon: "clean_hands",
    ctaLabel: "Book Cleaning",
    href: "/services#general",
    priceRange: "$125 – $195",
  },
  {
    id: "cosmetic-whitening",
    slug: "cosmetic",
    category: "Cosmetic",
    title: "Enamel-Safe Whitening",
    shortTitle: "Cosmetic",
    summary:
      "Lift up to 6 shades in a single visit with desensitizing mineral protection.",
    durationOrBadge: "60 min",
    icon: "auto_awesome",
    ctaLabel: "Book Whitening",
    href: "/services#cosmetic",
    priceRange: "$340 – $480",
  },
  {
    id: "invisalign-aligners",
    slug: "orthodontics",
    category: "Orthodontics",
    title: "Invisalign & Clear Aligners",
    shortTitle: "Orthodontics",
    summary:
      "Discreet, removable trays planned with 3D digital simulations and flexible payment plans.",
    durationOrBadge: "3D Scan",
    icon: "sentiment_satisfied",
    ctaLabel: "Learn More",
    href: "/services/invisalign",
    priceRange: "$3,200 – $5,400",
  },
  {
    id: "implants-crowns",
    slug: "implants",
    category: "Restorative",
    title: "Implants & Ceramic Crowns",
    shortTitle: "Implants",
    summary:
      "Natural-looking tooth replacements and durable zirconia crowns crafted to match your bite.",
    durationOrBadge: "Custom Lab",
    icon: "biotech",
    ctaLabel: "Book Consult",
    href: "/services#implants",
    priceRange: "$1,350 – $3,800",
  },
  {
    id: "pediatric-family",
    slug: "children",
    category: "Family",
    title: "Pediatric & Family Care",
    shortTitle: "Children",
    summary:
      "Kid-friendly visits, protective sealants, and calm first-time checkups for all ages.",
    durationOrBadge: "All Ages",
    icon: "family_restroom",
    ctaLabel: "Book Family Visit",
    href: "/services#children",
    priceRange: "$95 – $160",
  },
  {
    id: "emergency-care",
    slug: "emergency",
    category: "Urgent Care",
    title: "Emergency Dental Relief",
    shortTitle: "Emergency",
    summary:
      "Same-day relief for toothaches, chipped teeth, lost crowns, or sudden swelling.",
    durationOrBadge: "Same Day",
    icon: "emergency",
    ctaLabel: "Get Urgent Help",
    href: "/services/emergency-care",
    priceRange: "$110 – $250",
  },
];

export const DEMO_DOCTORS: DoctorProfile[] = [
  {
    id: "elena-vance",
    slug: "elena-vance",
    name: "Dr. Elena Vance, DDS",
    shortBookingName: "Dr. Vance",
    credentials: "DDS, UCSF School of Dentistry",
    role: "Lead Cosmetic & Family Dentist",
    bio: "14 years of experience in conservative porcelain veneers, enamel bonding, and anxiety-free family care.",
    longBio: [
      "Dr. Elena Vance founded BrightNest Dental with a simple belief: preventive and cosmetic dentistry should feel unhurried, transparent, and genuinely calming. Over the past 14 years, she has helped thousands of patients overcome dental anxiety through gentle communication and minimally invasive techniques.",
      "Her clinical focus blends restorative precision with natural aesthetics—preserving healthy tooth structure while crafting porcelain veneers, enamel bonding, and family care plans tailored to each patient's facial harmony.",
    ],
    experienceYears: 14,
    specialties: [
      "Porcelain Veneers",
      "Composite Edge Bonding",
      "Enamel-Safe Whitening",
      "Anxiety-Free Family Care",
    ],
    specialtyTags: [
      { icon: "auto_awesome", label: "Porcelain Veneers" },
      { icon: "brush", label: "Composite Edge Bonding" },
      { icon: "wb_sunny", label: "Enamel-Safe Whitening" },
      { icon: "diversity_1", label: "Anxiety-Free Family Care" },
    ],
    education: "UCSF School of Dentistry",
    educationCredentials: [
      {
        icon: "school",
        title: "Doctor of Dental Surgery",
        institution: "UCSF School of Dentistry",
      },
      {
        icon: "local_hospital",
        title: "General Practice Residency",
        institution: "Cedars-Sinai Medical Center",
      },
      {
        icon: "verified",
        title: "Accredited Member",
        institution: "American Academy of Cosmetic Dentistry",
      },
    ],
    languages: ["English", "Spanish"],
    availabilitySummary: "Mon, Tue, Thu, Fri",
    weeklySchedule: [
      { day: "Monday", hours: "8:00 AM – 6:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Wednesday", hours: "Unavailable", unavailable: true },
      { day: "Thursday", hours: "9:00 AM – 6:00 PM" },
      { day: "Friday", hours: "8:00 AM – 4:00 PM" },
      { day: "Saturday & Sunday", hours: "Closed", unavailable: true },
    ],
    servicesOffered: [
      {
        title: "Preventive Cleaning & Exam",
        meta: "45 min • From $145",
        href: "/services#general",
      },
      {
        title: "Porcelain Veneers",
        meta: "2 visits • Custom quote",
        href: "/services#cosmetic",
      },
      {
        title: "LED Studio Whitening",
        meta: "60 min • From $320",
        href: "/services#cosmetic",
      },
      {
        title: "Cosmetic Smile Consultation",
        meta: "30 min • Complimentary",
        href: "/services#cosmetic",
      },
    ],
    visitTypes: [
      "New Patient Exam & Cleaning (45 min)",
      "Cosmetic Smile Consultation (30 min)",
      "LED Studio Whitening (60 min)",
      "Porcelain Veneers Assessment (45 min)",
    ],
    upcomingSlots: [
      "Tomorrow 10:30 AM",
      "Tomorrow 2:15 PM",
      "Thu 9:00 AM",
      "Fri 11:30 AM",
    ],
    rating: "4.9",
    reviewCount: 214,
    imageUrl: "/images/team/elena-vance.jpg",
    acceptingNewPatients: true,
    nextAvailableSlot: "Tomorrow, 10:30 AM",
  },
  {
    id: "marcus-chen",
    slug: "marcus-chen",
    name: "Dr. Marcus Chen, DMD",
    shortBookingName: "Dr. Chen",
    credentials: "DMD, Harvard School of Dental Medicine",
    role: "Orthodontics & Implant Specialist",
    bio: "Platinum Invisalign provider focused on 3D-guided dental implants and discreet clear aligner therapy.",
    longBio: [
      "Dr. Marcus Chen combines digital 3D imaging with conservative prosthodontics to deliver predictable, natural-looking tooth replacements and clear aligner outcomes.",
      "As a Platinum Invisalign provider and implant specialist, he walks every patient through their 3D scan step-by-step so treatment timelines and pricing are clear from day one.",
    ],
    experienceYears: 11,
    specialties: [
      "3D-Guided Dental Implants",
      "Invisalign Clear Aligners",
      "Zirconia Ceramic Crowns",
      "Full-Mouth Rehabilitation",
    ],
    specialtyTags: [
      { icon: "biotech", label: "3D-Guided Dental Implants" },
      { icon: "sentiment_satisfied", label: "Invisalign Clear Aligners" },
      { icon: "verified", label: "Zirconia Ceramic Crowns" },
      { icon: "medical_services", label: "Full-Mouth Rehabilitation" },
    ],
    education: "Harvard School of Dental Medicine",
    educationCredentials: [
      {
        icon: "school",
        title: "Doctor of Dental Medicine",
        institution: "Harvard School of Dental Medicine",
      },
      {
        icon: "local_hospital",
        title: "Implantology Fellowship",
        institution: "UCSF Medical Center",
      },
      {
        icon: "verified",
        title: "Platinum Provider",
        institution: "Invisalign Clear Aligner Academy",
      },
    ],
    languages: ["English", "Mandarin"],
    availabilitySummary: "Tue, Wed, Thu, Sat",
    weeklySchedule: [
      { day: "Monday", hours: "Unavailable", unavailable: true },
      { day: "Tuesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Thursday", hours: "9:00 AM – 7:00 PM" },
      { day: "Friday", hours: "Unavailable", unavailable: true },
      { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
    ],
    servicesOffered: [
      {
        title: "Invisalign 3D Smile Scan",
        meta: "30 min • Complimentary",
        href: "/services/invisalign",
      },
      {
        title: "3D-Guided Dental Implant",
        meta: "60 min consult • Custom plan",
        href: "/services#implants",
      },
      {
        title: "Zirconia Ceramic Crown",
        meta: "2 visits • From $1,350",
        href: "/services#implants",
      },
      {
        title: "Retainer & Bite Check",
        meta: "30 min • From $120",
        href: "/services/invisalign",
      },
    ],
    visitTypes: [
      "Invisalign 3D Smile Consultation (30 min)",
      "Dental Implant Assessment (45 min)",
      "Ceramic Crown Evaluation (45 min)",
      "New Patient Comprehensive Exam (60 min)",
    ],
    upcomingSlots: [
      "Tomorrow 10:00 AM",
      "Wed 1:30 PM",
      "Thu 3:00 PM",
      "Sat 9:30 AM",
    ],
    rating: "4.9",
    reviewCount: 186,
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrBUyKWWDpy4rKinKDV0w1v-PyE5FNgJna_1uS1G-B2uvZguO6yY4KgBkFp1xKmQ3mBW5pRJ4OawO4zeYGLsHg1T9LTKWa4_QFW7GuLa1cuBel-qC1ACgpW3swvwfoFpAIR1Wtr2FyKMcJZVLv7R-21izaS0jU6-w-OoJFC47PEivgv8gpm5HlAma56FL7FSGe_dHUDDrlRPpQAtufcb5LmMCEB8MaDOMrdsH2u0NR5hcFR8lTClkypeB-rVs3k",
    acceptingNewPatients: true,
    nextAvailableSlot: "Tomorrow, 10:00 AM",
  },
  {
    id: "priya-nair",
    slug: "priya-nair",
    name: "Dr. Priya Nair, DDS",
    shortBookingName: "Dr. Nair",
    credentials: "DDS, Columbia University",
    role: "Pediatric & Preventive Dentist",
    bio: "Creates warm, playful first visits that help children and teens feel relaxed and confident in the chair.",
    longBio: [
      "Dr. Priya Nair specializes in gentle pediatric and preventive dentistry, turning first dental visits into calm, confidence-building experiences for kids, teens, and parents.",
      "Using tell-show-do communication, distraction-friendly rooms, and protective sealants, she helps families establish lifelong healthy habits without fear.",
    ],
    experienceYears: 9,
    specialties: [
      "Pediatric Checkups",
      "Preventive Sealants",
      "Teen Orthodontics",
      "Gentle First Visits",
    ],
    specialtyTags: [
      { icon: "family_restroom", label: "Pediatric Checkups" },
      { icon: "shield", label: "Preventive Sealants" },
      { icon: "sentiment_satisfied", label: "Teen Orthodontics" },
      { icon: "favorite", label: "Gentle First Visits" },
    ],
    education: "Columbia University College of Dental Medicine",
    educationCredentials: [
      {
        icon: "school",
        title: "Doctor of Dental Surgery",
        institution: "Columbia University",
      },
      {
        icon: "local_hospital",
        title: "Pediatric Dental Residency",
        institution: "Children's Hospital Los Angeles",
      },
      {
        icon: "verified",
        title: "Board Certified",
        institution: "American Board of Pediatric Dentistry",
      },
    ],
    languages: ["English", "Hindi"],
    availabilitySummary: "Mon, Wed, Fri, Sat",
    weeklySchedule: [
      { day: "Monday", hours: "8:00 AM – 5:30 PM" },
      { day: "Tuesday", hours: "Unavailable", unavailable: true },
      { day: "Wednesday", hours: "8:00 AM – 5:30 PM" },
      { day: "Thursday", hours: "Unavailable", unavailable: true },
      { day: "Friday", hours: "8:00 AM – 5:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
    ],
    servicesOffered: [
      {
        title: "Child First-Visit Exam",
        meta: "45 min • From $95",
        href: "/services#children",
      },
      {
        title: "Protective Molar Sealants",
        meta: "30 min • From $65 / tooth",
        href: "/services#children",
      },
      {
        title: "Family Preventive Cleaning",
        meta: "45 min • From $125",
        href: "/services#general",
      },
      {
        title: "Teen Smile & Growth Check",
        meta: "30 min • Complimentary",
        href: "/services/invisalign",
      },
    ],
    visitTypes: [
      "Child New Patient Checkup (45 min)",
      "Back-to-Back Family Cleaning (60 min)",
      "Preventive Sealants Visit (30 min)",
      "Teen Aligner Screening (30 min)",
    ],
    upcomingSlots: [
      "Today 4:15 PM",
      "Wed 10:00 AM",
      "Fri 2:00 PM",
      "Sat 10:30 AM",
    ],
    rating: "5.0",
    reviewCount: 168,
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrBHBvztUbvNfAP4-MiRkx21WorNMNkqzJFhIBxQg5xXpiJ8XNdFNCZSxbd7gVYCJF-9K2XIw-HQNNB3o4oTSktm8lFH1avlCDkKufvJ_mvYMGDhN55_5kg-vXIYg6pIvOkthkTJhY6O85zSqMl3XEO8Kwe9NF0VkOibsBHiFrf8TcatxpZ2s73xPgdeiHfR2sjnKP9L1fHpc203xHBoLYJDvWgDO5kMWb4GfyKE4TygT6806Tk7zpZUWLCSAw",
    acceptingNewPatients: true,
    nextAvailableSlot: "Today, 4:15 PM",
  },
  {
    id: "david-kim",
    slug: "david-kim",
    name: "Dr. David Kim, DDS",
    shortBookingName: "Dr. Kim",
    credentials: "DDS, UCLA School of Dentistry",
    role: "Restorative & Urgent Care Dentist",
    bio: "Specializes in same-day ceramic crowns, gentle root canal therapy, and fast emergency toothache relief.",
    longBio: [
      "Dr. David Kim focuses on calm, pain-free restorative and urgent dental care. When a toothache, cracked filling, or chipped tooth happens unexpectedly, his priority is fast relief and long-lasting protection.",
      "Using digital 3D scanning and microscopic endodontic precision, he crafts same-day ceramic restorations that blend naturally with your existing smile.",
    ],
    experienceYears: 8,
    specialties: [
      "Same-Day Ceramic Crowns",
      "Gentle Root Canal Therapy",
      "Emergency Toothache Relief",
      "Cracked Tooth Repair",
    ],
    specialtyTags: [
      { icon: "emergency", label: "Emergency Toothache Relief" },
      { icon: "biotech", label: "Same-Day Ceramic Crowns" },
      { icon: "healing", label: "Gentle Root Canal Therapy" },
      { icon: "verified", label: "Cracked Tooth Repair" },
    ],
    education: "UCLA School of Dentistry",
    educationCredentials: [
      {
        icon: "school",
        title: "Doctor of Dental Surgery",
        institution: "UCLA School of Dentistry",
      },
      {
        icon: "local_hospital",
        title: "Endodontic & Urgent Care",
        institution: "VA Greater Los Angeles",
      },
      {
        icon: "verified",
        title: "Active Member",
        institution: "American Association of Endodontists",
      },
    ],
    languages: ["English", "Korean"],
    availabilitySummary: "Mon, Tue, Wed, Fri",
    weeklySchedule: [
      { day: "Monday", hours: "8:00 AM – 6:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Thursday", hours: "Unavailable", unavailable: true },
      { day: "Friday", hours: "8:00 AM – 5:00 PM" },
      { day: "Saturday & Sunday", hours: "Closed", unavailable: true },
    ],
    servicesOffered: [
      {
        title: "Same-Day Emergency Relief",
        meta: "45 min • From $110",
        href: "/services/emergency-care",
      },
      {
        title: "Same-Day Ceramic Crown",
        meta: "90 min • From $1,350",
        href: "/services#implants",
      },
      {
        title: "Gentle Root Canal Therapy",
        meta: "60 min • Custom quote",
        href: "/services/emergency-care",
      },
      {
        title: "Composite Tooth Bonding",
        meta: "45 min • From $290",
        href: "/services#cosmetic",
      },
    ],
    visitTypes: [
      "Same-Day Emergency Exam (45 min)",
      "Toothache or Swelling Relief (45 min)",
      "Ceramic Crown Consultation (45 min)",
      "Root Canal Evaluation (45 min)",
    ],
    upcomingSlots: [
      "Today 3:00 PM",
      "Tomorrow 9:30 AM",
      "Wed 11:00 AM",
      "Fri 1:45 PM",
    ],
    rating: "4.9",
    reviewCount: 152,
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrAdtTRtPYXHdx5tMmokfh9dw9LQ_449irYxTcOmS_IO2JFasJBbyeko7SSzzXMaoyKctCitM31mf9DawAfpdSTwZFI-QNiP_zchMLl8v9Qf0MJhUtcfNM4bdogvm_eMN4ZkNeO6F4VC1k8jyjssFOzCi_dfu72mf2CBKEjIyDg2pgjXDIusdlu3T4YqGeWPwYHEcLIdTvPc2d1hLewg0T0cQxQiAfkq9sB4U-0_5QV1Cn3wIGUJ1Gty8mI",
    acceptingNewPatients: true,
    nextAvailableSlot: "Thu, 9:30 AM",
  },
  {
    id: "sophia-reyes",
    slug: "sophia-reyes",
    name: "Sophia Reyes, RDH",
    shortBookingName: "Sophia Reyes",
    credentials: "RDH, Foothill College Dental Hygiene",
    role: "Senior Dental Hygienist",
    bio: "Known for warm-water ultrasonic cleanings and personalized gum-health coaching for sensitive teeth.",
    longBio: [
      "Sophia Reyes has spent 10 years helping patients with sensitive teeth and gums look forward to preventive cleanings. She uses warm-water ultrasonic technology and gentle topical numbing whenever needed.",
      "Her tailored home-care coaching empowers patients to keep gums healthy between visits with simple, sustainable daily routines.",
    ],
    experienceYears: 10,
    specialties: [
      "Warm-Water Ultrasonic Cleanings",
      "Sensitive Gum Care",
      "Periodontal Maintenance",
      "Oral Health Coaching",
    ],
    specialtyTags: [
      { icon: "clean_hands", label: "Warm-Water Cleanings" },
      { icon: "spa", label: "Sensitive Gum Care" },
      { icon: "health_and_safety", label: "Periodontal Maintenance" },
      { icon: "diversity_1", label: "Oral Health Coaching" },
    ],
    education: "Foothill College Dental Hygiene Program",
    educationCredentials: [
      {
        icon: "school",
        title: "Registered Dental Hygienist",
        institution: "Foothill College",
      },
      {
        icon: "local_hospital",
        title: "Periodontal Laser Certified",
        institution: "California Dental Hygienists' Assoc.",
      },
      {
        icon: "verified",
        title: "10+ Years Clinical Care",
        institution: "Willowbrook Dental Community",
      },
    ],
    languages: ["English", "Spanish"],
    availabilitySummary: "Mon, Thu, Fri, Sat",
    weeklySchedule: [
      { day: "Monday", hours: "8:00 AM – 6:00 PM" },
      { day: "Tuesday", hours: "Unavailable", unavailable: true },
      { day: "Wednesday", hours: "Unavailable", unavailable: true },
      { day: "Thursday", hours: "9:00 AM – 7:00 PM" },
      { day: "Friday", hours: "8:00 AM – 5:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
    ],
    servicesOffered: [
      {
        title: "Warm-Water Ultrasonic Cleaning",
        meta: "45 min • From $145",
        href: "/services#general",
      },
      {
        title: "Deep Gum Wellness Therapy",
        meta: "60 min • Custom quote",
        href: "/services#general",
      },
      {
        title: "Desensitizing Mineral Treatment",
        meta: "20 min • From $45",
        href: "/services#general",
      },
      {
        title: "New Patient Hygiene & Scan",
        meta: "60 min • From $165",
        href: "/services#general",
      },
    ],
    visitTypes: [
      "Routine Ultrasonic Cleaning (45 min)",
      "Sensitive Teeth Cleaning (60 min)",
      "Periodontal Maintenance (60 min)",
      "New Patient Hygiene Visit (60 min)",
    ],
    upcomingSlots: [
      "Thu 10:15 AM",
      "Thu 3:45 PM",
      "Fri 9:30 AM",
      "Sat 11:00 AM",
    ],
    rating: "5.0",
    reviewCount: 129,
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrCmqYF25xip_inTHYlkFXTI2F4iZdkzhH4eERUO40rXmlO5G4PZ2W2S4rG9CZdGurkHWODUilLq66gB3qWCy8pDEizzgVzs9mPMDQBNeB5KwjpPw3ZUv4wjSyaCKWvLPV1HjH4Ac7ewmvUnpZjCd-JSBxvfi_ANfGkTvu38mCHt7gVZuWtzeVASRbyQuJZuATN6JH6NGQw4iorjIk307ZPn_JVk1BxRMrJBQAEdtgKjQS6ktPuJgItwJrbdKOoYfxNh",
    acceptingNewPatients: true,
    nextAvailableSlot: "Thu, 10:15 AM",
  },
  {
    id: "noah-brooks",
    slug: "noah-brooks",
    name: "Noah Brooks, RDH",
    shortBookingName: "Noah Brooks",
    credentials: "RDH, University of the Pacific",
    role: "Preventive & Whitening Hygienist",
    bio: "Focuses on gentle periodontal maintenance, enamel-safe LED whitening, and digital cavity screening.",
    longBio: [
      "Noah Brooks pairs thorough preventive cleanings with enamel-safe LED whitening and low-dose digital diagnostics so patients leave feeling refreshed and informed.",
      "Known for his calm, detail-oriented approach, he takes time to walk through digital intraoral photos so you can see exactly what is happening with your teeth and gums.",
    ],
    experienceYears: 7,
    specialties: [
      "Periodontal Maintenance",
      "Enamel-Safe LED Whitening",
      "Digital Cavity Screening",
      "Stain & Polish Care",
    ],
    specialtyTags: [
      { icon: "wb_sunny", label: "Enamel-Safe LED Whitening" },
      { icon: "clean_hands", label: "Periodontal Maintenance" },
      { icon: "center_focus_strong", label: "Digital Cavity Screening" },
      { icon: "auto_awesome", label: "Gentle Stain Polish" },
    ],
    education: "University of the Pacific Arthur A. Dugoni School",
    educationCredentials: [
      {
        icon: "school",
        title: "B.S. in Dental Hygiene",
        institution: "University of the Pacific",
      },
      {
        icon: "local_hospital",
        title: "Whitening & Desensitizing",
        institution: "BrightNest Clinical Protocol",
      },
      {
        icon: "verified",
        title: "Licensed Hygienist",
        institution: "Dental Hygiene Board of California",
      },
    ],
    languages: ["English", "French"],
    availabilitySummary: "Tue, Wed, Thu, Sat",
    weeklySchedule: [
      { day: "Monday", hours: "Unavailable", unavailable: true },
      { day: "Tuesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 6:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 7:00 PM" },
      { day: "Friday", hours: "Unavailable", unavailable: true },
      { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
    ],
    servicesOffered: [
      {
        title: "LED Studio Whitening",
        meta: "60 min • From $320",
        href: "/services#cosmetic",
      },
      {
        title: "Preventive Cleaning & Scan",
        meta: "45 min • From $145",
        href: "/services#general",
      },
      {
        title: "Periodontal Maintenance",
        meta: "50 min • From $175",
        href: "/services#general",
      },
      {
        title: "Digital Cavity Screening",
        meta: "30 min • Included in exam",
        href: "/services#general",
      },
    ],
    visitTypes: [
      "Preventive Cleaning & Polish (45 min)",
      "Enamel-Safe LED Whitening (60 min)",
      "Cleaning + Whitening Combo (90 min)",
      "Periodontal Maintenance (50 min)",
    ],
    upcomingSlots: [
      "Tue 11:00 AM",
      "Wed 2:30 PM",
      "Thu 5:00 PM",
      "Sat 10:00 AM",
    ],
    rating: "4.9",
    reviewCount: 112,
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrDDnSP21cZpgL1QFOnUoB_Pi3VR-3sxfZLUQ6b7JiDntABFs-Fx2Y7_c1kKKy3MP7QQu-2TiRLItk1JpqKVlSf_jvviSfUjGlcDjlI1FSG3goasUxXDNWcxDd4pd_4vz1SyxAHcOijh8yShb_k66bJD3DFFU8FcXLdxWCRLapSw0zn64phH7_EUZKIYY3nZLn5NYVp2NFggHQ3mIfYlcVb3Quc0KHq4js3fLKYTeSAOAvo34QGpW49e8_hksioEUw",
    acceptingNewPatients: true,
    nextAvailableSlot: "Tue, 11:00 AM",
  },
];

export const DEMO_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: "rachel-m",
    patientName: "Rachel M.",
    visitType: "New Patient Exam & Whitening",
    rating: 5,
    quote:
      "I used to dread dental visits, but Dr. Vance explained every step calmly and my cleaning was completely painless. Knowing the exact cost upfront was huge.",
  },
  {
    id: "david-t",
    patientName: "David T.",
    visitType: "Pediatric & Family Care",
    rating: 5,
    quote:
      "My two kids actually ask when they get to go back to see Dr. Kim. Booking back-to-back family appointments online took less than two minutes.",
  },
  {
    id: "sofia-k",
    patientName: "Sofia K.",
    visitType: "Same-Day Emergency Repair",
    rating: 5,
    quote:
      "Chipped a front tooth on a Friday morning and they saw me at 2:00 PM the same day. The 3D scan and bonding matched my tooth seamlessly.",
  },
];

export const DEMO_FAQS: FaqItem[] = [
  {
    id: "insurance",
    category: "Insurance & Pricing",
    question: "Do you accept my dental insurance?",
    answer:
      "Yes—we accept most major PPO plans including Delta Dental, MetLife, Cigna, Aetna, and BlueCross. We verify your benefits ahead of your visit and file all claims on your behalf.",
  },
  {
    id: "first-visit",
    category: "New Patients",
    question: "What happens during a new patient appointment?",
    answer:
      "Your 60-minute first visit includes low-dose digital X-rays, a 3D wellness scan, a gentle ultrasonic cleaning, and an unhurried consultation with your dentist to review goals and transparent pricing.",
  },
  {
    id: "emergency-care",
    category: "Urgent Care",
    question: "Do you offer same-day emergency dental care?",
    answer:
      "Yes. We reserve daily urgent-care slots for toothaches, chipped or knocked-out teeth, lost fillings, and sudden swelling. Call (555) 234-8910 or book an emergency slot online.",
  },
  {
    id: "dental-anxiety",
    category: "Comfort",
    question: "What if I feel anxious about going to the dentist?",
    answer:
      "Our studio is designed for calm comfort—with noise-canceling headphones, warm blankets, topical numbing before any local anesthetic, and zero-judgment communication at your pace.",
  },
];
