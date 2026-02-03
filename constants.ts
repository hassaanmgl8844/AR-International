
export const NAV_LINKS = [
  { name: 'Home', path: '/', locked: false },
  { name: 'Services', path: '/services', locked: false },
  { name: 'Contact', path: '/contact', locked: false },
  { name: 'About', path: '/about', locked: true },
  { name: 'Mission', path: '/mission', locked: true },
  { name: 'Careers', path: '/careers', locked: true },
];

export const COMPANY_INFO = {
  name: "AR International",
  founded: "1982",
  location: "Miami Lakes, Florida",
  address: "6175 NW 153rd Street, Suite 305, Miami Lakes, FL 33014",
  phone: "(305) 556-4222",
  fax: "(305) 556-4223",
  tagline: "Premier staffing and consulting firm connecting talented professionals with leading businesses for over 40 years.",
  heroHeadline: "Founded in 1982, AR International is a premier staffing and consulting firm in Miami Lakes, Florida.",
  heroSubline: "Delivering highly skilled professionals to help businesses succeed."
};

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const SERVICES_DATA: Service[] = [
  {
    id: "it",
    title: "Information Technology",
    description: "Providing experts in software development, network engineering, database administration, and IT strategy to drive your digital transformation.",
    icon: "laptop-code"
  },
  {
    id: "accounting",
    title: "Accounting & Finance",
    description: "Connecting you with CPAs, financial analysts, auditors, and tax professionals who bring precision and insight to your financial operations.",
    icon: "calculator"
  },
  {
    id: "legal",
    title: "Legal",
    description: "Sourcing experienced attorneys, paralegals, and legal support staff for law firms and corporate legal departments.",
    icon: "gavel"
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Technical talent for civil, mechanical, electrical, and industrial engineering projects that require specialized expertise.",
    icon: "hard-hat"
  },
  {
    id: "medical",
    title: "Medical",
    description: "Highly qualified healthcare professionals and administrative support to ensure high standards of patient care and operational efficiency.",
    icon: "user-md"
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Creative and strategic professionals in digital marketing, brand management, and communications to elevate your market presence.",
    icon: "bullhorn"
  },
  {
    id: "operations",
    title: "Operations",
    description: "Streamlining your business with administrative, logistics, and operational experts who keep your organization running smoothly.",
    icon: "cogs"
  }
];
