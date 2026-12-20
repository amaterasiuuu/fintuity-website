import type { ApproachStep, CorePrinciple, PartnerItem } from "@/types";

export const COMPANY = {
  name: "Fintuity",
  tagline: "Your Finance Partner, Focused on You.",
  supportingHeadline:
    "Accounting Clarity. Financial Confidence. Business Growth.",
  shortDescription: "Affordable, Accounting & Financial Services Provider.",
  heroDescription:
    "From everyday bookkeeping to strategic financial consulting, Fintuity helps businesses simplify financial operations, maintain compliance, and make informed decisions.",
  introHeading: "Financial Management Made Simpler.",
  introDescription:
    "Fintuity is an affordable accounting and financial services provider helping businesses manage their financial operations with confidence. We combine professional expertise, transparent processes, and technology-driven solutions to simplify complex financial responsibilities.",
  aboutPositioning:
    "Fintuity is an affordable accounting and financial services provider focused on helping businesses simplify financial management, improve operational efficiency, and meet their regulatory responsibilities.",
  contact: {
    address: "House 2, Road 90, Dhaka 1212, Bangladesh",
    phoneDisplay: "+880-1774 156 665",
    phoneHref: "tel:+8801774156665",
    email: "info@fintuity.au",
    emailHref: "mailto:info@fintuity.au",
    website: "https://www.fintuity.au",
    websiteLabel: "www.fintuity.au",
    linkedin: "https://www.linkedin.com/company/fintuitybd",
  },
} as const;

export const OFFICIAL_PARTNERS: PartnerItem[] = [
  {
    name: "QuickBooks Online",
    designation: "Official Partner",
    key: "quickbooks",
  },
  {
    name: "Xero",
    designation: "Official Partner",
    key: "xero",
  },
];

export const INTRO_PILLARS = [
  {
    title: "Financial Clarity",
    description:
      "Structured bookkeeping, reporting, and financial analysis that turn raw records into understandable business insight.",
    icon: "clarity" as const,
  },
  {
    title: "Regulatory Confidence",
    description:
      "Disciplined documentation, statutory filings, and compliance workflows aligned with applicable requirements.",
    icon: "confidence" as const,
  },
  {
    title: "Business-Focused Solutions",
    description:
      "Practical, technology-driven accounting and advisory processes tailored to your operational needs.",
    icon: "solutions" as const,
  },
];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    number: "01",
    title: "Confidentiality",
    summary: "Protecting client data with confidentiality.",
    detail:
      "Your financial records, employee payroll data, and corporate documents are handled with strict discretion and structured access practices.",
    icon: "shield",
  },
  {
    number: "02",
    title: "Integrity & Transparency",
    summary: "Building trust through integrity and transparency.",
    detail:
      "Clear scopes, honest communication, and accurate reporting underpin every engagement so you always know where your numbers stand.",
    icon: "scale",
  },
  {
    number: "03",
    title: "Excellence",
    summary: "Delivering excellence with quality services.",
    detail:
      "From routine bookkeeping to complex regulatory submissions, we apply consistent quality checks across every deliverable.",
    icon: "award",
  },
  {
    number: "04",
    title: "Client-Centric Solutions",
    summary: "Prioritizing clients with tailored solutions.",
    detail:
      "No two organizations operate the same way. We align workflows, reporting rhythms, and support around your actual business structure.",
    icon: "users",
  },
  {
    number: "05",
    title: "Collaboration",
    summary: "Succeed together through collaboration.",
    detail:
      "We work closely alongside your team as an accessible finance partner, keeping communication open and responsive at every stage.",
    icon: "handshake",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Talk to an Expert",
    description:
      "Our advisors recommend the best plan tailored to your business needs.",
    icon: "message",
  },
  {
    number: "02",
    title: "Onboarding & Data Collection",
    description:
      "Once the scope is defined, our accountants gather required information to update your books.",
    icon: "folder",
  },
  {
    number: "03",
    title: "Ongoing Support",
    description:
      "We analyze data to uncover insights, provide recommendations, and offer instant advice whenever needed.",
    icon: "lineChart",
  },
  {
    number: "04",
    title: "Filings",
    description:
      "We ensure all statutory filings are completed accurately and on time.",
    icon: "fileCheck",
  },
];
