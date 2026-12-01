export interface HeroShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const heroData = {
  backgroundImage: "/images/hero-architecture.jpg",
  headlineLead: "Shaping Modern Living ",
  headlineItalic: "Through Architecture",
  description:
    "From private residences to large-scale developments, we design spaces that combine innovation, elegance, and lasting value.",
  primaryCta: {
    label: "Schedule A Consultation",
    href: "#cta",
  },
  secondaryCta: {
    label: "Explore Our Work",
    href: "#recent-project",
  },
  defaultActiveIndex: 1,
  showcaseItems: [
    {
      id: "mercer-loft",
      title: "Mercer Loft",
      description:
        "Minimalist urban residence sculpted around natural daylight.",
      image: "/images/service-interior-1.jpg",
      href: "#recent-project",
    },
    {
      id: "horizon-hotel",
      title: "Horizon Hotel",
      description:
        "Contemporary coastal retreat designed around panoramic views.",
      image: "/images/project-horizon.jpg",
      href: "#recent-project",
    },
    {
      id: "aether-pavilion",
      title: "Aether Pavilion",
      description:
        "Timber and limestone cultural pavilion framed by terraced gardens.",
      image: "/images/project-pavilion.jpg",
      href: "#recent-project",
    },
    {
      id: "vesper-tower",
      title: "Vesper Tower",
      description:
        "Mixed-use urban landmark balancing structure and transparency.",
      image: "/images/footer-facade.jpg",
      href: "#recent-project",
    },
  ] satisfies HeroShowcaseItem[],
};
