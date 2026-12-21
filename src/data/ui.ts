import type { Localized } from '../i18n'

/**
 * Interface text in English, Myanmar and Thai. Only the places that matter most are
 * translated; project details, case studies and tech names stay in English.
 */
export const ui = {
  nav: {
    projects: { en: 'Projects', my: 'လက်ရာတွေ', th: 'ผลงาน' },
    about: { en: 'About', my: 'ကျွန်တော့်အကြောင်း', th: 'เกี่ยวกับ' },
    strengths: { en: 'Strengths', my: 'အားသာချက်တွေ', th: 'จุดแข็ง' },
    experience: { en: 'Experience', my: 'အတွေ့အကြုံ', th: 'ประสบการณ์' },
    skills: { en: 'Skills', my: 'ကျွမ်းကျင်မှုတွေ', th: 'ทักษะ' },
    contact: { en: 'Contact', my: 'ဆက်သွယ်ရန်', th: 'ติดต่อ' },
  },
  hero: {
    explore: { en: 'Explore my work', my: 'လက်ရာတွေ ကြည့်ပါ', th: 'ดูผลงาน' },
    downloadResume: { en: 'Download Resume', my: 'Resume ဒေါင်းလုဒ်လုပ်ပါ', th: 'ดาวน์โหลดเรซูเม่' },
    /** Short form for the small button in the sidebar. */
    resume: { en: 'Resume', my: 'Resume', th: 'เรซูเม่' },
  },
  sections: {
    work: { en: 'Selected Work', my: 'ရွေးချယ်ထားတဲ့ လက်ရာတွေ', th: 'ผลงานคัดสรร' },
    otherProjects: { en: 'Other projects', my: 'အခြား Project တွေ', th: 'ผลงานอื่น ๆ' },
    about: { en: 'About Me', my: 'ကျွန်တော့်အကြောင်း', th: 'เกี่ยวกับตัวเอง' },
    strengths: { en: 'What I Bring', my: 'ကျွန်တော် ပေးနိုင်တဲ့ အရာတွေ', th: 'สิ่งที่ทำได้ดี' },
    experience: { en: 'Experience', my: 'လုပ်ငန်း အတွေ့အကြုံ', th: 'ประสบการณ์' },
    skills: { en: 'Skills & Learning', my: 'ကျွမ်းကျင်မှုနဲ့ လေ့လာမှုတွေ', th: 'ทักษะและการเรียนรู้' },
    contact: { en: "Let's Work Together", my: 'အတူ လက်တွဲကြရအောင်', th: 'มาร่วมงานกัน' },
  },
  about: {
    codeNote: {
      en: 'I work at the intersection of design and code. I design in Figma, build working products and prototypes in React and Tailwind, and ship end to end—so ideas can be tested early and handed off or launched without surprises.',
      my: 'ဒီဇိုင်းနဲ့ Code ကြားက ချိတ်ဆက်နေရာမှာ အလုပ်လုပ်ပါတယ်။ Figma နဲ့ ဒီဇိုင်းလုပ်ပြီး React နဲ့ Tailwind သုံးကာ Prototype တင်မက တကယ်သုံးလို့ရတဲ့ Product တွေပါ ကိုယ်တိုင်တည်ဆောက်ပါတယ်။ ဒါကြောင့် Idea တွေကို စောစောစမ်းသပ်နိုင်သလို အစအဆုံး လက်တွေ့ထုတ်ပေးနိုင်ပါတယ်။',
      th: 'ทำงานอยู่ตรงกลางระหว่างดีไซน์กับโค้ด ออกแบบใน Figma แล้วพัฒนาทั้ง Prototype และผลิตภัณฑ์จริงด้วย React และ Tailwind จึงทดสอบไอเดียได้ตั้งแต่เนิ่น ๆ และส่งมอบหรือเปิดใช้งานจริงได้อย่างราบรื่น',
    },
    hobbies: { en: 'Outside work', my: 'အလုပ်ပြင်ပ ဝါသနာတွေ', th: 'นอกเวลางาน' },
    stats: { en: 'At a glance', my: 'အကျဉ်းချုပ်', th: 'ข้อมูลโดยย่อ' },
  },
  strengths: {
    proof: { en: 'Proof:', my: 'ဥပမာ:', th: 'ตัวอย่าง:' },
  },
  projects: {
    view: { en: 'View', my: 'ကြည့်ပါ', th: 'ดูรายละเอียด' },
    details: { en: 'Details', my: 'အသေးစိတ် ကြည့်ပါ', th: 'รายละเอียด' },
  },
  projectDetail: {
    allProjects: { en: 'All projects', my: 'Project အားလုံး', th: 'ผลงานทั้งหมด' },
    caseStudy: { en: 'Case study', my: 'Case Study', th: 'กรณีศึกษา' },
    role: { en: 'Role', my: 'တာဝန်ယူမှု', th: 'บทบาท' },
    team: { en: 'Team', my: 'အဖွဲ့', th: 'ทีม' },
    duration: { en: 'Duration', my: 'ကြာမြင့်ချိန်', th: 'ระยะเวลา' },
    platforms: { en: 'Platforms', my: 'Platform တွေ', th: 'แพลตฟอร์ม' },
    challenge: { en: 'The challenge', my: 'စိန်ခေါ်မှု', th: 'โจทย์และความท้าทาย' },
    myRole: { en: 'My role', my: 'ကျွန်တော့်တာဝန်', th: 'บทบาทของฉัน' },
    process: { en: 'Process', my: 'လုပ်ငန်းစဉ်', th: 'กระบวนการทำงาน' },
    decisions: { en: 'Design decisions', my: 'ဒီဇိုင်း ဆုံးဖြတ်ချက်တွေ', th: 'การตัดสินใจด้านดีไซน์' },
    outcome: { en: 'Outcome', my: 'ရလဒ်', th: 'ผลลัพธ์' },
    screens: { en: 'Screens', my: 'Screen တွေ', th: 'หน้าจอ' },
    moreProjects: { en: 'More projects', my: 'နောက်ထပ် Project တွေ', th: 'ผลงานเพิ่มเติม' },
    previous: { en: 'Previous', my: 'ယခင်', th: 'ก่อนหน้า' },
    next: { en: 'Next', my: 'နောက်တစ်ခု', th: 'ถัดไป' },
  },
  projectModal: {
    role: { en: 'Role', my: 'တာဝန်ယူမှု', th: 'บทบาท' },
    platforms: { en: 'Platforms', my: 'Platform တွေ', th: 'แพลตฟอร์ม' },
    tags: { en: 'Tags', my: 'Tag တွေ', th: 'แท็ก' },
    overview: { en: 'Overview', my: 'အကျဉ်းချုပ်', th: 'ภาพรวม' },
    keyFeatures: { en: 'Key features', my: 'အဓိက Feature တွေ', th: 'ฟีเจอร์หลัก' },
    close: { en: 'Close project details', my: 'Project အသေးစိတ် ပိတ်ပါ', th: 'ปิดรายละเอียดโปรเจกต์' },
  },
  contact: {
    intro: {
      en: "Have a product that needs untangling, or a team that needs a hands-on design lead? I'd love to hear about it.",
      my: 'ပိုကောင်းအောင် ရှင်းလင်းဖို့လိုတဲ့ Product တစ်ခု၊ ဒါမှမဟုတ် လက်တွေ့ကျကျ ဦးဆောင်ပေးမယ့် Design Lead လိုတဲ့ Team တစ်ခု ရှိနေရင် အကြောင်းလေး ပြောပြပေးပါနော်။',
      th: 'มีผลิตภัณฑ์ที่อยากทำให้ใช้ง่ายขึ้น หรือทีมที่ต้องการ Design Lead ที่ลงมือทำเองไหม ยินดีรับฟังเสมอ',
    },
    sayHello: { en: 'Say hello', my: 'နှုတ်ဆက်ပါ', th: 'ทักทายกัน' },
  },
  backToTop: { en: 'Back to top', my: 'အပေါ်ကို ပြန်သွားပါ', th: 'กลับขึ้นด้านบน' },
} satisfies Record<string, Localized | Record<string, Localized>>
