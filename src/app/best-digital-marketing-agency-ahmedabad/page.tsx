import CountryPage, { type CountryPageProps } from "@/components/CountryPage";

const data: CountryPageProps = {
  country: "Ahmedabad",
  flag: "🏙️",
  region: "Gujarat, India",
  slug: "best-digital-marketing-agency-ahmedabad",
  urlBase: "",
  breadcrumbParent: { name: "Services", url: "https://www.sarvopaya.com/services" },
  h1: "Best Digital Marketing Agency in Ahmedabad",
  intro:
    "Sarvopaya is Ahmedabad's fastest-growing digital marketing agency, trusted by local businesses to deliver real growth. From performance ads on Meta and Google to SEO and AI automation, we build full-funnel strategies tailored to the Ahmedabad market. No outsourcing, no cookie-cutter campaigns, just data-driven execution from a team that understands how Gujarat businesses buy and sell.",
  stats: [
    { value: "50+", label: "Ahmedabad clients served" },
    { value: "3x", label: "Average ROAS delivered" },
    { value: "₹50 Cr+", label: "Revenue driven for clients" },
  ],
  whyUs: [
    {
      title: "Ahmedabad market expertise",
      body: "We understand the Ahmedabad buyer, local festivals, regional seasonality, Gujarati consumer behaviour and the specific ad benchmarks for this market. Our campaigns are built for Ahmedabad, not copy-pasted from a global template.",
    },
    {
      title: "Full-funnel digital strategy",
      body: "From brand awareness to purchase conversion, we plan and execute every stage of the marketing funnel. Meta ads, Google Search, YouTube, SEO, email and WhatsApp automation. No single-channel thinking, just holistic growth.",
    },
    {
      title: "Transparent reporting, no fluff",
      body: "Every campaign comes with a clear dashboard: impressions, clicks, leads, cost per acquisition and revenue. You see exactly where your money goes and what it returns. No vanity metrics, no confusing agency jargon.",
    },
    {
      title: "In-house team, Ahmedabad-based",
      body: "Our strategists, designers, copywriters and media buyers are all in-house. We do not outsource your work to freelancers. You get a dedicated team that knows your business and your city.",
    },
  ],
  industries: [
    "Textiles & Apparel",
    "Pharmaceuticals",
    "Real Estate & Construction",
    "Manufacturing & Industrial",
    "Retail & E-commerce",
    "Education & EdTech",
    "Healthcare & Clinics",
    "Food & Hospitality",
    "Jewellery & Lifestyle",
    "IT & SaaS Startups",
  ],
  services: [
    { title: "Performance Marketing", href: "/services/d2c-marketing", desc: "Meta and Google campaigns tuned for Ahmedabad CPMs, local audience targeting and high-ROAS conversion funnels." },
    { title: "SEO", href: "/services/seo", desc: "Rank on Google for Ahmedabad searches, local SEO, Maps optimisation and content built for Gujarat audiences." },
    { title: "Social Media Marketing", href: "/services/social-media-marketing", desc: "Instagram, Facebook and LinkedIn organic and paid social built for Ahmedabad's vibrant business community." },
    { title: "AI Automation", href: "/services/ai-automation", desc: "WhatsApp flows, CRM automation and AI-powered lead nurturing built for Indian businesses." },
    { title: "Branding & Design", href: "/services/branding-design", desc: "Brand identity and creative assets that communicate trust and quality to your Ahmedabad customers." },
    { title: "Website & Digital Experience", href: "/services/website-digital-experience", desc: "Fast, conversion-optimised websites designed for the Indian digital buyer journey." },
  ],
  faqs: [
    {
      q: "Why is Sarvopaya the best digital marketing agency in Ahmedabad?",
      a: "We combine local market knowledge of Ahmedabad with world-class digital execution. Our team has driven over Rs 50 crore in revenue for clients across Gujarat, using performance marketing, SEO and AI automation strategies tailored to the Indian market. Every campaign is built in-house, with full transparency on results.",
    },
    {
      q: "What industries do you serve in Ahmedabad?",
      a: "We work with businesses across Ahmedabad's key industries: textiles, pharmaceuticals, real estate, retail, education, healthcare, food and hospitality, jewellery and IT startups. If your business is in Ahmedabad and you need more customers, we can help.",
    },
    {
      q: "How much does digital marketing cost in Ahmedabad?",
      a: "Our retainers for Ahmedabad businesses typically start at Rs 25,000 per month for a focused channel (SEO or one paid channel) and go up to Rs 1-2 lakh per month for full-service performance marketing, SEO, social and automation. We always recommend starting with a free audit to identify the highest-ROI channels for your specific business.",
    },
    {
      q: "Do you offer a free consultation for Ahmedabad businesses?",
      a: "Yes. We offer a free 30-minute strategy session for Ahmedabad businesses where we review your current digital presence, identify quick wins and outline a tailored growth plan. Book directly from our contact page.",
    },
  ],
};

export default function BestDigitalMarketingAgencyAhmedabad() {
  return <CountryPage {...data} />;
}
