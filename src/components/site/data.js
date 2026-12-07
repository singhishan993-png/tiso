import {
  Building2,
  ShoppingBag,
  LayoutGrid,
  Rocket,
  Code2,
  PenTool,
  Wrench,
  Gauge,
  Gem,
  Smartphone,
  Search,
  Zap,
  ShieldCheck,
  Headphones,
  MessageCircle,
  Bot,
  Database,
  Workflow,
  CalendarCheck,
  Mail,
} from "lucide-react";

export const highlights = [
  { label: "Premium Design", icon: Gem },
  { label: "Mobile-First", icon: Smartphone },
  { label: "SEO Optimized", icon: Search },
  { label: "Fast Performance", icon: Zap },
];

export const services = [
  {
    title: "Business Website Development",
    icon: Building2,
    description:
      "Corporate sites engineered to establish authority and turn first-time visitors into qualified enquiries.",
  },
  {
    title: "E-commerce Development",
    icon: ShoppingBag,
    description:
      "Storefronts with secure checkout, simple product management and a buying flow designed to convert.",
  },
  {
    title: "Portfolio Websites",
    icon: LayoutGrid,
    description:
      "Gallery-grade showcases for creatives, studios and consultants who sell on presentation.",
  },
  {
    title: "Landing Page Development",
    icon: Rocket,
    description:
      "High-conversion single-page campaigns built for launches, paid traffic and lead capture.",
  },
  {
    title: "Custom Website Development",
    icon: Code2,
    description:
      "Bespoke builds with tailored logic, dashboards and integrations — no template ceilings.",
  },
  {
    title: "Website Redesign",
    icon: PenTool,
    description:
      "Modernise an ageing site with refined design, faster performance and clearer messaging.",
  },
  {
    title: "Website Maintenance",
    icon: Wrench,
    description:
      "Ongoing updates, backups, security patches and content changes handled for you every month.",
  },
  {
    title: "SEO & Performance Optimization",
    icon: Gauge,
    description:
      "Technical SEO, Core Web Vitals and speed tuning so the right customers find you first.",
  },
];

export const steps = [
  {
    title: "Discovery",
    description:
      "We learn your business, audience and goals, then map the pages and outcomes that matter most.",
  },
  {
    title: "Strategy & Design",
    description:
      "Sitemap, messaging and a custom design direction presented for your feedback before a line of code.",
  },
  {
    title: "Development",
    description:
      "Pixel-accurate, hand-built pages with clean code, responsive layouts and fast load times.",
  },
  {
    title: "Testing & Optimization",
    description:
      "Cross-device QA, accessibility checks, SEO setup and performance tuning before anything goes live.",
  },
  {
    title: "Launch & Support",
    description:
      "Deployment, domain and analytics setup, a walkthrough for your team and post-launch support.",
  },
];

export const industries = [
  {
    name: "Real Estate",
    blurb: "Property showcases, project microsites and enquiry-first listings.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/e1466050c9fb033ef7ea75d0ad3c869e_generated_image.png",
  },
  {
    name: "Restaurants",
    blurb: "Menus, reservations and brand storytelling that fills tables.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/2a91c15a53a4f773624f633a9ffdd5c9_generated_image.png",
  },
  {
    name: "Fitness",
    blurb: "Membership funnels, class schedules and studio credibility.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/2d364e7c49c63f5da95fc49d8823af5a_generated_image.png",
  },
  {
    name: "Education",
    blurb: "Course pages, admission funnels and institutional trust.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/01b7c6f5d58a82f70a9fc0184b69eed0_generated_image.png",
  },
  {
    name: "Healthcare",
    blurb: "Clear service pages, appointment booking and patient confidence.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/f8642af028f84c0f418e513f60436e24_generated_image.png",
  },
  {
    name: "Interior Design",
    blurb: "Portfolio-led design for studios that sell on taste.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/b6f4983bc1802b83371b48e33d0d91a7_generated_image.png",
  },
  {
    name: "Fashion",
    blurb: "Lookbooks and storefronts with editorial polish.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/3280e6f58856d6ac5e22055a7ec8c15d_generated_image.png",
  },
  {
    name: "Startups",
    blurb: "Investor-ready launch sites built to scale with you.",
    image:
      "https://media.base44.com/images/public/6b153ff2db359ba80a11a13e/864abd5476a3ad376134e664035dbf6f_generated_image.png",
  },
];

export const categories = [
  "All",
  "Real Estate",
  "Restaurant",
  "Fitness",
  "Interior Design",
  "E-commerce",
  "Corporate",
];

export const projects = [
  {
    id: "aurum",
    name: "Aurum Estates",
    category: "Real Estate",
    layout: "estate",
    accent: "#D6B889",
    summary:
      "A luxury property showcase with project galleries, floor-plan requests and location-led enquiry forms.",
    tags: ["Property listings", "Enquiry forms", "Gallery"],
  },
  {
    id: "saffron",
    name: "Saffron & Ember",
    category: "Restaurant",
    layout: "menu",
    accent: "#E0A96D",
    summary:
      "A modern dining brand site with digital menus, reservation requests and an events page.",
    tags: ["Menu system", "Reservations", "Brand story"],
  },
  {
    id: "ironclad",
    name: "Ironclad Fitness",
    category: "Fitness",
    layout: "fitness",
    accent: "#C9A227",
    summary:
      "A conversion-focused gym site with membership plans, class timetable and trial-signup funnel.",
    tags: ["Membership funnel", "Timetable", "Trial signup"],
  },
  {
    id: "meridian",
    name: "Studio Meridian",
    category: "Interior Design",
    layout: "interior",
    accent: "#CFC2A9",
    summary:
      "An editorial portfolio for an interior studio, built around full-bleed project photography.",
    tags: ["Portfolio", "Case studies", "Press"],
  },
  {
    id: "lumen",
    name: "Lumen Store",
    category: "E-commerce",
    layout: "store",
    accent: "#D6B889",
    summary:
      "A premium product store with collections, secure checkout and a lightweight cart experience.",
    tags: ["Cart & checkout", "Collections", "Payments"],
  },
  {
    id: "northbridge",
    name: "Northbridge Group",
    category: "Corporate",
    layout: "corporate",
    accent: "#9FB4C7",
    summary:
      "A corporate site for a consulting group, with service pages, insights and investor information.",
    tags: ["Corporate", "Insights", "Careers"],
  },
];

export const whyUs = [
  {
    title: "Custom design, never templates",
    description: "Every layout is designed around your brand, your audience and your offer.",
    icon: Gem,
  },
  {
    title: "Truly responsive layouts",
    description: "Tested on phones, tablets and desktops so nothing breaks on the device that matters.",
    icon: Smartphone,
  },
  {
    title: "SEO built in from day one",
    description: "Clean structure, metadata, sitemaps and schema — not bolted on after launch.",
    icon: Search,
  },
  {
    title: "Performance you can feel",
    description: "Optimised images, lean code and fast Core Web Vitals scores.",
    icon: Zap,
  },
  {
    title: "Security and reliability",
    description: "HTTPS, hardened forms, backups and safe, well-maintained dependencies.",
    icon: ShieldCheck,
  },
  {
    title: "Modern technologies",
    description: "Built on React, modern CSS and dependable platforms that scale with you.",
    icon: Code2,
  },
  {
    title: "Ongoing support",
    description: "A real person to call after launch for edits, fixes and new ideas.",
    icon: Headphones,
  },
];

export const pricing = [
  {
    name: "Starter",
    price: "₹7,999",
    tagline: "For new businesses that need a credible presence, fast.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form",
      "Basic SEO",
      "Deployment support",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹14,999",
    tagline: "For growing brands that need design plus lead generation.",
    features: [
      "Up to 10 pages",
      "Custom UI/UX",
      "Lead generation forms",
      "SEO optimization",
      "Analytics integration",
      "Performance optimization",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "₹24,999",
    tagline: "For established businesses that need advanced functionality.",
    features: [
      "Up to 15 pages",
      "Premium custom design",
      "Advanced functionality",
      "Integrations",
      "Advanced SEO",
      "Priority support",
    ],
    popular: false,
  },
];

export const addons = [
  {
    title: "WhatsApp Integration",
    description: "One-tap WhatsApp chat from every page of your site.",
    icon: MessageCircle,
  },
  {
    title: "AI Chatbot Integration",
    description: "A trained assistant that answers common questions 24/7.",
    icon: Bot,
  },
  {
    title: "CRM Integration",
    description: "Push every enquiry straight into your CRM of choice.",
    icon: Database,
  },
  {
    title: "Lead Automation",
    description: "Auto-assign, tag and follow up on new enquiries.",
    icon: Workflow,
  },
  {
    title: "Appointment Booking",
    description: "Calendar-based booking with confirmations and reminders.",
    icon: CalendarCheck,
  },
  {
    title: "Email Automation",
    description: "Welcome sequences and nurture flows for new leads.",
    icon: Mail,
  },
];

export const testimonials = [
  {
    quote:
      "The design process felt considered from start to finish. Our new site finally looks like the business we are trying to become.",
    name: "Sample testimonial — Real Estate client",
    detail: "Illustrative feedback, not a real endorsement",
  },
  {
    quote:
      "Clear communication, on-time delivery and a site that loads quickly on mobile. Exactly what we needed before our launch.",
    name: "Sample testimonial — Startup founder",
    detail: "Illustrative feedback, not a real endorsement",
  },
  {
    quote:
      "They redesigned an ageing site without losing our content, and the new booking flow has made enquiries much easier to handle.",
    name: "Sample testimonial — Wellness studio",
    detail: "Illustrative feedback, not a real endorsement",
  },
];

export const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Our packages start at ₹7,999 for a Starter site, ₹14,999 for Growth and ₹24,999 for Premium. Final pricing depends on the number of pages, the design depth and any advanced functionality you need. Every quote is fixed in writing before we begin.",
  },
  {
    question: "How long does development take?",
    answer:
      "A Starter site typically takes 1–2 weeks, Growth 2–3 weeks and Premium 3–5 weeks from the day content and approvals are ready. Timelines are confirmed in your proposal so you always know what to expect.",
  },
  {
    question: "Do you handle hosting?",
    answer:
      "Yes. We can deploy your site to fast, secure hosting and configure it for you, or work with hosting you already own. Hosting is billed separately by the provider, and we set everything up during launch.",
  },
  {
    question: "Do I need to buy a domain myself?",
    answer:
      "Either way works. If you already own a domain we connect it; if not, we help you choose and register one. Domains are registered in your name so you always keep ownership.",
  },
  {
    question: "What does maintenance include?",
    answer:
      "Maintenance covers software and security updates, regular backups, uptime monitoring, small content changes and priority help if something goes wrong. Plans are monthly and can be paused any time.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes — redesigns are one of our core services. We audit what is working, keep the content and SEO value worth keeping, and rebuild the design and structure around your current business goals.",
  },
  {
    question: "Can you integrate payments, CRMs or booking tools?",
    answer:
      "Yes. Payment gateways, CRM sync, appointment booking, WhatsApp, email automation and custom API integrations are all available as optional upgrades on any package.",
  },
];

export const websiteTypes = [
  "Business Website",
  "E-commerce Website",
  "Portfolio Website",
  "Landing Page",
  "Custom Web Application",
  "Website Redesign",
  "Not sure yet",
];

export const budgetOptions = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not sure yet",
];

export const packageOptions = ["Starter", "Growth", "Premium", "Not sure yet"];