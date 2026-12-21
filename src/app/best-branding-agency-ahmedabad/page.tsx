import CountryPage, { type CountryPageProps } from "@/components/CountryPage";

const data: CountryPageProps = {
  country: "Ahmedabad",
  flag: "✦",
  region: "Branding & Design",
  slug: "best-branding-agency-ahmedabad",
  urlBase: "",
  breadcrumbParent: { name: "Services", url: "https://www.sarvopaya.com/services" },
  h1: "Best Branding Agency in Ahmedabad",
  intro:
    "Sarvopaya is Ahmedabad's most creative branding agency, trusted by ambitious businesses to build identities that command attention. We design complete brand systems: logo, typography, colour, voice, and visual language that holds together across every touchpoint, from packaging to digital to events. If your brand does not look as good as your product, we fix that.",
  stats: [
    { value: "100+", label: "Brands built from scratch" },
    { value: "5★", label: "Average client rating" },
    { value: "12+", label: "Industries served in Gujarat" },
  ],
  whyUs: [
    {
      title: "Strategy-first brand design",
      body: "Great branding starts with strategy, not aesthetics. We research your market, your competitors and your customers before we design a single pixel. The result is a brand identity that is not just beautiful but positioned to win.",
    },
    {
      title: "Complete visual identity systems",
      body: "We build comprehensive brand systems, not just logos. Typography, colour palettes, iconography, photography direction, motion principles and a brand guidelines document that keeps your identity consistent as you grow.",
    },
    {
      title: "Design that scales with your business",
      body: "Whether you are a startup building your first brand or an established Ahmedabad business looking to refresh, our work is designed to scale. We build systems that work at a business card and a billboard.",
    },
    {
      title: "Ahmedabad business fluency",
      body: "We understand the Ahmedabad business culture, the value of trust, the importance of family heritage for many local brands and the aspiration driving Gujarat's new generation of entrepreneurs. Our branding work reflects this cultural intelligence.",
    },
  ],
  industries: [
    "Real Estate & Construction",
    "Healthcare & Clinics",
    "Education & EdTech",
    "Manufacturing & Industrial",
    "Retail & Consumer Goods",
    "Hospitality & Food",
    "Professional Services",
    "Fashion & Lifestyle",
    "Jewellery",
    "Technology Startups",
  ],
  services: [
    { title: "Brand Identity Design", href: "/services/branding-design", desc: "Logo, typography, colour system, iconography and brand guidelines built for long-term brand equity." },
    { title: "Brand Strategy", href: "/services/branding-design", desc: "Positioning, messaging, tone of voice and competitive differentiation that gives your brand a clear reason to exist." },
    { title: "Visual Identity System", href: "/services/branding-design", desc: "Complete visual language for all touchpoints: digital, print, packaging, signage and events." },
    { title: "Brand Films & Motion", href: "/services/branding-design", desc: "Brand films, explainer videos and motion graphics that tell your brand story with impact." },
    { title: "Print & Collateral Design", href: "/services/branding-design", desc: "Brochures, packaging, business cards, signage and all physical brand materials." },
    { title: "Digital Brand Experience", href: "/services/website-digital-experience", desc: "Website, app UI and social media templates that extend your brand identity into the digital world." },
  ],
  faqs: [
    {
      q: "What does a full branding project cost in Ahmedabad?",
      a: "A complete brand identity project (strategy, logo, visual system, guidelines) typically starts at Rs 1.5 lakh and goes up to Rs 8-10 lakh depending on scope, number of deliverables and depth of strategy work. We offer modular packages so you can start with the essentials and expand. Contact us for a detailed quote based on your specific needs.",
    },
    {
      q: "Do you work with startups or only established companies?",
      a: "We work with both. For startups, we build from scratch: brand strategy, naming guidance, full visual identity and launch assets. For established businesses, we handle brand refreshes and evolutions that modernise without losing existing brand equity. Some of our best work in Ahmedabad has been helping 20-year-old family businesses look contemporary while honouring their heritage.",
    },
    {
      q: "How long does a branding project take?",
      a: "A focused logo and brand identity project typically takes 3-5 weeks. A complete brand system with strategy, identity, guidelines, website and launch campaign takes 8-12 weeks. We always give you a timeline at the start of the project and hit it.",
    },
    {
      q: "Will I own the brand assets you create?",
      a: "Yes. All brand assets, source files and intellectual property we create for you belong to you on completion and payment. We provide all working files in standard formats (AI, PDF, PNG, SVG) so you are never locked in.",
    },
  ],
};

export default function BestBrandingAgencyAhmedabad() {
  return <CountryPage {...data} />;
}
