export interface ProjectSpecRow {
  label: string;
  value: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  specs: ProjectSpecRow[];
  galleryImages: string[];
  defaultSlideIndex: number;
}

export const projectsData = {
  eyebrowLead: "RECENT ",
  eyebrowItalic: "PROJECT",
  quoteLine1: "Great architecture is not defined by",
  quoteLine2: "what is built, but by how it is experienced.",
  defaultActiveIndex: 1,
  floorTabs: [
    { id: "1st", label: "1st floor" },
    { id: "2nd", label: "2nd floor" },
  ] as const,
  items: [
    {
      number: "01",
      name: "Kestrel Villa",
      specs: [
        { label: "Project Name", value: "Kestrel Villa" },
        { label: "Project Type", value: "Coastal Courtyard Residence" },
        { label: "Location", value: "Big Sur, California, USA" },
        { label: "Site Area", value: "4,600 sq ft" },
        { label: "Built Area", value: "2,420 sq ft" },
        { label: "Construction Period", value: "16 Months" },
      ],
      galleryImages: [
        "/images/project-horizon.jpg",
        "/images/project-pavilion.jpg",
        "/images/service-interior-1.jpg",
        "/images/service-interior-3.jpg",
        "/images/about-atrium.jpg",
      ],
      defaultSlideIndex: 1,
    },
    {
      number: "02",
      name: "Obsidian House",
      specs: [
        { label: "Project Name", value: "Obsidian House" },
        { label: "Project Type", value: "Private Residential Architecture" },
        { label: "Location", value: "Malibu, California, USA" },
        { label: "Site Area", value: "3,200 sq ft" },
        { label: "Built Area", value: "1,850 sq ft" },
        { label: "Construction Period", value: "14 Months" },
      ],
      galleryImages: [
        "/images/service-interior-1.jpg",
        "/images/project-obsidian.jpg",
        "/images/service-interior-2.jpg",
        "/images/service-interior-3.jpg",
        "/images/hero-architecture.jpg",
      ],
      defaultSlideIndex: 1,
    },
    {
      number: "03",
      name: "Solstice Gallery",
      specs: [
        { label: "Project Name", value: "Solstice Gallery" },
        { label: "Project Type", value: "Cultural Exhibition Space" },
        { label: "Location", value: "Hudson Valley, NY, USA" },
        { label: "Site Area", value: "8,400 sq ft" },
        { label: "Built Area", value: "5,100 sq ft" },
        { label: "Construction Period", value: "18 Months" },
      ],
      galleryImages: [
        "/images/about-atrium.jpg",
        "/images/project-pavilion.jpg",
        "/images/about-material.jpg",
        "/images/hero-architecture.jpg",
        "/images/service-interior-2.jpg",
      ],
      defaultSlideIndex: 1,
    },
    {
      number: "04",
      name: "Monolith Commons",
      specs: [
        { label: "Project Name", value: "Monolith Commons" },
        { label: "Project Type", value: "Adaptive Mixed-Use Hub" },
        { label: "Location", value: "Brooklyn, New York, USA" },
        { label: "Site Area", value: "12,000 sq ft" },
        { label: "Built Area", value: "9,600 sq ft" },
        { label: "Construction Period", value: "22 Months" },
      ],
      galleryImages: [
        "/images/footer-facade.jpg",
        "/images/hero-architecture.jpg",
        "/images/service-interior-2.jpg",
        "/images/about-material.jpg",
        "/images/project-horizon.jpg",
      ],
      defaultSlideIndex: 1,
    },
  ] satisfies ProjectItem[],
};
