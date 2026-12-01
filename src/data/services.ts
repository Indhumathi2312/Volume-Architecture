export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  galleryImages: [string, string, string];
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
      galleryImages: [
        "/images/hero-architecture.jpg",
        "/images/project-obsidian.jpg",
        "/images/about-atrium.jpg",
      ],
    },
    {
      number: "02",
      title: "Interior Architecture",
      description:
        "Designing refined interior environments where material, light, and human experience come together seamlessly.",
      galleryImages: [
        "/images/service-interior-1.jpg",
        "/images/service-interior-2.jpg",
        "/images/service-interior-3.jpg",
      ],
    },
    {
      number: "03",
      title: "Master Planning",
      description:
        "Strategic urban and campus frameworks balancing circulation, ecological corridors, and phased long-term growth.",
      galleryImages: [
        "/images/project-horizon.jpg",
        "/images/project-pavilion.jpg",
        "/images/hero-architecture.jpg",
      ],
    },
    {
      number: "04",
      title: "Landscape Design",
      description:
        "Integrating native planting, water retention, and sculptural topography to extend architecture into living terrain.",
      galleryImages: [
        "/images/project-pavilion.jpg",
        "/images/project-obsidian.jpg",
        "/images/project-horizon.jpg",
      ],
    },
    {
      number: "05",
      title: "Project Management",
      description:
        "Disciplined coordination across consultants, fabrication, and site execution to protect design integrity from schematic to handover.",
      galleryImages: [
        "/images/about-material.jpg",
        "/images/about-atrium.jpg",
        "/images/footer-facade.jpg",
      ],
    },
  ] satisfies ServiceItem[],
};
