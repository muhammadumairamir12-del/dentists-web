export interface BookingServiceOption {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceLabel: string;
  icon: string;
}

export interface BookingDoctorOption {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
}

export const BOOKING_SERVICES: BookingServiceOption[] = [
  {
    id: "new-patient-exam",
    title: "New Patient Exam & Cleaning",
    description: "Comprehensive exam, digital X-rays, and gentle polish.",
    duration: "60 min",
    priceLabel: "$185",
    icon: "dentistry",
  },
  {
    id: "general-cleanings",
    title: "Routine Hygiene & Polish",
    description: "6-month preventive cleaning and gum health check.",
    duration: "45 min",
    priceLabel: "$135",
    icon: "clean_hands",
  },
  {
    id: "invisalign-aligners",
    title: "Invisalign Consultation",
    description: "3D digital smile scan and custom aligner timeline.",
    duration: "30 min",
    priceLabel: "Complimentary",
    icon: "sentiment_satisfied",
  },
  {
    id: "cosmetic-whitening",
    title: "Teeth Whitening",
    description: "Sensitivity-free brightening in a single studio visit.",
    duration: "60 min",
    priceLabel: "$295",
    icon: "auto_awesome",
  },
  {
    id: "implants-crowns",
    title: "Porcelain Veneers & Crowns Consult",
    description: "Shade matching and custom smile design preview.",
    duration: "45 min",
    priceLabel: "$120",
    icon: "flare",
  },
  {
    id: "emergency-care",
    title: "Emergency / Toothache Visit",
    description: "Same-day pain relief, X-ray, and repair plan.",
    duration: "45 min",
    priceLabel: "$95",
    icon: "emergency",
  },
];

export const BOOKING_DOCTORS: BookingDoctorOption[] = [
  {
    id: "elena-vance",
    name: "Dr. Elena Vance, DDS",
    specialty: "Cosmetic & Preventive",
    imageUrl: "/images/team/elena-vance.jpg",
  },
  {
    id: "marcus-chen",
    name: "Dr. Marcus Chen, DMD",
    specialty: "Invisalign & Orthodontics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrBUyKWWDpy4rKinKDV0w1v-PyE5FNgJna_1uS1G-B2uvZguO6yY4KgBkFp1xKmQ3mBW5pRJ4OawO4zeYGLsHg1T9LTKWa4_QFW7GuLa1cuBel-qC1ACgpW3swvwfoFpAIR1Wtr2FyKMcJZVLv7R-21izaS0jU6-w-OoJFC47PEivgv8gpm5HlAma56FL7FSGe_dHUDDrlRPpQAtufcb5LmMCEB8MaDOMrdsH2u0NR5hcFR8lTClkypeB-rVs3k",
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair, DDS",
    specialty: "Family & Preventive",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrBHBvztUbvNfAP4-MiRkx21WorNMNkqzJFhIBxQg5xXpiJ8XNdFNCZSxbd7gVYCJF-9K2XIw-HQNNB3o4oTSktm8lFH1avlCDkKufvJ_mvYMGDhN55_5kg-vXIYg6pIvOkthkTJhY6O85zSqMl3XEO8Kwe9NF0VkOibsBHiFrf8TcatxpZ2s73xPgdeiHfR2sjnKP9L1fHpc203xHBoLYJDvWgDO5kMWb4GfyKE4TygT6806Tk7zpZUWLCSAw",
  },
  {
    id: "david-kim",
    name: "Dr. David Kim, DDS",
    specialty: "Restorative & Urgent Care",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/ALJJyrAdtTRtPYXHdx5tMmokfh9dw9LQ_449irYxTcOmS_IO2JFasJBbyeko7SSzzXMaoyKctCitM31mf9DawAfpdSTwZFI-QNiP_zchMLl8v9Qf0MJhUtcfNM4bdogvm_eMN4ZkNeO6F4VC1k8jyjssFOzCi_dfu72mf2CBKEjIyDg2pgjXDIusdlu3T4YqGeWPwYHEcLIdTvPc2d1hLewg0T0cQxQiAfkq9sB4U-0_5QV1Cn3wIGUJ1Gty8mI",
  },
];

export const ALL_TIME_SLOTS = {
  morning: ["8:30 AM", "9:15 AM", "10:00 AM", "11:15 AM"],
  afternoon: ["1:00 PM", "2:15 PM", "3:30 PM", "4:15 PM"],
  evening: ["5:00 PM", "5:30 PM"],
} as const;

export const FLAT_TIME_SLOTS = [
  ...ALL_TIME_SLOTS.morning,
  ...ALL_TIME_SLOTS.afternoon,
  ...ALL_TIME_SLOTS.evening,
];

export function getServiceById(id: string): BookingServiceOption {
  return (
    BOOKING_SERVICES.find((s) => s.id === id) ||
    BOOKING_SERVICES[0]
  );
}

export function getDoctorNameById(id: string): string {
  if (id === "any") return "Any Available Provider";
  return (
    BOOKING_DOCTORS.find((d) => d.id === id)?.name || "Any Available Provider"
  );
}
