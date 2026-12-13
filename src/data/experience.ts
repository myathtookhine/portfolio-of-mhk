export type Experience = {
  role: string
  company: string
  period: string
  points: string[]
}

export const experience: Experience[] = [
  {
    role: 'Freelance Product Designer',
    company: 'Self-employed',
    period: '2026 – Present',
    points: [
      'Created PonSarYay, my own open-source text-on-image web editor with Burmese font integrations. 200+ people have used it since February 2026.',
      'Designed a Museum Management System: dashboard, categories, artifact details with multilingual descriptions and voice narration, exhibitions, and a visitor app.',
      'Designed a Gold Shop Management system with a daily gold price board by purity, sales overviews, and a built-in POS.',
      'Designed an E-ticket Management System that runs bus, train, flight and event ticketing from a single operations dashboard.',
    ],
  },
  {
    role: 'Lead Designer & Frontend Dev',
    company: 'Online Merchant Solutions Co. Ltd.',
    period: '2023 – 2025',
    points: [
      'Took Delivery & Warehouse Logistics web and mobile apps from user flows to working React prototypes, and reviewed them with stakeholders, product owners and the PM.',
      'Spearheaded cross-platform UI/UX (Web, Tablet, iOS/Android) for merchant POS and consumer-facing apps for Axtra POS, from wireframes to usability testing.',
      'Redesigned a smart energy app in 2 weeks with my manager, working directly with the client.',
    ],
  },
  {
    role: 'Senior UI/UX Designer',
    company: 'Online Merchant Solutions Co. Ltd.',
    period: '2020 – 2023',
    points: [
      'Designed interactive Figma prototypes for an on-demand rider app, mapping intuitive edge-case journeys to prioritize driver focus and safety.',
      'Redesigned legacy Figma screen layouts to resolve fragmented user flows, optimizing task progression across daily booking and guest management systems.',
      'Established and maintained a centralized Design System and UI Kit, streamlining collaboration between the product team and developers to ensure design consistency.',
      'Transitioned frontend tech stacks from Bootstrap to Tailwind CSS.',
    ],
  },
  {
    role: 'Web & Graphic Designer',
    company: 'Narigo Travel and Tour Co. Ltd.',
    period: '2016 – 2019',
    points: [
      'Built responsive, cross-platform webpages from scratch using HTML, CSS, JavaScript, and jQuery.',
      'Designed high-quality logos, custom iconography, banners, and vector illustrations utilizing Adobe Illustrator.',
    ],
  },
]
