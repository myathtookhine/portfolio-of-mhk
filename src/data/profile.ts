import type { Localized, Text } from '../i18n'

/** Location and availability: shown on the portfolio only, not in the resume. */
const location = {
  city: { en: 'Bangkok', my: 'ဘန်ကောက်', th: 'กรุงเทพฯ' },
  timezone: 'GMT+7',
  badge: { en: 'Open to full-time, hybrid & remote', my: 'Full-time · Hybrid · Remote အလုပ်တွေ လက်ခံပါတယ်', th: 'เปิดรับงานประจำ · ไฮบริด · รีโมต' },
  contactLine: {
    en: 'Based in Bangkok (GMT+7). Open to full-time work, on-site or hybrid in Bangkok, or remote. Contract and freelance projects are welcome too.',
    my: 'ဘန်ကောက် (GMT+7) မှာ အခြေစိုက်ပါတယ်။ ဘန်ကောက်မှာ On-site ဒါမှမဟုတ် Hybrid၊ ဒါမှမဟုတ် Remote နဲ့ Full-time အလုပ်တွေ လက်ခံပါတယ်။ Contract နဲ့ Freelance Project တွေလည်း လက်ခံပါတယ်။',
    th: 'อยู่กรุงเทพฯ (GMT+7) เปิดรับงานประจำ ทั้งแบบเข้าออฟฟิศหรือไฮบริดในกรุงเทพฯ และแบบรีโมต รวมถึงงานสัญญาจ้างและงานฟรีแลนซ์',
  },
}

export const profile = {
  location,
  name: 'Myat Htoo Khaing',
  firstName: 'Myat Htoo',
  lastName: 'Khaing',
  title: 'Product Designer',
  subtitle: 'UI/UX Designer & Frontend Developer',
  /** One-line value proposition under the hero title. */
  valueProp: {
    en: "Product designer with 9+ years turning complex enterprise, POS and logistics products from Figma to shipped React code. I also help founders fix AI-built apps and turn rough ideas into fast, clear prototypes.",
    my: 'Enterprise၊ POS နဲ့ Logistics Product တွေကို Figma ကနေ React Code အထိ တည်ဆောက်ပေးလာတာ ၉ နှစ်ကျော်ရှိတဲ့ Product Designer ပါ။ AI နဲ့ ဆောက်ထားတဲ့ App တွေကို သုံးရအဆင်ပြေအောင် ပြန်ညှိပေးတာနဲ့ Idea ကနေ မြန်ပြီး ရှင်းလင်းတဲ့ Prototype တွေ လုပ်ပေးတာလည်း ပါပါတယ်။',
    th: 'Product Designer ที่มีประสบการณ์กว่า 9 ปี ในการเปลี่ยนระบบ Enterprise, POS และโลจิสติกส์ที่ซับซ้อน จาก Figma ไปจนถึงโค้ด React ที่ใช้งานจริง และช่วยผู้ก่อตั้งปรับปรุงแอปที่สร้างด้วย AI รวมถึงเปลี่ยนไอเดียให้เป็น Prototype ที่ใช้ง่ายและเร็ว',
  } as Localized,
  about: {
    en: 'Product designer with 9+ years in web and product design, including 6+ in UI/UX. I have designed POS, logistics, hotel management and merchant products for web and mobile. I work from user flows and wireframes to interactive prototypes, test them, and keep the result consistent with design systems.',
    my: 'Web နဲ့ Product Design မှာ ၉ နှစ်ကျော် အတွေ့အကြုံရှိပြီး အဲဒီထဲက ၆ နှစ်ကျော်က UI/UX ပါ။ POS၊ Logistics၊ Hotel Management နဲ့ Merchant Product တွေကို Web နဲ့ Mobile အတွက် ဒီဇိုင်းလုပ်ခဲ့ပါတယ်။ User Flow နဲ့ Wireframe ကနေ စပြီး Interactive Prototype တည်ဆောက်၊ စမ်းသပ်ပြီး Design System နဲ့ တစ်ပြေးညီဖြစ်အောင် ထိန်းပါတယ်။',
    th: 'Product Designer ที่มีประสบการณ์ด้านเว็บและการออกแบบผลิตภัณฑ์กว่า 9 ปี โดยเป็นงาน UI/UX กว่า 6 ปี เคยออกแบบระบบ POS โลจิสติกส์ ระบบจัดการโรงแรม และระบบสำหรับร้านค้า ทั้งบนเว็บและมือถือ ทำงานตั้งแต่ User Flow และ Wireframe ไปจนถึง Prototype ที่กดใช้งานได้จริง แล้วนำไปทดสอบ โดยใช้ Design System ช่วยให้งานทั้งหมดสอดคล้องกัน',
  } as Localized,
  stats: [
    {
      value: '9+',
      unit: { en: 'Years', my: 'နှစ်', th: 'ปี' },
      label: {
        en: 'In web & product design',
        my: 'Web နဲ့ Product Design အတွေ့အကြုံ',
        th: 'ในงานเว็บและ Product Design',
      },
    },
    {
      value: '5',
      unit: { en: 'Platforms', my: 'Platform', th: 'แพลตฟอร์ม' },
      label: {
        en: 'Web, tablet, iOS, Android & desktop',
        my: 'Web, Tablet, iOS, Android နဲ့ Desktop',
        th: 'เว็บ แท็บเล็ต iOS Android และเดสก์ท็อป',
      },
    },
    {
      value: '10+',
      unit: { en: 'Restaurants', my: 'စားသောက်ဆိုင်', th: 'ร้านอาหาร' },
      label: {
        en: 'In Yangon using Axtra POS',
        my: 'ရန်ကုန်မှာ Axtra POS သုံးနေတဲ့ဆိုင်များ',
        th: 'ในย่างกุ้งที่ใช้ Axtra POS',
      },
    },
  ] as { value: string; unit: Text; label: Text }[],
  facts: [
    { label: { en: 'Based in', my: 'နေထိုင်ရာ', th: 'ที่อยู่' }, value: { en: 'Bangkok, Thailand', my: 'ဘန်ကောက်၊ ထိုင်းနိုင်ငံ', th: 'กรุงเทพฯ ประเทศไทย' } },
    { label: { en: 'Availability', my: 'လက်ခံတဲ့ အလုပ်ပုံစံ', th: 'รูปแบบงาน' }, value: { en: 'Full-time in Bangkok (on-site or hybrid), or remote', my: 'ဘန်ကောက်မှာ Full-time (On-site ဒါမှမဟုတ် Hybrid)၊ ဒါမှမဟုတ် Remote', th: 'งานประจำในกรุงเทพฯ (เข้าออฟฟิศหรือไฮบริด) หรือรีโมต' } },
    {
      label: { en: 'Time zone', my: 'အချိန်ဇုန်', th: 'เขตเวลา' },
      value: { en: 'GMT+7 · Flexible hours for international teams', my: 'GMT+7 · နိုင်ငံတကာ Team တွေအတွက် အချိန်ညှိနိုင်ပါတယ်', th: 'GMT+7 · ปรับเวลาให้เข้ากับทีมต่างประเทศได้' },
    },
    { label: { en: 'Focus', my: 'အဓိက နယ်ပယ်', th: 'งานที่ถนัด' }, value: 'Enterprise, POS, logistics' },
    { label: { en: 'Platforms', my: 'Platform တွေ', th: 'แพลตฟอร์ม' }, value: 'Web, tablet, iOS, Android & desktop' },
    { label: 'Stack', value: 'Figma + React / Tailwind' },
    { label: { en: 'Languages', my: 'ဘာသာစကား', th: 'ภาษา' }, value: { en: 'English, Burmese', my: 'အင်္ဂလိပ်၊ မြန်မာ', th: 'อังกฤษ พม่า' } },
  ] as { label: Text; value: Text }[],
  /** Life outside work, shown in About. */
  hobbies: [
    {
      icon: 'music',
      title: { en: 'Music', my: 'ဂီတ', th: 'ดนตรี' },
      text: { en: 'Current mood: lo-fi and jazz.', my: 'အခုတလော Mood က Lo-fi နဲ့ Jazz ပါပဲ။', th: 'ช่วงนี้ฟัง Lo-fi กับแจ๊ส' },
    },
    {
      icon: 'film',
      title: { en: 'Movies', my: 'ရုပ်ရှင်', th: 'ภาพยนตร์' },
      text: {
        en: 'A Star Wars fan with a soft spot for indie films.',
        my: 'Star Wars ကိုကြိုက်တဲ့ ပရိသတ်တစ်ယောက်ဖြစ်ပြီး Indie ရုပ်ရှင်တွေကိုလည်း နှစ်သက်ပါတယ်။',
        th: 'เป็นแฟน Star Wars และชอบหนังอินดี้ด้วย',
      },
    },
    {
      icon: 'palette',
      title: { en: 'Painting', my: 'ပန်းချီ', th: 'วาดภาพ' },
      text: { en: 'When the mood strikes, I pick up a brush and paint.', my: 'စိတ်ပါလာတဲ့အခါ ပန်းချီဆွဲပါတယ်။', th: 'มีอารมณ์เมื่อไรก็หยิบพู่กันมาวาด' },
    },
  ] as { icon: 'music' | 'film' | 'palette'; title: Localized; text: Localized }[],
  strengths: [
    {
      title: { en: 'Complex flows, made simple', my: 'ရှုပ်ထွေးတဲ့ Flow တွေကို ရိုးရှင်းအောင်', th: 'ทำเรื่องซับซ้อนให้ใช้ง่าย' },
      text: {
        en: 'I turn complex business operations into clear, usable screens, from restaurant POS to delivery logistics, ticketing and museum management.',
        my: 'ရှုပ်ထွေးတဲ့ လုပ်ငန်းစဉ်တွေကို ရှင်းလင်းပြီး သုံးရလွယ်တဲ့ Screen တွေအဖြစ် ပြောင်းပေးပါတယ်။ စားသောက်ဆိုင် POS ကနေ Delivery Logistics၊ Ticketing နဲ့ Museum Management အထိ အတွေ့အကြုံရှိပါတယ်။',
        th: 'เปลี่ยนขั้นตอนการทำงานที่ซับซ้อนให้เป็นหน้าจอที่ชัดเจนและใช้งานง่าย ตั้งแต่ POS ร้านอาหาร ไปจนถึงงานขนส่ง ระบบจำหน่ายตั๋ว และระบบจัดการพิพิธภัณฑ์',
      },
      proof: [
        { label: 'Axtra POS', to: '/projects/axtra-pos' },
        { label: 'Logistics', to: '/projects/delivery-warehouse-logistics' },
        { label: 'E-ticket' },
      ],
    },
    {
      title: { en: 'Responsive to the last pixel', my: 'Pixel တိုင်းအထိ Responsive', th: 'Responsive ละเอียดทุกพิกเซล' },
      text: {
        en: 'Web, desktop, tablet and phone. On Axtra POS I checked and fixed the responsive design of the entire product, directly in the code.',
        my: 'Web၊ Desktop၊ Tablet နဲ့ Phone အားလုံးအတွက် ဒီဇိုင်းလုပ်ပါတယ်။ Axtra POS မှာ Product တစ်ခုလုံးရဲ့ Responsive Design ကို Code ထဲကနေ ကိုယ်တိုင် စစ်ဆေးပြီး ပြင်ဆင်ခဲ့ပါတယ်။',
        th: 'ออกแบบทั้งเว็บ เดสก์ท็อป แท็บเล็ต และมือถือ ใน Axtra POS ได้ตรวจและแก้ Responsive Design ของทั้งผลิตภัณฑ์ด้วยตัวเองในโค้ดโดยตรง',
      },
      proof: [{ label: 'Axtra POS', to: '/projects/axtra-pos' }],
    },
    {
      title: { en: 'Design that ships in code', my: 'Code အထိ ရောက်တဲ့ ဒီဇိုင်း', th: 'ดีไซน์ที่ไปถึงโค้ดจริง' },
      text: {
        en: 'Expert CSS, plus React, TypeScript and Tailwind. I refine UI in the codebase and build working prototypes. At OMS I built the design system directly in code, inside a React + TypeScript + Tailwind admin project.',
        my: 'CSS ကို ကျွမ်းကျင်စွာ အသုံးပြုနိုင်ပြီး React၊ TypeScript နဲ့ Tailwind လည်း သုံးပါတယ်။ Codebase ထဲမှာ UI ကို တိုက်ရိုက်ညှိပြီး အလုပ်လုပ်တဲ့ Prototype တွေ တည်ဆောက်ပါတယ်။ OMS မှာတော့ React + TypeScript + Tailwind Admin Project ထဲမှာ Design System ကို Code နဲ့ တိုက်ရိုက်တည်ဆောက်ခဲ့ပါတယ်။',
        th: 'เชี่ยวชาญ CSS และใช้ React, TypeScript และ Tailwind ได้ ปรับ UI ในโค้ดและสร้าง Prototype ที่ใช้งานได้จริง ที่ OMS ได้สร้าง Design System ด้วยโค้ดโดยตรงในโปรเจกต์แอดมินที่ใช้ React + TypeScript + Tailwind',
      },
      proof: [
        { label: 'Design system (this site)', to: '/design-system' },
        { label: 'React prototype', to: '/projects/delivery-warehouse-logistics' },
      ],
    },
    {
      title: { en: 'AI-accelerated prototyping', my: 'AI နဲ့ မြန်မြန် Prototyping', th: 'ทำ Prototype เร็วขึ้นด้วย AI' },
      text: {
        en: 'I use AI as a prototyping partner to go from brief to working screens fast: a full app redesign in 2 weeks, accepted by the client.',
        my: 'AI ကို Prototyping လုပ်ဖော်ကိုင်ဖက်အဖြစ် သုံးပြီး Brief ကနေ အလုပ်လုပ်တဲ့ Screen တွေအထိ မြန်မြန်ရောက်အောင် လုပ်ပါတယ်။ App တစ်ခုလုံးကို ၂ ပတ်အတွင်း Redesign လုပ်ပြီး Client က လက်ခံခဲ့ပါတယ်။',
        th: 'ใช้ AI เป็นผู้ช่วยทำ Prototype เพื่อเปลี่ยนบรีฟเป็นหน้าจอที่ใช้งานได้อย่างรวดเร็ว เช่น งานรีดีไซน์ทั้งแอปภายใน 2 สัปดาห์ที่ลูกค้าตอบรับ',
      },
      proof: [{ label: 'Smart Energy', to: '/projects/smart-energy-management' }],
    },
  ] as { title: Localized; text: Localized; proof: { label: string; to?: string }[] }[],
  contact: {
    email: 'myathtookhine@gmail.com',
    phone: '+66 80 414 8062',
    phoneHref: 'tel:+66804148062',
    linkedin: 'linkedin.com/in/myat-htoo-khaing-084242b3',
    linkedinHref: 'https://www.linkedin.com/in/myat-htoo-khaing-084242b3',
    github: 'github.com/myathtookhine',
    githubHref: 'https://github.com/myathtookhine',
  },
  // BASE_URL keeps this working under the GitHub Pages subpath.
  resumeUrl: `${import.meta.env.BASE_URL}resume/Myat-Htoo-Khaing-Resume.pdf`,
}
