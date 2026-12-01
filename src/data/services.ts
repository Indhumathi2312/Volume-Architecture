export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  galleryTones: [string, string, string];
}

export const servicesData = {
  eyebrowLead: "OUR ",
  eyebrowItalic: "SERVICES",
  headline: "Shaping Every Detail Of The Built Environment.",
  defaultActiveNumber: "02",
  items: [
    {
      number: "01",
      title: "Architectural Design",
      description:
        "Full-scope architectural conception, spatial massing, and tectonic detailing tailored to site, climate, and human ritual.",
      galleryTones: ["#949494", "#B3B3B3", "#7A7A7A"],
    },
    {
      number: "02",
      title: "Interior Architecture",
      description:
        "Designing refined interior environments where material, light, and human experience come together seamlessly.",
      galleryTones: ["#B3B3B3", "#7A7A7A", "#949494"],
    },
    {
      number: "03",
      title: "Master Planning",
      description:
        "Strategic urban and campus frameworks balancing circulation, ecological corridors, and phased long-term growth.",
      galleryTones: ["#7A7A7A", "#949494", "#B3B3B3"],
    },
    {
      number: "04",
      title: "Landscape Design",
      description:
        "Integrating native planting, water retention, and sculptural topography to extend architecture into living terrain.",
      galleryTones: ["#B3B3B3", "#949494", "#7A7A7A"],
    },
    {
      number: "05",
      title: "Project Management",
      description:
        "Disciplined coordination across consultants, fabrication, and site execution to protect design integrity from schematic to handover.",
      galleryTones: ["#949494", "#7A7A7A", "#B3B3B3"],
    },
  ] satisfies ServiceItem[],
};
