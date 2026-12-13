import axtraBanner from '../assets/projects/axtra-banner.png'
import axtraInventory from '../assets/projects/axtra-inventory.png'
import axtraMenu from '../assets/projects/axtra-menu.png'
import axtraPos from '../assets/projects/axtra-pos.png'
import axtraReports from '../assets/projects/axtra-reports.png'
import energyBattery from '../assets/projects/energy-battery.webp'
import energyEv from '../assets/projects/energy-ev.webp'
import energyHome from '../assets/projects/energy-home.webp'
import energyInsights from '../assets/projects/energy-insights.webp'
import energyWeather from '../assets/projects/energy-weather.webp'
import eticketCover from '../assets/projects/eticket-cover.webp'
import goldShopCover from '../assets/projects/gold-shop-cover.webp'
import hotelCover from '../assets/projects/hotel-cover.webp'
import logisticsActive from '../assets/projects/logistics-active.webp'
import logisticsCover from '../assets/projects/logistics-cover.webp'
import logisticsProof from '../assets/projects/logistics-proof.webp'
import logisticsQueue from '../assets/projects/logistics-queue.webp'
import museumCover from '../assets/projects/museum-cover.webp'
import ponsaryayCover from '../assets/projects/ponsaryay-cover.webp'

export type ProjectLink = { label: string; href: string }
export type ProjectImage = { src: string; alt: string }

/** Featured projects with their own case study page. */
export type CaseStudy = {
  slug: string
  title: string
  category: string
  year?: string
  role: string
  /** Who I worked with. */
  team: string
  /** Leave out when it isn't known. */
  duration?: string
  summary: string
  /** The problem, in a few short paragraphs. */
  challenge: string[]
  /** What I was responsible for. */
  responsibilities: string[]
  /** How the work was done, step by step. */
  process: { title: string; text: string }[]
  /** Design choices worth explaining, shown after the process. */
  decisions?: { title: string; text: string }[]
  /** Results: only what actually happened, no invented metrics. */
  outcome: string[]
  platforms: string[]
  tags: string[]
  links: ProjectLink[]
  /** A line under the links, e.g. how to get into a demo. */
  linkNote?: string
  cover: ProjectImage
  /** Crop the home page card from the top left, for wide dashboards whose logo and menu sit there. */
  coverFromTopLeft?: boolean
  images: ProjectImage[]
  /** 1 = full-width screens (wide dashboards), 2 = two-up grid (default). */
  galleryColumns?: 1 | 2
}

/** Smaller projects shown as cards; their details open in a modal instead of a page. */
export type OtherProject = {
  slug: string
  title: string
  category: string
  role: string
  summary: string
  description: string[]
  highlights: string[]
  platforms: string[]
  tags: string[]
  /** Leave undefined to show a placeholder. */
  cover?: string
  coverAlt?: string
  links: ProjectLink[]
  /** A line under the links, e.g. how to get into a demo. */
  linkNote?: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'axtra-pos',
    title: 'Axtra POS',
    category: 'Point of Sale · Restaurants',
    year: '2023 – 2025',
    role: 'Lead Designer & Frontend Dev',
    team: 'PO, PM, full-stack developers and the operations team',
    duration: '1+ year, start to finish',
    summary:
      'A cross-platform POS for restaurants: one product that had to work on web, desktop, tablet and phone. It is now in use at 10+ restaurants in Yangon.',
    challenge: [
      "Axtra POS runs a restaurant's daily work: taking orders, managing menus, inventory and reports. It had to work on every screen the business uses: web, desktop, tablets and phones.",
      'The biggest challenge was responsive design across the whole product. Every screen had to be checked and fixed for four very different screen sizes, while the product kept growing over more than a year of development.',
    ],
    responsibilities: [
      'UI/UX design for the POS and merchant screens, from low- to high-fidelity wireframes',
      'Repeated usability testing on the POS',
      'Responsive design across web, desktop, tablet and phone: checking every screen and fixing layouts directly in the codebase with CSS',
      "Animated icons, graphics and the product's landing pages",
      'Working day to day with the PO, PM, full-stack developers and the operations team',
    ],
    process: [
      {
        title: 'Work with operations, not just product',
        text: 'Besides the PO and PM, I worked closely with the operations team, so design decisions reflected how the POS is actually used day to day.',
      },
      {
        title: 'Build alongside engineering',
        text: 'Aligned priorities with the PO and PM, and worked next to the full-stack developers as features were built, instead of handing designs over a wall.',
      },
      {
        title: 'Wireframe first, then refine in the code',
        text: 'Flows were worked out in low- to high-fidelity wireframes. Once a flow was agreed, I wrote HTML, CSS and JavaScript templates for the web and fixed React Native screens, so the team could review working screens on every device instead of a written spec.',
      },
      {
        title: 'Test the product, on every screen size',
        text: 'Ran usability tests on the POS throughout the project. I also checked each screen on web, desktop, tablet and phone, and fixed layout and breakpoint issues until the experience held up on all of them.',
      },
      {
        title: 'Polish the details',
        text: 'Added animated icons, graphics and landing pages to give the product a finished, consistent look.',
      },
    ],
    outcome: [
      'Delivered after more than a year of work, from start to finish',
      'Now in use at 10+ restaurants in Yangon',
      'One consistent product across web, desktop, tablet and phone',
    ],
    platforms: ['Web', 'Desktop', 'Tablet', 'Mobile'],
    tags: ['POS', 'Responsive design', 'CSS', 'Cross-platform', 'Animated icons'],
    links: [],
    cover: {
      src: axtraBanner,
      alt: 'Axtra, the ultimate platform app for merchants, shown on desktop, laptop, tablet and phone',
    },
    images: [
      { src: axtraPos, alt: 'POS screen with takeaway, dine-in and delivery modes, a menu grid and the order items panel' },
      { src: axtraMenu, alt: 'Menu management with a product list grouped by category and bulk upload actions' },
      { src: axtraInventory, alt: 'Inventory hub with suppliers, purchase orders, goods received and stock adjustment' },
      { src: axtraReports, alt: 'Reports hub with sales, wallet, tax, EOD and hourly reports' },
    ],
    galleryColumns: 1,
  },
  {
    slug: 'delivery-warehouse-logistics',
    title: 'Delivery & Warehouse Logistics',
    category: 'Logistics · Enterprise',
    role: 'Lead Designer & Frontend Dev',
    team: 'Stakeholders, product owners and the PM',
    summary:
      'An admin panel for warehouses and a mobile app for delivery partners, taken from user flows to working React prototypes that stakeholders could click through.',
    challenge: [
      'One delivery passes through many hands. A package can be collected from a shop, moved between warehouses, and carried to a customer by a rider or an in-house driver.',
      'Two groups needed very different tools. Operations staff have to see the whole day at once and step in where work piles up. Delivery partners have to know one thing on a phone: what to do next.',
    ],
    responsibilities: [
      'User flows and user journeys, drawn from scratch',
      'Low- to high-fidelity wireframes and UI for the web admin panel and the mobile app',
      'Working React prototypes of both',
      'Design reviews with stakeholders, product owners and the PM',
      'Checking the end-to-end flow in the web and Android apps, not only in the prototype',
    ],
    process: [
      {
        title: 'Map the people and the journey',
        text: 'I followed the six-step design thinking process from Nielsen Norman Group: empathize, define, ideate, prototype, test and implement. It started with user flows and journeys for each role, drawn from scratch.',
      },
      {
        title: 'Agree the flow in wireframes',
        text: 'Wireframes went from low to high fidelity, so stakeholders, product owners and the PM could discuss the steps before the visual design was settled.',
      },
      {
        title: 'Make it work in React',
        text: 'I built the screens as a working prototype with routes, maps, statuses and confirmations. People could try a full pickup and delivery instead of imagining it from static screens.',
      },
      {
        title: 'Review it, then check it end to end',
        text: 'I reviewed the prototypes with stakeholders, product owners and the PM. Testing did not stop there: I also checked the whole flow in the web and Android apps.',
      },
    ],
    decisions: [
      {
        title: 'Show the next job first',
        text: 'Pickups are sorted by the nearest one, and can be filtered by township. A colour and an icon separate shops, warehouses and customers.',
      },
      {
        title: 'One job at a time',
        text: 'While a pickup or delivery is in progress, the buttons on every other card are locked and say why. Starting a trip also asks for confirmation.',
      },
      {
        title: 'Check before you carry',
        text: 'After scanning at the pickup point, the app lists every package with its weight and size, and asks the delivery partner to compare them before accepting.',
      },
      {
        title: 'Proof that fits the receiver',
        text: 'Shops and warehouses scan a QR code to confirm a delivery. Customers are not asked to scan anything: the delivery partner takes a photo of the packages instead.',
      },
    ],
    outcome: [
      'One shared flow for shops, warehouses and customers',
      'Working React prototypes for web and mobile',
      'Delivery partner prototype live online',
    ],
    platforms: ['Web', 'Mobile'],
    tags: ['Logistics', 'User flows', 'Wireframes', 'React prototype', 'Design thinking'],
    links: [{ label: 'Open mobile prototype', href: 'https://myathtookhine.github.io/delivery-partner-prototype/' }],
    linkNote: 'The demo sign-in details are shown on its first screen. All names and numbers in it are sample data.',
    cover: {
      src: logisticsCover,
      alt: 'Logistics admin panel with the analytics overview, warehouse activity and assigned tasks',
    },
    coverFromTopLeft: true,
    images: [
      { src: logisticsQueue, alt: 'Finding the next job: pickup requests sorted by distance, then the route and package list' },
      { src: logisticsActive, alt: 'A pickup in progress, and the package check before accepting it' },
      { src: logisticsProof, alt: 'Two kinds of delivery proof: a photo for customers, a QR code for shops and warehouses' },
    ],
    galleryColumns: 1,
  },
  {
    slug: 'smart-energy-management',
    title: 'Smart Energy Management',
    category: 'Client project · AI-assisted redesign',
    role: 'Product Designer & Frontend',
    team: 'My manager and me at OMS, working directly with the client',
    duration: '2 weeks',
    summary:
      'A full redesign of a home energy app that brings solar, grid, battery and EV charging into one place. Delivered in 2 weeks with AI-assisted prototyping, and accepted by the client.',
    challenge: [
      'The client needed their whole smart electricity app redesigned: a mobile app for homeowners to monitor and control solar, grid, battery and EV charging.',
      'A PRD covered the core requirements, but parts of the experience were not defined yet, and the timeline was just two weeks.',
    ],
    responsibilities: [
      'Redesigned the entire app with my manager, working directly with the client',
      'Designed new user flows where the PRD left room: weather and storm mode, EV control and battery configuration',
      'Created the animated energy-flow lines on the home screen, with 3 modes to choose from',
      'Built the interactive prototype with AI tools (Antigravity and Gemini), including the animations and the OpenWeather API integration',
      'Created the home screen graphics with Gemini image generation and flat illustrations in Figma',
    ],
    process: [
      {
        title: 'Start from the PRD',
        text: "Turned the PRD's requirements into the screens and flows for the core of the app.",
      },
      {
        title: 'Fill the gaps with my own flows',
        text: 'Designed the flows the PRD did not cover: live weather from the OpenWeather API with a StormReady mode, EV charging control, and battery configuration.',
      },
      {
        title: 'Prototype at AI speed',
        text: 'Used Antigravity and Gemini as prototyping partners to build working screens, animations and the OpenWeather API integration quickly. The client could react to a working prototype instead of static mockups.',
      },
      {
        title: 'Make the data feel alive',
        text: 'Created the home screen graphics with Gemini image generation and flat illustrations in Figma, then animated the energy-flow lines between solar, grid, battery, EV and the home with CSS, in 3 display modes to choose from.',
      },
      {
        title: 'Review with the client',
        text: 'Kept the client in the loop throughout and refined the design through regular check-ins until they accepted it.',
      },
    ],
    outcome: [
      'Whole app redesigned in 2 weeks',
      'Design accepted by the client',
      'Interactive prototype live online',
    ],
    platforms: ['Mobile'],
    tags: ['AI-assisted design', 'Antigravity', 'Gemini', 'Figma', 'CSS animation', 'OpenWeather API'],
    links: [{ label: 'View live demo', href: 'https://myathtookhine.github.io/smart-electricity-clean/' }],
    cover: {
      src: energyHome,
      alt: 'The three home views to choose from, flat, isometric and classic, each with live solar, grid, EV and battery use',
    },
    images: [
      { src: energyInsights, alt: 'Insights: energy flow through the day, then an overview and a summary report by day, week, month and year' },
      { src: energyBattery, alt: 'Battery settings: charging on a schedule, and keeping part of the battery in reserve' },
      { src: energyEv, alt: 'EV charging: the current mode, and the three modes to choose from' },
      { src: energyWeather, alt: 'Weather for the chosen place, and StormReady mode watching for storms' },
    ],
    galleryColumns: 1,
  },
]

export const otherProjects: OtherProject[] = [
  {
    slug: 'museum-management',
    title: 'Museum Management System',
    category: 'Culture · Admin & Visitor App',
    role: 'Product Designer',
    summary:
      "An admin platform for managing a museum's collection and exhibitions, with a visitor app that reads artifact stories aloud in multiple languages.",
    description: [
      "The Museum Management System brings a museum's collection, exhibitions and visitor experience into one management system. Staff organize artifacts by category, build exhibitions from them, and keep every artifact's story up to date in one place.",
      "The same content powers a visitor app. Each artifact's description is available in multiple languages, and visitors can choose a voice to have it read aloud as they walk through the galleries, which makes the museum more accessible to international guests and people who prefer listening to reading.",
    ],
    highlights: [
      'Dashboard with an overview of the collection, exhibitions and visitor activity',
      'Categories for organizing the collection',
      'Artifact records with full details and descriptions in multiple languages',
      'Voice narration: multiple voices read each artifact description aloud for visitors',
      'Exhibition management for curating artifacts into shows',
      'A companion visitor app for exploring artifacts and listening to their stories',
    ],
    platforms: ['Web', 'Mobile'],
    tags: ['Museum', 'Multilingual', 'Voice / audio', 'Admin console'],
    cover: museumCover,
    coverAlt: 'Museum Admin sign-in screen with a gallery photo and the Management System title',
    links: [{ label: 'Admin demo', href: 'https://finch-timer-35080468.figma.site/' }],
    linkNote: 'The demo opens on the admin sign-in screen. Public access is not set up yet.',
  },
  {
    slug: 'ponsaryay',
    title: 'PonSarYay',
    category: 'Open-source · Web App',
    role: 'Creator & Developer',
    summary: 'An open-source text-on-image web editor with regional font support, used by 200+ people since February 2026.',
    description: [
      'PonSarYay (ပုံစာရေး) is a free, open-source web editor for adding Burmese and English text to images. Myanmar fonts are often hard to find and install, so the editor bundles a curated font library that works right in the browser.',
      'I designed and built it end to end. 200+ people have used it since February 2026. GA4 shows how they move through the editor, which helps me decide what to improve next.',
    ],
    highlights: [
      'Font library of 42 fonts with search and Myanmar / English filters',
      'Text controls for font size, line height and color, with preset swatches',
      'Undo, redo, duplicate and crop tools on the canvas',
      'Export as PNG or JPEG at 1x, 2x or 3x resolution, then download, copy or share',
      'Burmese-first interface with an English toggle and dark mode',
    ],
    platforms: ['Web'],
    tags: ['Open source', 'Myanmar typography', 'GA4', 'React'],
    cover: ponsaryayCover,
    coverAlt: 'PonSarYay editor with the font library, image upload canvas and text settings panel',
    links: [{ label: 'Live site', href: 'https://ponsaryay.infiniteframe.online' }],
  },
  {
    slug: 'hotel-booking-system',
    title: 'Hotel Booking System',
    category: 'Customer & Owner Platform',
    role: 'Senior UI/UX Designer',
    summary:
      'A booking platform for travelers, with management tools for hotel owners covering rooms, pricing and availability.',
    description: [
      'Hotel Booking System is a comprehensive platform designed to streamline the booking experience for travelers while providing hotel owners with an efficient management solution. It covers the full journey, from discovering accommodation and booking rooms to managing reservations and property operations.',
      'The design emphasizes simplicity, trust and usability. I redesigned legacy screen layouts to fix fragmented user flows, so both daily booking and guest management move forward in clear, predictable steps.',
    ],
    highlights: [
      'Branded splash screen, then skeleton loading states that keep the layout stable while content loads',
      'Hotel detail page with a photo carousel, likes and a save-for-later bookmark',
      'Room categories with thumbnails and prices in Kyats, plus a "See all" list',
      'A persistent "Book a Room" call to action on every hotel screen',
    ],
    platforms: ['iOS', 'Android'],
    tags: ['Hospitality', 'Booking', 'Figma', 'Mobile'],
    cover: hotelCover,
    coverAlt: 'Three hotel app screens: splash, skeleton loading and a hotel detail page with room categories',
    links: [],
  },
  {
    slug: 'e-ticket-management',
    title: 'E-ticket Management System',
    category: 'Ticketing · Admin Console',
    role: 'Product Designer & Frontend',
    summary:
      'One admin console for bus, train, flight and event ticketing: issue tickets, watch seat availability, and check in travellers in real time.',
    description: [
      'An e-ticket management console that runs Bus, Train, Flight and Event operations from a single place. Operators issue tickets, watch availability and check in travellers in real time, while a companion visitor app handles public bookings.',
      'Each service has its own management area, but they share one design language. The operations dashboard compares revenue and volume across services at a glance, so teams can spot which one needs attention.',
    ],
    highlights: [
      'Operations dashboard with total revenue, tickets sold, 7-day sales and published events',
      'Per-service cards for Bus, Train, Flight and Events showing revenue, seats sold and share of volume',
      'Intercity bus seat plans, rail coach seat maps and flight cabin class selection',
      'Management for vehicles, cities and gates, stations, routes, bookings and ticket ledgers',
      'Issued-tickets-per-day chart, booking status overview, dark mode and a language switcher',
    ],
    platforms: ['Web'],
    tags: ['Ticketing', 'Admin console', 'Data visualization', 'Dark mode'],
    cover: eticketCover,
    coverAlt: 'Operations dashboard with revenue and ticket sales for bus, train, flight and events',
    links: [],
  },
  {
    slug: 'gold-shop-management',
    title: 'Gold Shop Management',
    category: 'Retail · Dashboard',
    role: 'UI/UX Designer',
    summary: 'A management dashboard for gold shops with live gold prices, sales overviews and inventory.',
    description: [
      "A back-office and POS system for a gold shop (Venus Gold Palace). Gold prices change every day, so today's price per gram for each purity sits front and center, where staff check it before every sale.",
      "Around the price board, the system covers the shop's daily work: categories, products, display trays, goldsmiths, sales, buying back gold and general usage.",
    ],
    highlights: [
      'Gold price board per gram for 18K, 20K, 22K, 23K and 24K, with edit and price-history actions',
      'Sales overview chart with week, month and year views',
      'Modules for categories, products, trays, goldsmiths, sales, buyings and general usage',
      'A built-in POS for the counter, reachable from the top navigation',
    ],
    platforms: ['Web'],
    tags: ['Retail', 'POS', 'Dashboard'],
    cover: goldShopCover,
    coverAlt: 'Gold shop dashboard with gold prices per gram by purity and a monthly sales chart',
    links: [],
  },
]
