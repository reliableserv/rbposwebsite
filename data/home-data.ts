export type ClientLogo = {
  name: string;
  src: string;
};

export type ServiceOffering = {
  number: string;
  title: string;
  description: string;
};

export type TravelIndustryService = {
  slug: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  offerings: ServiceOffering[];
};

export type OfferingAccentStyle = {
  numberColor: string;
  hover: string;
};

export type TeamMember = {
  name: string;
  role: string;
  imageSrc: string;
  linkedin: string;
  email: string;
  telephone: string;
};

export type ShowcaseImage = {
  label: string;
  src: string;
};

export type Testimonials = {
  client: string;
  name: string;
  comment: string;
};

export const clients: ClientLogo[] = [
  { name: "Travel Beyond", src: "/client/tbg.png" },
  { name: "Spencer Travel", src: "/client/spencer%20travel.svg" },
  { name: "Pulse Travel", src: "/client/pulseTravel.png" },
  { name: "Mosman", src: "/client/mossman.png" },
  { name: "Maxims Travel", src: "/client/MaximsTravelMasterLogo.svg" },
  { name: "Marry Rossi", src: "/client/marry%20rossi.png" },
  {
    name: "Emma Whiting",
    src: "/client/EmmaWhitingTravelLogoLandscapeNavy.webp",
  },
  { name: "Connections Group", src: "/client/connections%20group.png" },
  { name: "LodgeLink", src: "/client/lodgelink-logo.svg" },
  { name: "Frontier Travel", src: "/client/frontierTravel.avif" },
];

export const travelIndustryServices: TravelIndustryService[] = [
  {
    slug: "admin-support",
    title: "Admin Support",
    imageSrc: "/services/AdminSupport.webp",
    imageAlt: "Admin support team reviewing financial operations",
    description:
      "With experienced in leisure and international travel operations, We deliver accurate, high-volume booking support, itinerary coordination, and travel administration for global clients.",
    offerings: [
      {
        number: "1.",
        title: "Sabre GDS Operations",
        description:
          "Flight availability search and fare management, PNR creation and itinerary modification, Domestic and international reservations, Rebooking and schedule change handling, Corporate travel coordination, Multi-segment itinerary management",
      },
      {
        number: "2.",
        title: "Tramada Administration",
        description:
          "Cruise, hotel, and car segment loading, Creditor and supplier management, Booking record maintenance, Invoice and supplier workflow support, Travel documentation processing",
      },
      {
        number: "3.",
        title: "Corporate Travel Support",
        description:
          "Executive and business traveler assistance, Hotel, airfare, and transfer coordination, Time-sensitive itinerary changes, Vendor and airline coordination, Layover accommodation assistance",
      },
      {
        number: "4.",
        title: "Travel Documentation & Compliance",
        description:
          "Visa processing support, Passenger documentation verification, Credential and compliance management, Accurate travel record maintenance",
      },
    ],
  },
  {
    slug: "travel-industry-accounting",
    title: "Travel Industry Accounting",
    imageSrc: "/services/Travel-Industry-account-staff.webp",
    imageAlt: "Accounting support team reviewing financial operations",
    description:
      "Managing your business finances should not be a struggle. Our specialized accounting services keep your financial operations accurate, compliant, and stress-free.",
    offerings: [
      {
        number: "1.",
        title: "End-to-End Accounting Services",
        description:
          "Bookkeeping, invoicing, reconciliation, and financial reporting.",
      },
      {
        number: "2.",
        title: "Financial Reporting",
        description:
          "Gain access to custom reports for smarter decision-making.",
      },
    ],
  },
  {
    slug: "commission-chasing",
    title: "Commission Chasing",
    imageSrc: "/services/Commission-chasing-account.png",
    imageAlt: "Global payment and commission tracking illustration",
    description:
      "Chasing commissions can be time-consuming and frustrating. We ensure that you receive payments from suppliers, partners, and affiliates without delays.",
    offerings: [
      {
        number: "1.",
        title: "Payment Tracking",
        description: "Monitor commissions and ensure timely payouts.",
      },
      {
        number: "2.",
        title: "Debt Recovery",
        description:
          "Proactive follow-up on unpaid commissions, helping you improve cash flow.",
      },
      {
        number: "3.",
        title: "Reporting & Transparency",
        description: "Get real-time updates on your commission status.",
      },
    ],
  },
  {
    slug: "serko-help-desk-user-support",
    title: "Serko Help Desk (User Support)",
    imageSrc: "/services/Serko-staff.webp",
    imageAlt: "Support desk interface illustration for user assistance",
    description:
      "Assisting users with technical issues and guiding them through the Serko online booking tool and mobile app. Support includes troubleshooting platform errors and helping with navigation and usability.",
    offerings: [
      {
        number: "1.",
        title: "Technical Troubleshooting",
        description:
          "Troubleshooting technical errors or glitches on the platform.",
      },
      {
        number: "2.",
        title: "Navigation Support",
        description:
          "Help navigating the Serko online booking tool or mobile app.",
      },
    ],
  },
  {
    slug: "back-office-accounts-tasks",
    title: "Back Office Accounts Tasks",
    imageSrc: "/services/travelIndustry.webp",
    imageAlt: "Back-office process and document support illustration",
    description:
      "Let us take care of the essential administrative work while you focus on growing your business.",
    offerings: [
      {
        number: "1.",
        title: "Data Entry",
        description:
          "Efficient data entry services for booking systems, ensuring accuracy and timeliness.",
      },
      {
        number: "2.",
        title: "Billing & Invoicing",
        description:
          "We handle billing and invoicing for all clients and suppliers, reducing administrative load.",
      },
      {
        number: "3.",
        title: "Accounts Reconciliation",
        description:
          "Regular reconciliation of all accounts to ensure everything is in order.",
      },
    ],
  },
];

export const offeringAccentStyles: OfferingAccentStyle[] = [
  {
    numberColor: "text-brand-blue",
    hover: "hover:border-brand-blue/60  hover:shadow-brand-blue/20",
  },
  {
    numberColor: "text-brand-yellow",
    hover: "hover:border-brand-yellow/70  hover:shadow-brand-yellow/20",
  },
  {
    numberColor: "text-brand-green",
    hover: "hover:border-brand-green/60  hover:shadow-brand-green/20",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Penny Spencer",
    role: "Director",
    imageSrc: "/team/a3959748-1410-47d8-9cd6-d1b085a4ed9f-removebg-preview.png",
    linkedin: "",
    email: "contact@reliablebposervices.com",
    telephone: "tel:+61292815477",
  },
  {
    name: "Rowena Mangona",
    role: "Director",
    imageSrc: "/team/director2-removebg-preview.png",
    linkedin: "",
    email: "rowena@reliablebposervices.com",
    telephone: "tel:+61411891080",
  },
  {
    name: "Venus Salud",
    role: "General Manager",
    imageSrc: "/team/general%20manager.png",
    linkedin: "",
    email: "finance@reliablebposervices.com",
    telephone: "tel:+639165161134",
  },
  {
    name: "Elizabeth Bañez",
    role: "Implementation and Project Manager",
    imageSrc: "/team/elizabeth-removebg-preview.png",
    linkedin: "",
    email: "ElizabethB.RBPOS@gmail.com",
    telephone: "tel:+639202286844/",
  },
  {
    name: "Mizraem Conde",
    role: "Implementation and Project Manager",
    imageSrc: "/team/mizraem-removebg-preview.png",
    linkedin: "",
    email: "MizraemC.RBPOS@gmail.com",
    telephone: "tel:+639063512697/",
  },
  {
    name: "Nica Dacanay",
    role: "Marketing and Client Relations",
    imageSrc: "/team/nicadacanay.jpg",
    linkedin: "",
    email: "nica@reliablebposervices.com",
    telephone: "tel:+639560239674/",
  },
];

export const serviceShowcaseImages: ShowcaseImage[] = [
  {
    label: "Commission Chasing",
    src: "/services/Commission-chasing-account.png",
  },
  { label: "Back Office Team", src: "/services/backOffice.webp" },
  {
    label: "Back Office Operations",
    src: "/services/Office-Backup-account.webp",
  },
  {
    label: "Admin Support",
    src: "/services/AdminSupport.webp",
  },
  { label: "RBPOS Team", src: "/services/RBPOS-Staff.webp" },
  { label: "Serko Support", src: "/services/Serko-Staffs.webp" },
  { label: "Travel Industry Support", src: "/services/travelIndustry.webp" },
  { label: "Travel Operations", src: "/services/Travel-Industry2.webp" },
  {
    label: "Accounting Team",
    src: "/services/Travel-Industry-account-staff.webp",
  },
  // { label: "Website Administration", src: "/services/website%20administration.png" },
];

export const officeAddress =
  "3rd Floor, SMC Building, Landco Business Park, F. Imperial Street, Legazpi City, Philippines, 4500.";

const officeMapQuery =
  "3rd%20Floor%2C%20SMC%20Building%2C%20Landco%20Business%20Park%2C%20F.%20Imperial%20Street%2C%20Legazpi%20City%2C%20Philippines%2C%204500";

export const officeMapEmbedSrc = `https://www.google.com/maps?q=${officeMapQuery}&output=embed`;
export const officeMapLink = `https://www.google.com/maps/search/?api=1&query=${officeMapQuery}`;

export const testimonials: Testimonials[] = [
  {
    client: "Maxims Travel",
    name: "Rebecca Dimmer",
    comment:
      "All of my interactions with your company have been nothing but positive. We are extremely happy with the service and have had no issues. Amy, of course is always pro-active and I look forward to our continued working",
  },
  {
    client: "Frontier Travel",
    name: "Catherine Bailie",
    comment:
      "As always, the service has been great. I work closely with Reliable Services and find them incredibly helpful. I also really value the DAR we receive - it's very helpful, and we really enjoy your processes overall. Reliable Services has also become very helpful with other admin tasks that are improving our processes as well!",
  },
  {
    client: "Pulse Travel",
    name: "Andrew Malone",
    comment:
      "The team are very respondent and are helping us with everything we need. No complaints from my side.",
  },
  {
    client: "Emma Whiting",
    name: "Emma Whiting",
    comment:
      "Reliable Services has been an incredible partner for our team. They are proactive, adaptable, communicative, and always deliver solutions with professionalism and care. Their support feels like an extension of our own team, and I couldn’t be happier with the service. Truly dependable and highly recommended.",
  },
];

/* Kung ikaw man */
