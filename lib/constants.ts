import {
  Code,
  Palette,
  FileText,
  ShoppingCart,
  Zap,
  Search,
} from "lucide-react";

export const COMPANY_NAME = "Anixo";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
export const CAL_COM_USERNAME = process.env.NEXT_PUBLIC_CAL_COM_USERNAME;
export const CONTACT_EMAIL = "dev.vaibhav01@gmail.com";
export const CONTACT_PHONE = "+91 7760779474";

export const SERVICES = [
  {
    icon: Code,
    title: "End-to-End Web Development",
    description:
      "Complete web solutions from concept to deployment, built with modern technologies and best practices.",
    badge: "Popular",
  },
  {
    icon: Palette,
    title: "Custom Website Design",
    description:
      "Stunning, user-centric designs that capture your brand essence and engage your audience.",
    badge: "",
  },
  {
    icon: FileText,
    title: "Landing Page",
    description:
      "High-converting landing pages optimized for conversions and user engagement.",
    badge: "Featured",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Website",
    description:
      "Powerful online stores with seamless payment integration and inventory management.",
    badge: "",
  },
  {
    icon: Zap,
    title: "Website Optimization",
    description:
      "Boost your site's performance, speed, and user experience with expert optimization.",
    badge: "",
  },
  {
    icon: Search,
    title: "SEO (Search Engine Optimization)",
    description:
      "Improve your search rankings and drive organic traffic with proven SEO strategies.",
    badge: "Popular",
  },
];

export const BENEFITS = [
  {
    title: "End-to-End Service",
    description:
      "From initial concept to final deployment, we handle every aspect of your web project. No need to juggle multiple vendors or worry about coordination.",
    icon: "🎯",
  },
  {
    title: "Budget-Friendly Packages",
    description:
      "Premium quality doesn't have to break the bank. Our transparent pricing and flexible packages ensure you get maximum value for your investment.",
    icon: "💰",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We're not just developers, we're your growth partners. Ongoing support, maintenance, and strategic guidance to help your business thrive online.",
    icon: "🤝",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Planning & Design",
    description:
      "We start by understanding your goals, audience, and brand. Then we create wireframes and designs that align with your vision.",
  },
  {
    number: "02",
    title: "Development",
    description:
      "Our expert developers bring the designs to life using cutting-edge technologies, ensuring clean code and optimal performance.",
  },
  {
    number: "03",
    title: "Optimization & SEO",
    description:
      "We fine-tune your website for speed, accessibility, and search engines to ensure maximum visibility and user satisfaction.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "After rigorous testing, we launch your site and provide ongoing support to keep it running smoothly and up-to-date.",
  },
];

export const COMPARISON_POINTS = {
  with: [
    "Expert Developer and Designer",
    "Easy Project Management",
    "Cost Efficient",
    "Updates every 24-Hours",
  ],
  without: [
    "Junior Developer and Designer",
    "Tedious & Hard to Keep Up",
    "Never-ending Invoices",
    "Slow & Rushed Work",
  ],
};

export const TESTIMONIALS = [
  {
    text: "Working with this team was an absolute pleasure. They transformed our outdated website into a modern, high-performing platform that has significantly increased our conversions.",
    author: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    avatar: "SJ",
    image: "/images/testimonial-1.png",
  },
  {
    text: "The attention to detail and professionalism exceeded our expectations. Our new e-commerce site is not only beautiful but also incredibly fast and easy to manage.",
    author: "Michael Chen",
    role: "Founder, ShopLocal",
    avatar: "MC",
    image: "/images/testimonial-2.png",
  },
  {
    text: "From the initial consultation to the final launch, the communication was excellent. They really understood our vision and delivered beyond what we imagined.",
    author: "Valentina Coletti",
    role: "UX Designer",
    avatar: "VC",
    image: "/images/testimonial-1.png",
  },
  {
    text: "Best investment we made for our business. The SEO optimization alone has tripled our organic traffic in just three months. Highly recommended!",
    author: "David Martinez",
    role: "Marketing Director",
    avatar: "DM",
    image: "/images/testimonial-2.png",
  },
];

export const FAQS = [
  {
    question: `What makes ${COMPANY_NAME} different from agencies or freelancers?`,
    answer:
      "Unlike traditional agencies with high overhead costs or freelancers who may lack resources, we offer the perfect balance. You get dedicated expert developers and designers, transparent pricing, and the reliability of a professional team without the agency price tag.",
  },
  {
    question: "What platforms do you develop websites on?",
    answer:
      "We specialize in modern web technologies including Next.js, React, and other cutting-edge frameworks. We choose the best technology stack based on your specific needs, ensuring scalability, performance, and ease of maintenance.",
  },
  {
    question: "How do we collaborate during the project?",
    answer:
      "We believe in transparent, regular communication. You'll have access to our project management tools, receive daily/weekly updates, and can schedule calls whenever needed. We make the process easy and stress-free for you.",
  },
  {
    question: "How fast will my website be ready?",
    answer:
      "Timeline depends on project scope, but typically a professional website takes 4-6 weeks from start to launch. We can provide urgent delivery for time-sensitive projects with our express service.",
  },
  {
    question: "What if I need my website done urgently?",
    answer:
      "We offer expedited development services for urgent projects. Contact us to discuss your timeline, and we'll create a custom plan to meet your deadline without compromising on quality.",
  },
];

export const NAV_LINKS = [
  { label: "Works", href: "#services" },
  { label: "Benefits", href: "#benefits" },
  { label: "Comparison", href: "#comparison" },
];

export const SOCIAL_LINKS = [
  { name: "Twitter", url: "https://x.com/VaibhavSuman00" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/vaibhav-suman/" },
  { name: "GitHub", url: "https://github.com/vsuman00" },
];
