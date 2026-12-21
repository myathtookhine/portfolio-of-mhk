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
import type { Text } from '../i18n'
import museumCover from '../assets/projects/museum-cover.webp'
import ponsaryayCover from '../assets/projects/ponsaryay-cover.webp'

export type ProjectLink = { label: Text; href: string }
export type ProjectImage = { src: string; alt: Text }

/** Featured projects with their own case study page. */
export type CaseStudy = {
  slug: string
  title: string
  category: Text
  year?: string
  role: Text
  /** Who I worked with. */
  team: Text
  /** Leave out when it isn't known. */
  duration?: Text
  summary: Text
  /** The problem, in a few short paragraphs. */
  challenge: Text[]
  /** What I was responsible for. */
  responsibilities: Text[]
  /** How the work was done, step by step. */
  process: { title: Text; text: Text }[]
  /** Design choices worth explaining, shown after the process. */
  decisions?: { title: Text; text: Text }[]
  /** Results: only what actually happened, no invented metrics. */
  outcome: Text[]
  platforms: string[]
  tags: string[]
  links: ProjectLink[]
  /** A line under the links, e.g. how to get into a demo. */
  linkNote?: Text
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
  category: Text
  role: Text
  summary: Text
  description: Text[]
  highlights: Text[]
  platforms: string[]
  tags: string[]
  /** Leave undefined to show a placeholder. */
  cover?: string
  coverAlt?: Text
  links: ProjectLink[]
  /** A line under the links, e.g. how to get into a demo. */
  linkNote?: Text
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'axtra-pos',
    title: 'Axtra POS',
    category: {
      en: 'Point of Sale · Restaurants',
      my: 'POS · စားသောက်ဆိုင်များ',
      th: 'POS · ร้านอาหาร',
    },
    year: '2023 – 2025',
    role: {
      en: 'Lead Designer & Frontend Dev',
      my: 'Lead Designer & Frontend Dev',
      th: 'Lead Designer & Frontend Dev',
    },
    team: {
      en: 'PO, PM, full-stack developers and the operations team',
      my: 'PO, PM, Full-stack Developer များနှင့် Operations အဖွဲ့',
      th: 'PO, PM, นักพัฒนา Full-stack และทีมปฏิบัติการ',
    },
    duration: {
      en: '1+ year, start to finish',
      my: '၁ နှစ်ကျော် (အစအဆုံး)',
      th: 'มากกว่า 1 ปี ตั้งแต่เริ่มจนจบ',
    },
    summary: {
      en: 'A cross-platform POS for restaurants: one product that had to work on web, desktop, tablet and phone. It is now in use at 10+ restaurants in Yangon.',
      my: 'စားသောက်ဆိုင်များအတွက် Cross-platform POS စနစ် — Web, Desktop, Tablet နဲ့ Phone အားလုံးပေါ်မှာ အလုပ်လုပ်ရပြီး လက်ရှိ ရန်ကုန်က စားသောက်ဆိုင် ၁၀ ဆိုင်ကျော်မှာ အသုံးပြုနေပါတယ်။',
      th: 'ระบบ POS ข้ามแพลตฟอร์มสำหรับร้านอาหาร ที่ต้องใช้งานได้ทั้งบนเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ ปัจจุบันใช้งานจริงกว่า 10 ร้านในย่างกุ้ง',
    },
    challenge: [
      {
        en: "Axtra POS runs a restaurant's daily work: taking orders, managing menus, inventory and reports. It had to work on every screen the business uses: web, desktop, tablets and phones.",
        my: 'Axtra POS က စားသောက်ဆိုင်ရဲ့ နေ့စဉ်လုပ်ငန်းတွေ (အော်ဒါယူခြင်း၊ Menu စီမံခြင်း၊ Inventory နဲ့ Report များ) ကို လုပ်ဆောင်ပေးပါတယ်။ လုပ်ငန်းသုံး Screen အမျိုးမျိုး (Web, Desktop, Tablet, Phone) ပေါ်မှာ ကောင်းကောင်းအလုပ်လုပ်ရပါတယ်။',
        th: 'Axtra POS ดูแลงานประจำวันของร้านอาหาร ทั้งการรับออเดอร์ จัดการเมนู สต็อก และรายงาน โดยต้องใช้งานได้ดีบนทุกหน้าจอ ทั้งเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ',
      },
      {
        en: 'The biggest challenge was responsive design across the whole product. Every screen had to be checked and fixed for four very different screen sizes, while the product kept growing over more than a year of development.',
        my: 'အကြီးမားဆုံး စိန်ခေါ်မှုက Product တစ်ခုလုံးရဲ့ Responsive Design ပါ။ ၁ နှစ်ကျော် ဖွံ့ဖြိုးလာတဲ့တစ်လျှောက် Screen အသစ်တွေ တိုးလာတာနဲ့အမျှ မတူညီတဲ့ Screen size ၄ မျိုးလုံးအတွက် စစ်ဆေးပြင်ဆင်ခဲ့ရပါတယ်။',
        th: 'ความท้าทายหลักคือ Responsive Design ของทั้งผลิตภัณฑ์ ทุกหน้าจอต้องถูกตรวจและปรับแก้ให้รองรับขนาดหน้าจอที่แตกต่างกัน 4 แบบ ขณะที่ระบบขยายตัวต่อเนื่องกว่าหนึ่งปี',
      },
    ],
    responsibilities: [
      {
        en: 'UI/UX design for the POS and merchant screens, from low- to high-fidelity wireframes',
        my: 'POS နဲ့ Merchant Screen တွေအတွက် Low- မှ High-fidelity Wireframe အထိ UI/UX ဒီဇိုင်းဆွဲခြင်း',
        th: 'ออกแบบ UI/UX สำหรับหน้าจอ POS และร้านค้า ตั้งแต่ Wireframe ระดับต้นจนถึงระดับสมบูรณ์',
      },
      {
        en: 'Repeated usability testing on the POS',
        my: 'POS ပေါ်မှာ အကြိမ်ကြိမ် Usability Testing ပြုလုပ်ခြင်း',
        th: 'ทำ Usability Testing กับระบบ POS อย่างต่อเนื่อง',
      },
      {
        en: 'Responsive design across web, desktop, tablet and phone: checking every screen and fixing layouts directly in the codebase with CSS',
        my: 'Web, Desktop, Tablet နဲ့ Phone တွေအတွက် Screen တိုင်းကို စစ်ဆေးပြီး Codebase ထဲမှာ CSS နဲ့ တိုက်ရိုက် Layout ပြင်ဆင်ခြင်း',
        th: 'ตรวจและแก้ Responsive Layout ทุกหน้าจอสำหรับเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ ด้วย CSS ในโค้ดโดยตรง',
      },
      {
        en: "Animated icons, graphics and the product's landing pages",
        my: 'Animated Icon တွေ၊ Graphic တွေနဲ့ Product Landing Page တွေ ဖန်တီးခြင်း',
        th: 'สร้างไอคอนเคลื่อนไหว กราฟิก และหน้า Landing Page ของผลิตภัณฑ์',
      },
      {
        en: 'Working day to day with the PO, PM, full-stack developers and the operations team',
        my: 'PO, PM, Full-stack Developer များနဲ့ Operations အဖွဲ့တို့နှင့် နေ့စဉ် ပူးပေါင်းဆောင်ရွက်ခြင်း',
        th: 'ทำงานร่วมกับ PO, PM, นักพัฒนา Full-stack และทีมปฏิบัติการเป็นประจำทุกวัน',
      },
    ],
    process: [
      {
        title: {
          en: 'Work with operations, not just product',
          my: 'Product အဖွဲ့တင်မက Operations အဖွဲ့နဲ့ပါ လက်တွဲလုပ်ခြင်း',
          th: 'ทำงานกับทีมปฏิบัติการ ไม่ใช่แค่ทีมผลิตภัณฑ์',
        },
        text: {
          en: 'Besides the PO and PM, I worked closely with the operations team, so design decisions reflected how the POS is actually used day to day.',
          my: 'PO နဲ့ PM အပြင် Operations အဖွဲ့နဲ့ပါ နီးနီးကပ်ကပ် လုပ်ခဲ့လို့ ဒီဇိုင်းဆုံးဖြတ်ချက်တွေက နေ့စဉ်တကယ်သုံးနေပုံနဲ့ တစ်ထပ်တည်း ကိုက်ညီခဲ့ပါတယ်။',
          th: 'ทำงานใกล้ชิดกับทั้ง PO, PM และทีมปฏิบัติการ เพื่อให้การตัดสินใจด้านดีไซน์สะท้อนการใช้งานจริงในร้านอาหารแต่ละวัน',
        },
      },
      {
        title: {
          en: 'Build alongside engineering',
          my: 'Engineering အဖွဲ့နဲ့ အတူတကွ တည်ဆောက်ခြင်း',
          th: 'พัฒนาไปพร้อมกับทีมวิศวกร',
        },
        text: {
          en: 'Aligned priorities with the PO and PM, and worked next to the full-stack developers as features were built, instead of handing designs over a wall.',
          my: 'ဒီဇိုင်းပြီးရင် လွှဲပေးလိုက်တာမျိုး မလုပ်ဘဲ PO/PM နဲ့ ဦးစားပေးအဆင့်ညှိပြီး Full-stack Developer တွေနဲ့ အတူတူ လက်တွေ့တည်ဆောက်ခဲ့ပါတယ်။',
          th: 'จัดลำดับความสำคัญร่วมกับ PO และ PM และทำงานข้าง ๆ นักพัฒนาขณะสร้างฟีเจอร์ แทนการส่งมอบไฟล์แล้วจบไป',
        },
      },
      {
        title: {
          en: 'Wireframe first, then refine in the code',
          my: 'Wireframe အရင်ဆွဲပြီး Code ထဲမှာ ပြန်ညှိခြင်း',
          th: 'เริ่มจาก Wireframe แล้วปรับละเอียดในโค้ด',
        },
        text: {
          en: 'Flows were worked out in low- to high-fidelity wireframes. Once a flow was agreed, I wrote HTML, CSS and JavaScript templates for the web and fixed React Native screens, so the team could review working screens on every device instead of a written spec.',
          my: 'Flow တွေကို Wireframe မှာ သေချာညှိပြီးတာနဲ့ Web အတွက် HTML/CSS/JS Template ရေး၊ React Native Screen တွေကို ပြင်ပေးခဲ့လို့ အဖွဲ့က စာရွက် Spec အစား တကယ်အလုပ်လုပ်တဲ့ Screen တွေကို စက်တိုင်းမှာ စစ်ဆေးနိုင်ခဲ့ပါတယ်။',
          th: 'วางโครงสร้างด้วย Wireframe เมื่อสรุปโฟลว์แล้วจึงเขียนเทมเพลต HTML/CSS/JS และปรับแก้หน้าจอ React Native เพื่อให้ทีมตรวจงานบนอุปกรณ์จริงได้',
        },
      },
      {
        title: {
          en: 'Test the product, on every screen size',
          my: 'Screen size တိုင်းပေါ်မှာ စမ်းသပ်စစ်ဆေးခြင်း',
          th: 'ทดสอบผลิตภัณฑ์บนทุกขนาดหน้าจอ',
        },
        text: {
          en: 'Ran usability tests on the POS throughout the project. I also checked each screen on web, desktop, tablet and phone, and fixed layout and breakpoint issues until the experience held up on all of them.',
          my: 'Project တစ်လျှောက် Usability Test တွေ လုပ်ခဲ့သလို Web, Desktop, Tablet နဲ့ Phone တိုင်းမှာ Layout နဲ့ Breakpoint ပြဿနာတွေကို အဆင်ပြေတဲ့အထိ ပြင်ဆင်ခဲ့ပါတယ်။',
          th: 'ทำ Usability Test ตลอดโครงการ พร้อมตรวจทุกหน้าจอบนเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ จนปัญหา Layout และ Breakpoint หมดไป',
        },
      },
      {
        title: {
          en: 'Polish the details',
          my: 'အသေးစိတ်အချက်အလက်တွေကို အချောသတ်ခြင်း',
          th: 'เก็บรายละเอียดให้สมบูรณ์',
        },
        text: {
          en: 'Added animated icons, graphics and landing pages to give the product a finished, consistent look.',
          my: 'Animated Icon တွေ၊ Graphic တွေနဲ့ Landing Page တွေ ထည့်ပြီး Product တစ်ခုလုံး သေသပ်တစ်ပြေးညီ ဖြစ်အောင် အချောသတ်ခဲ့ပါတယ်။',
          th: 'เพิ่มไอคอนเคลื่อนไหว กราฟิก และหน้า Landing Page เพื่อให้ผลิตภัณฑ์ดูสมบูรณ์และสอดคล้องกันทั้งระบบ',
        },
      },
    ],
    outcome: [
      {
        en: 'Delivered after more than a year of work, from start to finish',
        my: '၁ နှစ်ကျော် အစအဆုံး တာဝန်ယူပြီး လွှဲပြောင်းပေးနိုင်ခဲ့',
        th: 'ส่งมอบครบสมบูรณ์หลังพัฒนาต่อเนื่องมากกว่า 1 ปี',
      },
      {
        en: 'Now in use at 10+ restaurants in Yangon',
        my: 'ရန်ကုန်က စားသောက်ဆိုင် ၁၀ ဆိုင်ကျော်မှာ လက်ရှိအသုံးပြုနေ',
        th: 'ใช้งานจริงกว่า 10 ร้านอาหารในย่างกุ้ง',
      },
      {
        en: 'One consistent product across web, desktop, tablet and phone',
        my: 'Web, Desktop, Tablet နဲ့ Phone အားလုံးမှာ တစ်ပြေးညီ Product တစ်ခုတည်း',
        th: 'ผลิตภัณฑ์เดียวที่สอดคล้องกันทั้งเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ',
      },
    ],
    platforms: ['Web', 'Desktop', 'Tablet', 'Mobile'],
    tags: ['POS', 'Responsive design', 'CSS', 'Cross-platform', 'Animated icons'],
    links: [],
    cover: {
      src: axtraBanner,
      alt: {
        en: 'Axtra, the ultimate platform app for merchants, shown on desktop, laptop, tablet and phone',
        my: 'Desktop, Laptop, Tablet နဲ့ Phone ပေါ်မှာ ပြသထားတဲ့ Axtra POS',
        th: 'Axtra POS แสดงผลบนเดสก์ท็อป แล็ปท็อป แท็บเล็ต และมือถือ',
      },
    },
    images: [
      {
        src: axtraPos,
        alt: {
          en: 'POS screen with takeaway, dine-in and delivery modes, a menu grid and the order items panel',
          my: 'Takeaway, Dine-in, Delivery mode များ၊ Menu Grid နဲ့ Order panel ပါဝင်တဲ့ POS screen',
          th: 'หน้าจอ POS พร้อมโหมดซื้อกลับ ทานที่ร้าน และเดลิเวอรี ตารางเมนู และรายการสั่งซื้อ',
        },
      },
      {
        src: axtraMenu,
        alt: {
          en: 'Menu management with a product list grouped by category and bulk upload actions',
          my: 'Category အလိုက်ခွဲထားတဲ့ Menu စီမံခန့်ခွဲမှုနဲ့ Bulk upload screen',
          th: 'หน้าจัดการเมนูที่จัดกลุ่มตามหมวดหมู่ พร้อมปุ่มอัปโหลดหลายรายการ',
        },
      },
      {
        src: axtraInventory,
        alt: {
          en: 'Inventory hub with suppliers, purchase orders, goods received and stock adjustment',
          my: 'Suppliers, Purchase Orders, Goods Received နဲ့ Stock Adjustment ပါတဲ့ Inventory hub',
          th: 'ศูนย์จัดการสต็อก พร้อมซัพพลายเออร์ ใบสั่งซื้อ การรับสินค้า และการปรับยอดสต็อก',
        },
      },
      {
        src: axtraReports,
        alt: {
          en: 'Reports hub with sales, wallet, tax, EOD and hourly reports',
          my: 'Sales, Wallet, Tax, EOD နဲ့ Hourly report တွေ ပါဝင်တဲ့ Reports hub',
          th: 'ศูนย์รวมรายงานยอดขาย กระเป๋าเงิน ภาษี สรุปสิ้นวัน และรายชั่วโมง',
        },
      },
    ],
    galleryColumns: 1,
  },
  {
    slug: 'delivery-warehouse-logistics',
    title: 'Delivery & Warehouse Logistics',
    category: {
      en: 'Logistics · Enterprise',
      my: 'Logistics · Enterprise',
      th: 'โลจิสติกส์ · Enterprise',
    },
    role: {
      en: 'Lead Designer & Frontend Dev',
      my: 'Lead Designer & Frontend Dev',
      th: 'Lead Designer & Frontend Dev',
    },
    team: {
      en: 'Stakeholders, product owners and the PM',
      my: 'Stakeholder များ၊ Product Owner များနှင့် PM',
      th: 'ผู้มีส่วนได้ส่วนเสีย Product Owner และ PM',
    },
    summary: {
      en: 'An admin panel for warehouses and a mobile app for delivery partners, taken from user flows to working React prototypes that stakeholders could click through.',
      my: 'Warehouse အတွက် Admin panel နဲ့ Delivery partner များအတွက် Mobile app ကို User Flow ကနေ Stakeholder တွေ ကိုယ်တိုင်နှိပ်စမ်းနိုင်တဲ့ React Prototype အထိ တည်ဆောက်ပေးခဲ့ပါတယ်။',
      th: 'แผงควบคุมสำหรับคลังสินค้าและแอปมือถือสำหรับพาร์ทเนอร์จัดส่ง พัฒนาจาก User Flow ไปจนถึง React Prototype ที่ผู้มีส่วนได้ส่วนเสียทดลองกดใช้งานจริงได้',
    },
    challenge: [
      {
        en: 'One delivery passes through many hands. A package can be collected from a shop, moved between warehouses, and carried to a customer by a rider or an in-house driver.',
        my: 'ပါဆယ်တစ်ထုပ် ပို့ဆောင်ရာမှာ ဆိုင်ကနေယူ၊ ဂိုဒေါင်အဆင့်ဆင့်ဖြတ်ပြီး rider သို့မဟုတ် driver က ဖောက်သည်ဆီ ပို့ပေးရတဲ့ အဆင့်များစွာ ပါဝင်ပါတယ်။',
        th: 'พัสดุหนึ่งชิ้นผ่านหลายขั้นตอน ตั้งแต่รับจากร้าน ส่งต่อระหว่างคลังสินค้า ไปจนถึงไรเดอร์หรือคนขับนำไปส่งให้ลูกค้า',
      },
      {
        en: 'Two groups needed very different tools. Operations staff have to see the whole day at once and step in where work piles up. Delivery partners have to know one thing on a phone: what to do next.',
        my: 'အသုံးပြုသူ ၂ ဖွဲ့ရဲ့ လိုအပ်ချက်က လုံးဝမတူပါဘူး။ Operations ဝန်ထမ်းတွေက တစ်နေ့တာလုံးကို ခြုံမြင်ပြီး အလုပ်ပုံနေတဲ့နေရာကို ဝင်ထိန်းဖို့လိုပြီး Delivery partner တွေက ဖုန်းပေါ်မှာ "နောက်ထပ် ဘာလုပ်ရမလဲ" ဆိုတာ တစ်ခုတည်းပဲ ရှင်းရှင်းသိချင်ကြပါတယ်။',
        th: 'ผู้ใช้ทั้งสองกลุ่มต้องการเครื่องมือที่ต่างกัน ทีมปฏิบัติการต้องเห็นภาพรวมทั้งวันเพื่อเข้าไปแก้ปัญหาได้ทัน ส่วนพาร์ทเนอร์จัดส่งต้องการรู้เพียงอย่างเดียวบนมือถือว่าต้องทำอะไรต่อ',
      },
    ],
    responsibilities: [
      {
        en: 'User flows and user journeys, drawn from scratch',
        my: 'User Flow နဲ့ User Journey များကို အစမှ ရေးဆွဲခြင်း',
        th: 'วาง User Flow และ User Journey ใหม่ตั้งแต่ต้น',
      },
      {
        en: 'Low- to high-fidelity wireframes and UI for the web admin panel and the mobile app',
        my: 'Web admin panel နဲ့ Mobile app အတွက် Low- မှ High-fidelity Wireframe နဲ့ UI ဒီဇိုင်းဆွဲခြင်း',
        th: 'ออกแบบ Wireframe และ UI สำหรับเว็บแอดมินและแอปมือถือ',
      },
      {
        en: 'Working React prototypes of both',
        my: '၂ ခုလုံးအတွက် အလုပ်လုပ်တဲ့ React Prototype များ တည်ဆောက်ခြင်း',
        th: 'สร้าง React Prototype ที่ใช้งานได้จริงทั้งสองระบบ',
      },
      {
        en: 'Design reviews with stakeholders, product owners and the PM',
        my: 'Stakeholder များ၊ PO နဲ့ PM တို့နှင့် Design Review ပြုလုပ်ခြင်း',
        th: 'รีวิวดีไซน์ร่วมกับผู้มีส่วนได้ส่วนเสีย Product Owner และ PM',
      },
      {
        en: 'Checking the end-to-end flow in the web and Android apps, not only in the prototype',
        my: 'Prototype တင်မက Web နဲ့ Android app အစစ်တွေမှာပါ End-to-end flow စစ်ဆေးခြင်း',
        th: 'ตรวจสอบโฟลว์แบบครบวงจรทั้งในเว็บและแอป Android จริง ไม่ใช่แค่ใน Prototype',
      },
    ],
    process: [
      {
        title: {
          en: 'Map the people and the journey',
          my: 'အသုံးပြုသူတွေနဲ့ ခရီးစဉ်ကို ရေးဆွဲခြင်း',
          th: 'วางแผนผู้ใช้และเส้นทางการใช้งาน',
        },
        text: {
          en: 'I followed the six-step design thinking process from Nielsen Norman Group: empathize, define, ideate, prototype, test and implement. It started with user flows and journeys for each role, drawn from scratch.',
          my: 'Nielsen Norman Group ရဲ့ 6-step Design Thinking လုပ်ငန်းစဉ်အတိုင်း Role တစ်ခုချင်းစီရဲ့ User Flow နဲ့ Journey တွေကို အစကနေ စတင်ရေးဆွဲခဲ့ပါတယ်။',
          th: 'ใช้กระบวนการ Design Thinking 6 ขั้นตอนของ Nielsen Norman Group โดยเริ่มจากการเขียน User Flow และ Journey ของแต่ละบทบาทตั้งแต่ต้น',
        },
      },
      {
        title: {
          en: 'Agree the flow in wireframes',
          my: 'Wireframe မှာ Flow ကို အရင်အတည်ပြုခြင်း',
          th: 'สรุปโฟลว์งานผ่าน Wireframe',
        },
        text: {
          en: 'Wireframes went from low to high fidelity, so stakeholders, product owners and the PM could discuss the steps before the visual design was settled.',
          my: 'Visual design မချခင် Stakeholder, PO နဲ့ PM တွေ လုပ်ငန်းစဉ်အဆင့်တွေကို ဆွေးနွေးနိုင်အောင် Low- မှ High-fidelity Wireframe အဆင့်ဆင့် ဆွဲခဲ့ပါတယ်။',
          th: 'ทำ Wireframe ตั้งแต่ระดับต้นจนละเอียด เพื่อให้ทีมและผู้มีส่วนได้ส่วนเสียตกลงขั้นตอนกันก่อนลงรายละเอียดหน้าตา',
        },
      },
      {
        title: {
          en: 'Make it work in React',
          my: 'React ဖြင့် တကယ်အလုပ်လုပ်အောင် တည်ဆောက်ခြင်း',
          th: 'สร้างให้ใช้งานจริงด้วย React',
        },
        text: {
          en: 'I built the screens as a working prototype with routes, maps, statuses and confirmations. People could try a full pickup and delivery instead of imagining it from static screens.',
          my: 'Route, Map, Status နဲ့ Confirmation တွေပါဝင်တဲ့ Prototype တည်ဆောက်ခဲ့လို့ Static screen ကြည့်ပြီး စိတ်ကူးကြည့်မယ့်အစား Pickup ကနေ Delivery အဆုံး လက်တွေ့စမ်းနိုင်ခဲ့ပါတယ်။',
          th: 'พัฒนาเป็น Prototype ที่มีเส้นทาง แผนที่ สถานะ และการยืนยัน ทำให้ทีมทดลองกระบวนการรับส่งจริงได้แทนการดูภาพนิ่ง',
        },
      },
      {
        title: {
          en: 'Review it, then check it end to end',
          my: 'Review လုပ်ပြီး End-to-end ပြန်စစ်ဆေးခြင်း',
          th: 'รีวิวและตรวจสอบแบบครบวงจร',
        },
        text: {
          en: 'I reviewed the prototypes with stakeholders, product owners and the PM. Testing did not stop there: I also checked the whole flow in the web and Android apps.',
          my: 'Stakeholder, PO, PM တို့နဲ့ Prototype review လုပ်ရုံတင်မက Web နဲ့ Android app အစစ်တွေမှာပါ Flow တစ်ခုလုံး ပြန်စစ်ဆေးခဲ့ပါတယ်။',
          th: 'นำ Prototype ไปรีวิวกับทีม และทดสอบซ้ำบนเว็บและแอป Android จริงจนครบทุกขั้นตอน',
        },
      },
    ],
    decisions: [
      {
        title: {
          en: 'Show the next job first',
          my: 'နောက်လုပ်ရမယ့် အလုပ်ကို ထိပ်ဆုံးမှာ ပြခြင်း',
          th: 'แสดงงานถัดไปไว้บนสุด',
        },
        text: {
          en: 'Pickups are sorted by the nearest one, and can be filtered by township. A colour and an icon separate shops, warehouses and customers.',
          my: 'Pickup တွေကို အနီးဆုံးအလိုက် စီပြပြီး မြို့နယ်အလိုက် filter လုပ်နိုင်ပါတယ်။ ဆိုင်၊ ဂိုဒေါင်နဲ့ ဖောက်သည်ကို အရောင်နဲ့ icon နဲ့ ရှင်းရှင်းခွဲထားပါတယ်။',
          th: 'เรียงลำดับงานรับพัสดุจากจุดที่ใกล้ที่สุดและกรองตามเขตได้ ใช้สีและไอคอนแยกร้านค้า คลังสินค้า และลูกค้าอย่างชัดเจน',
        },
      },
      {
        title: {
          en: 'One job at a time',
          my: 'တစ်ကြိမ်လျှင် အလုပ်တစ်ခုတည်း',
          th: 'ทำงานทีละรายการ',
        },
        text: {
          en: 'While a pickup or delivery is in progress, the buttons on every other card are locked and say why. Starting a trip also asks for confirmation.',
          my: 'အလုပ်တစ်ခု လုပ်နေချိန်မှာ တခြား card ပေါ်က button တွေကို lock ချထားပြီး ဘာကြောင့်လဲဆိုတာ ရှင်းပြထားပါတယ်။ ခရီးစတင်ချိန်မှာလည်း အတည်ပြုချက် တောင်းပါတယ်။',
          th: 'ระหว่างดำเนินงานหนึ่ง ปุ่มบนการ์ดอื่นจะถูกล็อกพร้อมอธิบายเหตุผล และมีการยืนยันก่อนเริ่มงานเสมอ',
        },
      },
      {
        title: {
          en: 'Check before you carry',
          my: 'မသယ်ခင် သေချာစစ်ဆေးခြင်း',
          th: 'ตรวจสอบก่อนรับพัสดุ',
        },
        text: {
          en: 'After scanning at the pickup point, the app lists every package with its weight and size, and asks the delivery partner to compare them before accepting.',
          my: 'Pickup point မှာ scan ဖတ်ပြီးတာနဲ့ ပါဆယ်တိုင်းရဲ့ အလေးချိန်နဲ့ အရွယ်အစားကို ပြပေးပြီး လက်မခံခင် ကိုက်ညီမှုရှိ/မရှိ စစ်ဆေးခိုင်းပါတယ်။',
          th: 'หลังสแกนที่จุดรับ แอปจะแสดงน้ำหนักและขนาดของทุกพัสดุเพื่อให้พาร์ทเนอร์ตรวจสอบก่อนกดรับงาน',
        },
      },
      {
        title: {
          en: 'Proof that fits the receiver',
          my: 'လက်ခံသူနဲ့ ကိုက်ညီတဲ့ အတည်ပြုနည်း',
          th: 'หลักฐานการส่งที่เหมาะกับผู้รับ',
        },
        text: {
          en: 'Shops and warehouses scan a QR code to confirm a delivery. Customers are not asked to scan anything: the delivery partner takes a photo of the packages instead.',
          my: 'ဆိုင်နဲ့ ဂိုဒေါင်တွေက QR code scan ဖတ်ပြီး အတည်ပြုပါတယ်။ ဖောက်သည်တွေကိုတော့ scan မဖတ်ခိုင်းဘဲ delivery partner က ပါဆယ်ပုံရိုက်ပြီး အတည်ပြုပါတယ်။',
          th: 'ร้านค้าและคลังสินค้าสแกน QR Code เพื่อยืนยัน ส่วนลูกค้าไม่ต้องสแกน พาร์ทเนอร์เพียงถ่ายรูปพัสดุเป็นหลักฐาน',
        },
      },
    ],
    outcome: [
      {
        en: 'One shared flow for shops, warehouses and customers',
        my: 'ဆိုင်၊ ဂိုဒေါင်နဲ့ ဖောက်သည်အတွက် တစ်ပြေးညီ Flow တစ်ခုတည်း',
        th: 'โฟลว์เดียวที่เชื่อมร้านค้า คลังสินค้า และลูกค้าเข้าด้วยกัน',
      },
      {
        en: 'Working React prototypes for web and mobile',
        my: 'Web နဲ့ Mobile အတွက် အလုပ်လုပ်တဲ့ React Prototype များ',
        th: 'React Prototype ที่ใช้งานได้จริงทั้งเว็บและมือถือ',
      },
      {
        en: 'Delivery partner prototype live online',
        my: 'Delivery partner prototype ကို Online မှာ တင်ထားပြီး',
        th: 'Delivery Partner Prototype เปิดใช้งานออนไลน์แล้ว',
      },
    ],
    platforms: ['Web', 'Mobile'],
    tags: ['Logistics', 'User flows', 'Wireframes', 'React prototype', 'Design thinking'],
    links: [
      {
        label: {
          en: 'Open mobile prototype',
          my: 'Mobile prototype ဖွင့်ကြည့်ပါ',
          th: 'เปิด Mobile Prototype',
        },
        href: 'https://myathtookhine.github.io/delivery-partner-prototype/',
      },
    ],
    linkNote: {
      en: 'The demo sign-in details are shown on its first screen. All names and numbers in it are sample data.',
      my: 'Demo sign-in အချက်အလက်တွေကို ပထမဆုံး screen မှာ ပြထားပါတယ်။ အထဲက နာမည်နဲ့ ဂဏန်းတွေအားလုံးက နမူနာဒေတာတွေပါ။',
      th: 'ข้อมูลเข้าสู่ระบบเดโมแสดงอยู่บนหน้าแรก ชื่อและตัวเลขทั้งหมดเป็นข้อมูลตัวอย่าง',
    },
    cover: {
      src: logisticsCover,
      alt: {
        en: 'Logistics admin panel with the analytics overview, warehouse activity and assigned tasks',
        my: 'Analytics overview, ဂိုဒေါင်လှုပ်ရှားမှုနဲ့ တာဝန်ပေးထားတဲ့ အလုပ်တွေပါဝင်တဲ့ Logistics admin panel',
        th: 'แผงควบคุมโลจิสติกส์แสดงภาพรวมข้อมูล กิจกรรมคลังสินค้า และงานที่มอบหมาย',
      },
    },
    coverFromTopLeft: true,
    images: [
      {
        src: logisticsQueue,
        alt: {
          en: 'Finding the next job: pickup requests sorted by distance, then the route and package list',
          my: 'အကွာအဝေးအလိုက် စီထားတဲ့ Pickup request များ၊ လမ်းကြောင်းနဲ့ ပါဆယ်စာရင်း',
          th: 'หน้าหางานถัดไป: รายการรับพัสดุเรียงตามระยะทาง พร้อมเส้นทางและรายการพัสดุ',
        },
      },
      {
        src: logisticsActive,
        alt: {
          en: 'A pickup in progress, and the package check before accepting it',
          my: 'လုပ်ဆောင်နေဆဲ Pickup နဲ့ လက်မခံခင် ပါဆယ်စစ်ဆေးမှု screen',
          th: 'หน้าจอระหว่างรับพัสดุและการตรวจสอบก่อนกดรับงาน',
        },
      },
      {
        src: logisticsProof,
        alt: {
          en: 'Two kinds of delivery proof: a photo for customers, a QR code for shops and warehouses',
          my: 'အတည်ပြုနည်း ၂ မျိုး — ဖောက်သည်အတွက် ဓာတ်ပုံ၊ ဆိုင်နဲ့ဂိုဒေါင်အတွက် QR code',
          th: 'หลักฐานการส่ง 2 รูปแบบ: รูปถ่ายสำหรับลูกค้า และ QR Code สำหรับร้านค้าและคลังสินค้า',
        },
      },
    ],
    galleryColumns: 1,
  },
  {
    slug: 'smart-energy-management',
    title: 'Smart Energy Management',
    category: {
      en: 'Client project · AI-assisted redesign',
      my: 'Client project · AI-assisted redesign',
      th: 'โปรเจกต์ลูกค้า · รีดีไซน์ด้วย AI',
    },
    role: {
      en: 'Product Designer & Frontend',
      my: 'Product Designer & Frontend',
      th: 'Product Designer & Frontend',
    },
    team: {
      en: 'My manager and me at OMS, working directly with the client',
      my: 'OMS က ကျွန်တော့်မန်နေဂျာနဲ့ ကျွန်တော် (Client နဲ့ တိုက်ရိုက်)',
      th: 'ผู้จัดการและฉันที่ OMS ทำงานกับลูกค้าโดยตรง',
    },
    duration: {
      en: '2 weeks',
      my: '၂ ပတ်',
      th: '2 สัปดาห์',
    },
    summary: {
      en: 'A full redesign of a home energy app that brings solar, grid, battery and EV charging into one place. Delivered in 2 weeks with AI-assisted prototyping, and accepted by the client.',
      my: 'Solar, Grid, Battery နဲ့ EV charging တွေကို တစ်နေရာတည်းမှာ ထိန်းချုပ်နိုင်တဲ့ Home Energy App ကို AI-assisted prototyping နဲ့ ၂ ပတ်အတွင်း Redesign လုပ်ပေးခဲ့ပြီး Client က လက်ခံခဲ့ပါတယ်။',
      th: 'รีดีไซน์แอปจัดการพลังงานในบ้านที่รวมโซลาร์ ไฟบ้าน แบตเตอรี่ และการชาร์จ EV ไว้ในที่เดียว ส่งมอบใน 2 สัปดาห์ด้วย AI Prototyping และลูกค้าตอบรับ',
    },
    challenge: [
      {
        en: 'The client needed their whole smart electricity app redesigned: a mobile app for homeowners to monitor and control solar, grid, battery and EV charging.',
        my: 'Client က အိမ်ပိုင်ရှင်တွေအတွက် Solar, Grid, Battery နဲ့ EV charging စောင့်ကြည့်ထိန်းချုပ်တဲ့ Mobile app တစ်ခုလုံးကို Redesign လုပ်ဖို့ လိုအပ်ခဲ့ပါတယ်။',
        th: 'ลูกค้าต้องการรีดีไซน์แอปจัดการไฟฟ้าอัจฉริยะทั้งระบบ เพื่อให้เจ้าของบ้านติดตามและควบคุมโซลาร์ ไฟบ้าน แบตเตอรี่ และการชาร์จ EV ได้',
      },
      {
        en: 'A PRD covered the core requirements, but parts of the experience were not defined yet, and the timeline was just two weeks.',
        my: 'PRD မှာ အဓိကလိုအပ်ချက်တွေ ပါပေမယ့် UX အပိုင်းတချို့က မသတ်မှတ်ရသေးဘဲ အချိန်က ၂ ပတ်တည်းပဲ ရခဲ့ပါတယ်။',
        th: 'PRD ครอบคลุมความต้องการหลักแล้ว แต่บางส่วนของประสบการณ์ยังไม่ได้กำหนด และมีเวลาเพียง 2 สัปดาห์',
      },
    ],
    responsibilities: [
      {
        en: 'Redesigned the entire app with my manager, working directly with the client',
        my: 'မန်နေဂျာနဲ့အတူ Client နဲ့ တိုက်ရိုက်ချိတ်ဆက်ပြီး App တစ်ခုလုံး Redesign လုပ်ခြင်း',
        th: 'รีดีไซน์แอปทั้งหมดร่วมกับผู้จัดการและทำงานกับลูกค้าโดยตรง',
      },
      {
        en: 'Designed new user flows where the PRD left room: weather and storm mode, EV control and battery configuration',
        my: 'PRD မှာ မပါသေးတဲ့ Weather / Storm mode, EV control နဲ့ Battery setting flow တွေ အသစ်ရေးဆွဲခြင်း',
        th: 'ออกแบบโฟลว์ใหม่ในส่วนที่ PRD เว้นไว้ เช่น โหมดสภาพอากาศและพายุ การควบคุม EV และการตั้งค่าแบตเตอรี่',
      },
      {
        en: 'Created the animated energy-flow lines on the home screen, with 3 modes to choose from',
        my: 'Home screen မှာ ၃ မျိုးရွေးလို့ရတဲ့ Animated energy-flow line တွေ ဖန်တီးခြင်း',
        th: 'สร้างเส้นแสดงการไหลของพลังงานแบบเคลื่อนไหวบนหน้าแรก เลือกได้ 3 โหมด',
      },
      {
        en: 'Built the interactive prototype with AI tools (Antigravity and Gemini), including the animations and the OpenWeather API integration',
        my: 'AI tool တွေ (Antigravity နဲ့ Gemini) သုံးပြီး Animation နဲ့ OpenWeather API ချိတ်ဆက်ထားတဲ့ Interactive Prototype တည်ဆောက်ခြင်း',
        th: 'สร้าง Interactive Prototype ด้วยเครื่องมือ AI (Antigravity และ Gemini) พร้อมแอนิเมชันและการเชื่อมต่อ OpenWeather API',
      },
      {
        en: 'Created the home screen graphics with Gemini image generation and flat illustrations in Figma',
        my: 'Gemini image generation နဲ့ Figma flat illustration တွေနဲ့ Home screen graphic တွေ ဖန်တီးခြင်း',
        th: 'สร้างกราฟิกหน้าแรกด้วย Gemini Image Generation และภาพประกอบแบบ Flat ใน Figma',
      },
    ],
    process: [
      {
        title: {
          en: 'Start from the PRD',
          my: 'PRD ကနေ စတင်ခြင်း',
          th: 'เริ่มต้นจาก PRD',
        },
        text: {
          en: "Turned the PRD's requirements into the screens and flows for the core of the app.",
          my: 'PRD ထဲက လိုအပ်ချက်တွေကို App ရဲ့ အဓိက Screen တွေနဲ့ Flow တွေအဖြစ် ပြောင်းလဲခဲ့ပါတယ်။',
          th: 'แปลงข้อกำหนดจาก PRD ให้เป็นหน้าจอและโฟลว์หลักของแอป',
        },
      },
      {
        title: {
          en: 'Fill the gaps with my own flows',
          my: 'လိုအပ်နေတဲ့ Flow တွေကို ဖြည့်စွက်ခြင်း',
          th: 'เติมเต็มส่วนที่ขาดด้วยโฟลว์ใหม่',
        },
        text: {
          en: 'Designed the flows the PRD did not cover: live weather from the OpenWeather API with a StormReady mode, EV charging control, and battery configuration.',
          my: 'PRD မှာ မပါတဲ့ OpenWeather API live weather + StormReady mode, EV charging control နဲ့ Battery configuration flow တွေကို ထပ်ဖြည့်ဆွဲခဲ့ပါတယ်။',
          th: 'ออกแบบโฟลว์ที่ PRD ไม่ได้ระบุ ได้แก่ สภาพอากาศสดจาก OpenWeather API พร้อมโหมด StormReady การควบคุมชาร์จ EV และการตั้งค่าแบตเตอรี่',
        },
      },
      {
        title: {
          en: 'Prototype at AI speed',
          my: 'AI နဲ့ အမြန် Prototype လုပ်ခြင်း',
          th: 'ทำ Prototype อย่างรวดเร็วด้วย AI',
        },
        text: {
          en: 'Used Antigravity and Gemini as prototyping partners to build working screens, animations and the OpenWeather API integration quickly. The client could react to a working prototype instead of static mockups.',
          my: 'Antigravity နဲ့ Gemini ကို prototyping လုပ်ဖော်ကိုင်ဖက်အဖြစ် သုံးပြီး အလုပ်လုပ်တဲ့ Screen, Animation နဲ့ API ချိတ်ဆက်မှုတွေကို မြန်မြန်တည်ဆောက်ခဲ့လို့ Client က static mockup အစား တကယ်သုံးလို့ရတဲ့ prototype ပေါ်မှာ feedback ပေးနိုင်ခဲ့ပါတယ်။',
          th: 'ใช้ Antigravity และ Gemini ช่วยสร้างหน้าจอที่ใช้งานได้จริง แอนิเมชัน และการเชื่อมต่อ API ทำให้ลูกค้าทดสอบและให้ฟีดแบ็กจาก Prototype จริงได้ทันที',
        },
      },
      {
        title: {
          en: 'Make the data feel alive',
          my: 'Data တွေကို အသက်ဝင်အောင် ပြသခြင်း',
          th: 'ทำให้ข้อมูลดูมีชีวิตชีวา',
        },
        text: {
          en: 'Created the home screen graphics with Gemini image generation and flat illustrations in Figma, then animated the energy-flow lines between solar, grid, battery, EV and the home with CSS, in 3 display modes to choose from.',
          my: 'Gemini နဲ့ Figma flat illustration တွေသုံးပြီး Solar, Grid, Battery, EV နဲ့ အိမ်ကြား စီးဆင်းနေတဲ့ energy-flow ကို CSS animation နဲ့ ပြသမှု mode ၃ မျိုး ရွေးနိုင်အောင် လုပ်ခဲ့ပါတယ်။',
          th: 'สร้างกราฟิกด้วย Gemini และ Figma แล้วทำแอนิเมชันเส้นพลังงานระหว่างโซลาร์ ไฟบ้าน แบตเตอรี่ และ EV ด้วย CSS ให้เลือกดูได้ 3 รูปแบบ',
        },
      },
      {
        title: {
          en: 'Review with the client',
          my: 'Client နဲ့ ပုံမှန် Review လုပ်ခြင်း',
          th: 'รีวิวร่วมกับลูกค้าอย่างต่อเนื่อง',
        },
        text: {
          en: 'Kept the client in the loop throughout and refined the design through regular check-ins until they accepted it.',
          my: 'တစ်လျှောက်လုံး Client နဲ့ ပုံမှန် check-in လုပ်ပြီး လက်ခံအတည်ပြုတဲ့အထိ ဒီဇိုင်းကို အချောသတ်ပြင်ဆင်ခဲ့ပါတယ်။',
          th: 'อัปเดตความคืบหน้ากับลูกค้าเป็นระยะ และปรับปรุงตามฟีดแบ็กจนลูกค้าตอบรับแบบสมบูรณ์',
        },
      },
    ],
    outcome: [
      {
        en: 'Whole app redesigned in 2 weeks',
        my: 'App တစ်ခုလုံး ၂ ပတ်အတွင်း Redesign ပြီးစီး',
        th: 'รีดีไซน์ทั้งแอปเสร็จภายใน 2 สัปดาห์',
      },
      {
        en: 'Design accepted by the client',
        my: 'Client က ဒီဇိုင်းကို လက်ခံအတည်ပြု',
        th: 'ลูกค้าตอบรับและอนุมัติดีไซน์',
      },
      {
        en: 'Interactive prototype live online',
        my: 'Interactive prototype ကို Online မှာ တင်ထားပြီး',
        th: 'Interactive Prototype เปิดให้ทดลองออนไลน์แล้ว',
      },
    ],
    platforms: ['Mobile'],
    tags: ['AI-assisted design', 'Antigravity', 'Gemini', 'Figma', 'CSS animation', 'OpenWeather API'],
    links: [
      {
        label: {
          en: 'View live demo',
          my: 'Live demo ကြည့်ပါ',
          th: 'ดูเดโมออนไลน์',
        },
        href: 'https://myathtookhine.github.io/smart-electricity-clean/',
      },
    ],
    cover: {
      src: energyHome,
      alt: {
        en: 'The three home views to choose from, flat, isometric and classic, each with live solar, grid, EV and battery use',
        my: 'Solar, Grid, EV နဲ့ Battery အသုံးပြုမှုကို ပြသတဲ့ Flat, Isometric နဲ့ Classic home view ၃ မျိုး',
        th: 'มุมมองหน้าแรก 3 แบบ (Flat, Isometric, Classic) แสดงการใช้พลังงานโซลาร์ ไฟบ้าน EV และแบตเตอรี่แบบเรียลไทม์',
      },
    },
    images: [
      {
        src: energyInsights,
        alt: {
          en: 'Insights: energy flow through the day, then an overview and a summary report by day, week, month and year',
          my: 'Insights: တစ်နေ့တာ energy flow နဲ့ နေ့/ပတ်/လ/နှစ် အလိုက် အကျဉ်းချုပ် report များ',
          th: 'หน้า Insights: การไหลของพลังงานตลอดวัน พร้อมรายงานสรุปรายวัน สัปดาห์ เดือน และปี',
        },
      },
      {
        src: energyBattery,
        alt: {
          en: 'Battery settings: charging on a schedule, and keeping part of the battery in reserve',
          my: 'Battery setting: အချိန်ဇယားအလိုက် အားသွင်းခြင်းနဲ့ reserve ထားရှိခြင်း',
          th: 'การตั้งค่าแบตเตอรี่: ตั้งเวลาชาร์จและการสำรองพลังงานบางส่วน',
        },
      },
      {
        src: energyEv,
        alt: {
          en: 'EV charging: the current mode, and the three modes to choose from',
          my: 'EV charging: လက်ရှိ mode နဲ့ ရွေးချယ်နိုင်တဲ့ mode ၃ မျိုး',
          th: 'การชาร์จ EV: โหมดปัจจุบันและ 3 โหมดที่เลือกใช้ได้',
        },
      },
      {
        src: energyWeather,
        alt: {
          en: 'Weather for the chosen place, and StormReady mode watching for storms',
          my: 'ရွေးချယ်ထားတဲ့နေရာရဲ့ ရာသီဥတုနဲ့ မုန်တိုင်းစောင့်ကြည့်တဲ့ StormReady mode',
          th: 'สภาพอากาศของพื้นที่ที่เลือก และโหมด StormReady สำหรับเฝ้าระวังพายุ',
        },
      },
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
    links: [{ label: 'Live site', href: 'https://ponsaryay.pages.dev' }],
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
