import { Resource } from '../types/resources'

export const resources: Resource[] = [
  {
    slug: 'autocad-tutorials',
    title: 'AutoCAD Tutorials',
    description:
      'Comprehensive AutoCAD tutorials for civil engineering design and drafting.',
    category: 'Notes',
    region: 'Other Regions',
    subItems: [
      {
        title: 'Section A: Introduction to AutoCAD',
        url: '/resources/autocad-tutorials/autocad-introduction',
      },
      {
        title: 'Section B: Drawing Tools and Commands',
        url: '/resources/autocad-tutorials/autocad-shortcuts-commands',
      },
      {
        title: 'Section C: Layers and Object Properties',
        url: '/resources/autocad-tutorials/layers-and-object-properties',
      },
      {
        title: 'Section D: Annotations and Dimensions',
        url: '/resources/autocad-tutorials/annotations-and-dimensions',
      },
      {
        title: 'Section E: Blocks and Attributes',
        url: '/resources/autocad-tutorials/blocks-and-attributes',
      },
      {
        title: 'Section F: Tracing Blueprints — Site Plan & Municipal Requirements',
        url: '/resources/autocad-tutorials/trace-blueprint-siteplan',
      },
      {
        title: 'Section G: Location Map Drawing — Municipal Submission Standards',
        url: '/resources/autocad-tutorials/location-map',
      },
      {
        title: 'Section H: Site Plan Drawing — Municipal Development Standards',
        url: '/resources/autocad-tutorials/site-plan',
      },
      {
        title: 'Section I: Floor Plan Drawing — Municipal Building Standards',
        url: '/resources/autocad-tutorials/floor-plan',
      },
      {
        title: 'Section J: Elevation Plan Drawing — Municipal Building Standards',
        url: '/resources/autocad-tutorials/elevation-plan',
      },
      {
        title: 'Section K: Cross-Section Plan Drawing — Municipal Building Standards',
        url: '/resources/autocad-tutorials/crosssection-plan',
      },
      {
        title: 'Section L: YQArch Commands Reference — Essential for Municipal Drawing',
        url: '/resources/autocad-tutorials/yqarch-commands-reference',
      },
    ],
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-05-09'),
  },
  {
    slug: 'autocad-municipal-drawing',
    title: 'AutoCAD Workshop & Municipal Drawing Guide',
    description:
      'Complete AutoCAD workshop and municipal drawing workflow in step-by-step table format — built for projector display and printable handouts. Beginner days cover setup, drafting, dimensions, and plotting; advanced sessions cover the full municipal submission set: location map, site plan, floor plan, elevation & section, area statement, and PDF export.',
    category: 'Notes',
    region: 'Nepal',
    subItems: [
      {
        title: 'Day 1: Basic Setup & Interface (Page Setup)',
        url: '/resources/autocad-municipal-drawing/session-1-basic-setup-interface',
      },
      {
        title: 'Day 2: Floor Plan Drafting (Drawing & Modifying)',
        url: '/resources/autocad-municipal-drawing/session-2-floor-plan-drafting',
      },
      {
        title: 'Day 3: Elevation, Section & Hatching',
        url: '/resources/autocad-municipal-drawing/session-3-elevation-section-hatching',
      },
      {
        title: 'Day 4: Text, Dimensions & Area Statement',
        url: '/resources/autocad-municipal-drawing/session-4-text-dimensions-area',
      },
      {
        title: 'Day 5: Layout, Title Block & Final PDF Print',
        url: '/resources/autocad-municipal-drawing/session-5-layout-titleblock-pdf',
      },
      {
        title: 'Quick Layer Sheet (Beginners Handout)',
        url: '/resources/autocad-municipal-drawing/quick-layer-sheet-handout',
      },
      {
        title: 'Advanced Session 1: Project Setup & Drawing Standards',
        url: '/resources/autocad-municipal-drawing/session-1-project-setup-standards',
      },
      {
        title: 'Advanced Session 2: Location Map & Key Plan',
        url: '/resources/autocad-municipal-drawing/session-2-location-map-keyplan',
      },
      {
        title: 'Advanced Session 3: Site Plan — Boundaries, Setbacks & Coverage',
        url: '/resources/autocad-municipal-drawing/session-3-site-plan',
      },
      {
        title: 'Advanced Session 4: Floor Plan — Walls, Doors, Windows & Rooms',
        url: '/resources/autocad-municipal-drawing/session-4-floor-plan',
      },
      {
        title: 'Advanced Session 5: Elevation & Cross-Section',
        url: '/resources/autocad-municipal-drawing/session-5-elevation-section',
      },
      {
        title: 'Advanced Session 6: Annotations, Dimensions & Area Statement',
        url: '/resources/autocad-municipal-drawing/session-6-annotations-area',
      },
      {
        title: 'Advanced Session 7: Layout, Title Block & PDF Submission',
        url: '/resources/autocad-municipal-drawing/session-7-layout-titleblock-submission',
      },
    ],
    createdAt: new Date('2026-12-31'),
    updatedAt: new Date('2026-12-31'),
  },
  {
    slug: 'engineering-blogs-articles',
    title: 'Engineering Blogs & Articles',
    description:
      'Comprehensive collection of technical articles, industry insights, and educational content covering civil engineering practices, innovations, and emerging technologies.',
    category: 'Blogs',
    region: 'Other Regions',
    subItems: [
      {
        title: 'Sustainable Construction: Revolutionizing Green Building Materials',
        url: '/blog/sustainable-construction-green-materials',
        description:
          'Explore eco-friendly building materials transforming modern construction. Learn about bamboo, recycled steel, hempcrete, and cross-laminated timber (CLT) properties, environmental benefits, and real-world applications in sustainable building projects.',
      },
      {
        title: 'Advanced Structural Analysis: Finite Element Method in Civil Engineering',
        url: '/blog/advanced-structural-analysis-fem',
        description:
          'Master Finite Element Method (FEM) for structural analysis. Comprehensive guide covering mesh generation, boundary conditions, material modeling, load analysis, and result interpretation with practical bridge and high-rise examples.',
      },
      {
        title: 'Infrastructure Resilience: Designing for Climate Change Impacts',
        url: '/blog/infrastructure-resilience-climate-change',
        description:
          'Essential strategies for resilient infrastructure design. Covers flood-resistant foundations, earthquake-proof structures, sea-level rise adaptation, extreme weather event mitigation, and sustainable urban planning approaches.',
      },
      {
        title: 'Digital Twins: Construction Project Management Revolution',
        url: '/blog/digital-twins-construction-management',
        description:
          'Transform construction management with digital twin technology. Discover real-time monitoring, predictive maintenance, cost optimization, risk assessment, and virtual modeling for physical asset management.',
      },
      {
        title: 'Smart Cities: IoT Integration in Urban Infrastructure',
        url: '/blog/smart-cities-iot-urban-infrastructure',
        description:
          'The intersection of IoT and urban planning. Explore smart sensors, data analytics, traffic management systems, energy-efficient infrastructure, and modern smart city development technologies.',
      },
      {
        title: 'Bridge Engineering: Innovative Design and Construction Techniques',
        url: '/blog/bridge-engineering-innovative-design',
        description:
          'From cable-stayed to suspension bridges: advanced design philosophies, material innovations, construction methodologies, load analysis, and future trends in modern bridge engineering technology.',
      },
      {
        title: 'Geotechnical Engineering: Soil-Structure Interaction Analysis',
        url: '/blog/geotechnical-soil-structure-interaction',
        description:
          'Understanding soil behavior under structural loads. Master foundation design, settlement analysis, bearing capacity calculations, soil improvement techniques, and geotechnical investigation methods.',
      },
      {
        title: 'BIM Implementation: Building Information Modeling Excellence',
        url: '/blog/bim-building-information-modeling',
        description:
          'Complete BIM implementation guide for construction projects. Learn 3D modeling, clash detection, quantity takeoffs, collaborative workflows, and project lifecycle management using Building Information Modeling.',
      },
      {
        title: 'Transportation Engineering: Modern Highway Design Standards',
        url: '/blog/transportation-highway-design-standards',
        description:
          'Current highway design standards and innovations. Master geometric design, traffic flow analysis, safety considerations, sustainable transportation solutions, and urban/rural highway engineering principles.',
      },
      {
        title: 'Water Resources Engineering: Sustainable Water Management',
        url: '/blog/water-resources-sustainable-management',
        description:
          'Comprehensive water resource management approaches. Learn watershed planning, flood control, groundwater management, sustainable urban drainage systems (SUDS), and water conservation engineering.',
      },
      {
        title: 'Construction Technology: Drones, Robotics, and Automation',
        url: '/blog/construction-technology-drones-robotics',
        description:
          'The future of construction technology. Explore drone surveying, robotic construction equipment, 3D printing, automated quality control systems, and emerging technologies transforming the construction industry.',
      },
      {
        title: 'Environmental Engineering: Remediation and Restoration Techniques',
        url: '/blog/environmental-engineering-remediation',
        description:
          'Advanced environmental remediation techniques. Learn contaminated site cleanup, wetland restoration, erosion control, ecosystem restoration, and sustainable land development practices.',
      },
      {
        title: 'Concrete Technology: Advanced Mix Design and Quality Control',
        url: '/blog/concrete-technology-advanced-mix-design',
        description:
          'Master advanced concrete mix design and quality control. Learn about high-performance concrete, self-compacting concrete, fiber-reinforced concrete, durability testing, and modern concrete construction techniques.',
      },
      {
        title: 'Steel Structure Design: Modern Analysis and Construction Methods',
        url: '/blog/steel-structure-design-modern-analysis',
        description:
          'Comprehensive steel structure design guide. Cover connection design, stability analysis, seismic design, fire protection, fabrication methods, and erection techniques for steel construction projects.',
      },
      {
        title: 'Project Management: Lean Construction and Agile Methodologies',
        url: '/blog/project-management-lean-construction',
        description:
          'Modern project management in construction. Learn lean construction principles, agile methodologies, value stream mapping, waste reduction, collaborative delivery, and efficient project execution strategies.',
      },
    ],
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  },
]

export const getResourcesByCategory = (category: string) => {
  return resources.filter((resource) => resource.category === category)
}

export const getResourcesByRegion = (region: string) => {
  return resources.filter((resource) => resource.region === region)
}

export const getResourceBySlug = (slug: string) => {
  return resources.find((resource) => resource.slug === slug)
}

export const getCategoryCounts = () => {
  const counts: Record<string, number> = {}
  resources.forEach((resource) => {
    counts[resource.category] = (counts[resource.category] || 0) + 1
  })
  return counts
}

export const getRegionCounts = () => {
  const counts: Record<string, number> = {}
  resources.forEach((resource) => {
    counts[resource.region] = (counts[resource.region] || 0) + 1
  })
  return counts
}
