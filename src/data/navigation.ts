import type { NavItem } from "@/types";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Our Approach", href: "/#our-approach" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Services", href: "/services" },
  { label: "Why Choose Fintuity", href: "/#why-choose-fintuity" },
  { label: "Our Approach", href: "/#our-approach" },
  { label: "Client Testimonial", href: "/#testimonials" },
  { label: "Contact Us", href: "/contact" },
];
