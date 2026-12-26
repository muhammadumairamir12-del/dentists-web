export interface AdminPatientRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  dob: string;
  lastVisit: string;
  nextVisit: string;
  provider: string;
  insurance: string;
  status: "Active" | "New" | "Follow-Up";
  allergies: string;
  notes: string;
}

export interface AdminAppointmentRecord {
  bookingId: string;
  patientName: string;
  phone: string;
  email: string;
  serviceTitle: string;
  doctorName: string;
  date: string;
  time: string;
  duration: string;
  status: "Confirmed" | "Checked In" | "In Chair" | "Completed" | "Pending" | "Cancelled";
  patientType: "New" | "Returning";
  suite: string;
  note?: string;
}

export const DEMO_ADMIN_APPOINTMENTS: AdminAppointmentRecord[] = [
  {
    bookingId: "BN-2026-4819",
    patientName: "Maya Lin",
    phone: "(555) 218-4402",
    email: "maya.lin@example.com",
    serviceTitle: "Routine Hygiene & Polish",
    doctorName: "Dr. Elena Vance, DDS",
    date: "2026-12-26",
    time: "09:00 AM",
    duration: "45 min",
    status: "In Chair",
    patientType: "Returning",
    suite: "Suite 2",
    note: "Mild cold sensitivity on upper left molar (#14).",
  },
  {
    bookingId: "BN-2026-4820",
    patientName: "Daniel Ortiz",
    phone: "(555) 391-7720",
    email: "daniel.ortiz@example.com",
    serviceTitle: "Invisalign Scan",
    doctorName: "Dr. Marcus Chen, DMD",
    date: "2026-12-26",
    time: "10:30 AM",
    duration: "30 min",
    status: "Checked In",
    patientType: "New",
    suite: "Suite 4",
  },
  {
    bookingId: "BN-2026-4821",
    patientName: "Hannah Brooks",
    phone: "(555) 604-9032",
    email: "hannah.brooks@example.com",
    serviceTitle: "Teeth Whitening",
    doctorName: "Sophia Reyes, RDH",
    date: "2026-12-26",
    time: "11:45 AM",
    duration: "60 min",
    status: "Confirmed",
    patientType: "Returning",
    suite: "Suite 1",
  },
  {
    bookingId: "BN-2026-4822",
    patientName: "Lucas Patel",
    phone: "(555) 719-4408",
    email: "lucas.patel@example.com",
    serviceTitle: "Pediatric Checkup",
    doctorName: "Dr. Priya Nair, DDS",
    date: "2026-12-26",
    time: "02:00 PM",
    duration: "35 min",
    status: "Confirmed",
    patientType: "New",
    suite: "Suite 3",
  },
  {
    bookingId: "BN-2026-4823",
    patientName: "Claire Donovan",
    phone: "(555) 842-1190",
    email: "claire.donovan@example.com",
    serviceTitle: "Crown Consultation",
    doctorName: "Dr. David Kim, DDS",
    date: "2026-12-26",
    time: "03:30 PM",
    duration: "45 min",
    status: "Confirmed",
    patientType: "Returning",
    suite: "Suite 2",
  },
];

export const DEMO_ADMIN_PATIENTS: AdminPatientRecord[] = [
  {
    id: "pat-maya-lin",
    name: "Maya Lin",
    phone: "(555) 218-4402",
    email: "maya.lin@example.com",
    dob: "1991-05-14",
    lastVisit: "Jun 14, 2026",
    nextVisit: "Today, 9:00 AM",
    provider: "Dr. Elena Vance, DDS",
    insurance: "Delta Dental PPO",
    status: "Active",
    allergies: "None reported",
    notes: "Prefers warm-water ultrasonic cleaning and noise-canceling headphones.",
  },
  {
    id: "pat-daniel-ortiz",
    name: "Daniel Ortiz",
    phone: "(555) 391-7720",
    email: "daniel.ortiz@example.com",
    dob: "1988-11-03",
    lastVisit: "First Visit",
    nextVisit: "Today, 10:30 AM",
    provider: "Dr. Marcus Chen, DMD",
    insurance: "Cigna Dental",
    status: "New",
    allergies: "Latex sensitivity",
    notes: "Interested in 6-month Invisalign Express.",
  },
  {
    id: "pat-hannah-brooks",
    name: "Hannah Brooks",
    phone: "(555) 604-9032",
    email: "hannah.brooks@example.com",
    dob: "1994-02-22",
    lastVisit: "Sep 18, 2026",
    nextVisit: "Today, 11:45 AM",
    provider: "Sophia Reyes, RDH",
    insurance: "Aetna PPO",
    status: "Active",
    allergies: "None reported",
    notes: "Desensitizing gel requested before whitening.",
  },
  {
    id: "pat-lucas-patel",
    name: "Lucas Patel",
    phone: "(555) 719-4408",
    email: "lucas.patel@example.com",
    dob: "2018-08-09",
    lastVisit: "First Visit",
    nextVisit: "Today, 2:00 PM",
    provider: "Dr. Priya Nair, DDS",
    insurance: "MetLife Family",
    status: "New",
    allergies: "None reported",
    notes: "Parent requested gentle tell-show-do introduction.",
  },
];

export const DEMO_MESSAGES = [
  {
    id: "msg-1",
    sender: "Ethan Morales",
    channel: "Web Inquiry",
    subject: "PPO coverage for New Patient Exam",
    preview: "Hi, do you accept Delta Dental PPO for my upcoming Monday visit?",
    time: "12m ago",
    unread: true,
  },
  {
    id: "msg-2",
    sender: "Nadia Al-Mansoor",
    channel: "Email",
    subject: "Invisalign 3D scan follow-up",
    preview: "Could I move my Monday 2:30 PM follow-up to 3:30 PM if available?",
    time: "48m ago",
    unread: true,
  },
  {
    id: "msg-3",
    sender: "Oliver Grant",
    channel: "Phone Note",
    subject: "Same-day toothache slot",
    preview: "Requested an urgent afternoon check for lower right sensitivity.",
    time: "2h ago",
    unread: true,
  },
];

export const DEMO_MESSAGE_TEMPLATES = [
  {
    id: "tpl-confirm",
    name: "Appointment Confirmation",
    channel: "Email",
    subject: "Your BrightNest Dental visit is confirmed",
    body: "Hi {{patientName}}, your {{serviceTitle}} with {{doctorName}} is confirmed for {{date}} at {{time}}. Reply or visit My Booking to manage.",
  },
  {
    id: "tpl-reminder",
    name: "24-Hour Visit Reminder",
    channel: "Email",
    subject: "Reminder: BrightNest Dental visit tomorrow",
    body: "Hi {{patientName}}, a friendly reminder of your visit tomorrow ({{date}}) at {{time}} at 420 Willowbrook Ave, Suite 200.",
  },
  {
    id: "tpl-recall",
    name: "6-Month Cleaning Recall",
    channel: "Email",
    subject: "Time for your 6-month BrightNest checkup",
    body: "Hi {{patientName}}, it has been 6 months since your last hygiene visit. Reserve your next 45-minute slot online in under 2 minutes.",
  },
];
