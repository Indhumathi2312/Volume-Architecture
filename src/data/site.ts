export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const siteData = {
  brand: "VOLUME",
  studioMeta: ["VOLUME Architecture Studio", "New York, NY", "Est. 1998"],
  navPrimary: [
    { label: "Home", href: "#hero", active: true },
    { label: "Studio", href: "#about" },
    { label: "Selected Works", href: "#recent-project" },
    { label: "Design Process", href: "#services" },
    { label: "Contact", href: "#footer" },
  ] satisfies NavItem[],
  navSecondary: [
    { label: "Services", href: "#services" },
    { label: "Awards", href: "#about" },
    { label: "Journal", href: "#recent-project" },
    { label: "Careers", href: "#cta" },
  ] satisfies NavItem[],
  cta: {
    headline: "Let's Create Something Timeless Together.",
    primaryLabel: "Schedule A Consultation",
    primaryHref: "#footer",
    secondaryLabel: "Explore Our Work",
    secondaryHref: "#recent-project",
  },
  footer: {
    backgroundImage: "/images/footer-facade.jpg",
    location: "New York, USA",
    copyright: "© 2026 VOLUME. All Rights Reserved.",
    phone: "+1 (212) 555-0198",
    phoneHref: "tel:+12125550198",
    email: "hello@volume.studio",
    columns: [
      {
        title: "Studio",
        links: [
          { label: "About", href: "#about" },
          { label: "Core Values", href: "#core-values" },
          { label: "Services", href: "#services" },
          { label: "Selected Works", href: "#recent-project" },
          { label: "Journal", href: "#recent-project" },
          { label: "Careers", href: "#cta" },
        ],
      },
      {
        title: "Expertise",
        links: [
          { label: "Residential", href: "#services" },
          { label: "Hospitality", href: "#services" },
          { label: "Commercial", href: "#services" },
          { label: "Master Planning", href: "#services" },
          { label: "Interior Design", href: "#services" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Instagram", href: "https://instagram.com" },
          { label: "LinkedIn", href: "https://linkedin.com" },
          { label: "Behance", href: "https://behance.net" },
        ],
      },
    ] satisfies FooterColumn[],
    newsletter: {
      title: "Stay Connected To The World Of Design.",
      description:
        "Explore ideas, projects, and conversations shaping contemporary architecture.",
      placeholder: "Email Address",
      submitLabel: "Subscribe",
      note: "*Occasional updates. No spam.",
    },
  },
};
