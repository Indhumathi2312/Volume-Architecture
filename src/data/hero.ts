export interface HeroShowcaseItem {
  id: string;
  title: string;
  description: string;
  placeholderTone: string;
  href: string;
  image?: string;
}

export const heroData = {
  backgroundTone: "#949494",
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
      placeholderTone: "#B3B3B3",
      href: "#recent-project",
    },
    {
      id: "horizon-hotel",
      title: "Horizon Hotel",
      description:
        "Contemporary coastal retreat designed around panoramic views.",
      placeholderTone: "#7A7A7A",
      href: "#recent-project",
    },
    {
      id: "aether-pavilion",
      title: "Aether Pavilion",
      description:
        "Timber and limestone cultural pavilion framed by terraced gardens.",
      placeholderTone: "#949494",
      href: "#recent-project",
    },
    {
      id: "vesper-tower",
      title: "Vesper Tower",
      description:
        "Mixed-use urban landmark balancing structure and transparency.",
      placeholderTone: "#B3B3B3",
      href: "#recent-project",
    },
  ] satisfies HeroShowcaseItem[],
};
