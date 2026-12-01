export interface StudioStat {
  value: string;
  label: string;
}

export const aboutData = {
  eyebrowLead: "ABOUT ",
  eyebrowItalic: "THE STUDIO",
  headline:
    "We believe great architecture emerges from a deep understanding of people, place, and purpose.",
  primaryImage: "/images/about-atrium.jpg",
  secondaryImage: "/images/about-material.jpg",
  stats: [
    { value: "40+", label: "Design Awards" },
    { value: "18", label: "Countries" },
    { value: "25+", label: "Years Experience" },
    { value: "250+", label: "Projects Completed" },
  ] satisfies StudioStat[],
  manifestoActive: "Every project begins with a balance of context an",
  manifestoMuted: "d vision, shaping spaces that feel timeless and alive.",
};
