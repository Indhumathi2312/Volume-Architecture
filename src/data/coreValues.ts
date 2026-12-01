export type CoreValueIconName =
  | "person-rays"
  | "location-crosshairs"
  | "infinity"
  | "cubes"
  | "seedling"
  | "drafting-compass";

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  icon: CoreValueIconName;
  row: 1 | 2;
  col: 1 | 2 | 3 | 4;
}

export const coreValuesData = {
  eyebrowLead: "CORE ",
  eyebrowItalic: "VALUE",
  headline: "Designing The Way People Live, Work, And Connect.",
  description:
    "We provide end-to-end architectural services, guiding projects from initial concept through construction with a focus on clarity, precision, and lasting impact.",
  items: [
    {
      id: "human-centered",
      title: "Human-Centered",
      description:
        "We design for people first, creating spaces that support comfort, connection, and everyday experiences.",
      icon: "person-rays",
      row: 1,
      col: 1,
    },
    {
      id: "context-driven",
      title: "Context-Driven",
      description:
        "Every project responds thoughtfully to its environment, culture, and surrounding landscape.",
      icon: "location-crosshairs",
      row: 1,
      col: 2,
    },
    {
      id: "timeless-design",
      title: "Timeless Design",
      description:
        "We prioritize enduring quality over temporary trends, creating architecture built to last.",
      icon: "infinity",
      row: 1,
      col: 3,
    },
    {
      id: "material-honesty",
      title: "Material Honesty",
      description:
        "Materials are selected and expressed with authenticity, allowing their natural character to define each space.",
      icon: "cubes",
      row: 2,
      col: 2,
    },
    {
      id: "sustainable-thinking",
      title: "Sustainable Thinking",
      description:
        "Environmental responsibility is integrated throughout the design process to ensure long-term impact.",
      icon: "seedling",
      row: 2,
      col: 3,
    },
    {
      id: "attention-to-detail",
      title: "Attention To Detail",
      description:
        "From spatial planning to material selection, every element is carefully considered and refined.",
      icon: "drafting-compass",
      row: 2,
      col: 4,
    },
  ] satisfies CoreValueItem[],
};
