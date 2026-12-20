export type ServiceIconKey =
  | "accounting"
  | "payroll"
  | "corporate"
  | "taxation"
  | "ngoab";

export interface ServiceChallenge {
  title: string;
  description: string;
}

export interface ServiceApproachItem {
  step: string;
  title: string;
  description: string;
}

export interface ServiceCategory {
  slug: string;
  shortTitle: string;
  title: string;
  icon: ServiceIconKey;
  tagline: string;
  summary: string;
  overview: string;
  services: string[];
  challenges: ServiceChallenge[];
  approach: ServiceApproachItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface CorePrinciple {
  number: string;
  title: string;
  summary: string;
  detail: string;
  icon: "shield" | "scale" | "award" | "users" | "handshake";
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  icon: "message" | "folder" | "lineChart" | "fileCheck";
}

export interface Testimonial {
  client: string;
  quote: string;
  rating: number;
}

export interface PartnerItem {
  name: string;
  designation: string;
  key: "quickbooks" | "xero";
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}
