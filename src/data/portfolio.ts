import torque from '../../assets/torque-moto-tech-thumbnail.webp'
import chat from '../../assets/realtime-chat-iphone-flow.webp'
import hasi from '../../assets/hasi-foods-preview2.webp'
import shop from '../../assets/ecommerce_mobile_mockup.webp'

export const profile = {
  email: 'fayastm03@gmail.com',
  whatsapp: 'https://wa.me/917561877400',
  github: 'https://github.com/fayastm03',
  linkedin: 'https://www.linkedin.com/in/fayas-t-m-098467322/',
  resume: `${import.meta.env.BASE_URL}assets/FayasTM.pdf`,
}

interface ProjectInfo {
  featured?: boolean
  title: string
  category: string
  summary: string
  details: string[]
  stack: string[]
  live?: string
}

export type Project = ProjectInfo & (
  | { image: string; alt: string; workflow?: undefined }
  | { workflow: { tested: string; designed: string }; image?: undefined }
)

export const projects: Project[] = [
  {
    title: 'Torque MotoTech',
    featured: true,
    category: 'Web commerce',
    image: torque,
    alt: 'Torque MotoTech e-commerce storefront preview',
    summary: 'A motorcycle storefront with a connected workspace for managing products and orders.',
    details: [
      'Built the React storefront, from browsing products and signing in to managing a cart and placing an order.',
      'Connected the storefront and admin dashboard to a shared Express API and MongoDB database.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://torquemototechkannur.vercel.app/',
  },
  {
    title: 'Real-Time Chat',
    featured: true,
    category: 'Mobile messaging',
    image: chat,
    alt: 'Mobile screens from the Flutter messaging application',
    summary: 'One-to-one conversations with text, images, and a message history that travels with the user.',
    details: [
      'Built Flutter interfaces for authentication, contacts and conversations, using Provider to manage application state.',
      'Delivered messages with Socket.IO and connected media uploads and conversation history to REST APIs.',
    ],
    stack: ['Flutter', 'Provider', 'Socket.IO', 'MongoDB'],
  },
  {
    title: 'Smart Enquiry Management System',
    featured: true,
    category: 'AI-assisted workflow automation',
    summary: 'I built a local n8n workflow for a fictional software company. It classifies incoming enquiries with Gemini, logs them in Google Sheets, and alerts the team in Slack.',
    details: [
      'A webhook accepts enquiries. Conditional checks and JSON expressions validate and map each record. A Gemini spam signal supplements the conventional spam checks.',
      'Gemini returns a category, priority, sentiment, summary, main requirement, responsible team, and suggested reply.',
      'Google Sheets stores the enquiry and analysis using OAuth. Slack carries internal notifications.',
    ],
    workflow: {
      tested: 'I ran n8n Community Edition in Docker on macOS and exercised successful and unsuccessful enquiries. I debugged expressions, field mappings, and Sheets lookups, then checked webhook execution, saved records, and Gmail and Slack statuses.',
      designed: 'A reviewer retrieves a saved enquiry and approves its suggested reply before the email can be sent. Testing covered individual workflow executions and integration statuses. End-to-end approval and delivery remain unverified.',
    },
    stack: ['n8n', 'Gemini', 'Google Sheets', 'Gmail', 'Slack', 'Docker'],
  },
  {
    title: 'Hasi Foods',
    category: 'Web storefront',
    image: hasi,
    alt: 'Hasi Foods storefront for rice flours and spice blends',
    summary: 'A storefront for a Kannur food brand that takes shoppers from discovering a blend to ordering on WhatsApp.',
    details: [
      'Built responsive product collections and individual blend pages for the brand’s flours and spices.',
      'Integrated WhatsApp ordering and designed editorial sections about sourcing and craft.',
    ],
    stack: ['React', 'Next.js', 'JavaScript'],
    live: 'https://hasi-foods.vercel.app/',
  },
  {
    title: 'E-Commerce Mobile',
    category: 'Mobile commerce',
    image: shop,
    alt: 'Product browsing and shopping screens from the Flutter commerce app',
    summary: 'A Flutter shopping app that connects a product catalog, cart, and Razorpay checkout.',
    details: [
      'Built reusable Flutter interfaces for signing in, filtering products and managing the shopping cart.',
      'Integrated Razorpay payments and connected order history to a Node.js and MongoDB backend.',
    ],
    stack: ['Flutter', 'Node.js', 'MongoDB', 'Razorpay'],
  },
]

interface ExperienceGroup {
  organization: string
  arrangement?: string
  roles: { title: string; period: string; location: string; current?: boolean; note?: string }[]
}

export const experience: ExperienceGroup[] = [
  {
    organization: 'Yenepoya Institute of Technology',
    roles: [{ title: 'B.E. in Information Science & Engineering', period: '2022 – 2026', location: 'Karnataka, India · CGPA 7.78' }],
  },
  {
    organization: 'BridgeSkill',
    arrangement: 'On-site',
    roles: [{
      title: 'Full Stack Developer Intern', period: 'Feb 2026 – Aug 2026', location: 'Mananthavady, Kerala, India',
      note: 'Built Flutter mobile interfaces using Clean Architecture, BLoC for state management, GetIt for dependency injection, and Dio for API integration.',
    }],
  },
  {
    organization: 'Technaureus Info Solutions Pvt. Ltd.',
    arrangement: 'Full-time · On-site',
    roles: [
      { title: 'Flutter Developer Intern', period: 'Oct 2026 – Dec 2026', location: 'Kozhikode, Kerala, India' },
      { title: 'Research and Development Intern', period: 'Nov 2026 – Present', location: 'India', current: true },
    ],
  },
]
