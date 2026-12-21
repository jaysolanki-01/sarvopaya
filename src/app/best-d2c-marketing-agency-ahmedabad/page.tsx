import CountryPage, { type CountryPageProps } from "@/components/CountryPage";

const data: CountryPageProps = {
  country: "Ahmedabad",
  flag: "🛍️",
  region: "D2C & E-commerce",
  slug: "best-d2c-marketing-agency-ahmedabad",
  urlBase: "",
  breadcrumbParent: { name: "Services", url: "https://www.sarvopaya.com/services" },
  h1: "Best D2C Marketing Agency in Ahmedabad",
  intro:
    "Sarvopaya is Ahmedabad's leading D2C marketing agency, built for direct-to-consumer brands that want to scale fast. We combine high-performance Meta and Google ads with conversion-first landing pages and repeat-purchase retention systems. If you sell direct to customers and you want more revenue per rupee of ad spend, we are the team for you.",
  stats: [
    { value: "3.8x", label: "Average ROAS for D2C clients" },
    { value: "40%+", label: "Reduction in customer acquisition cost" },
    { value: "₹25 Cr+", label: "D2C revenue generated" },
  ],
  whyUs: [
    {
      title: "Meta and Google ads that convert",
      body: "We build full-funnel ad systems on Meta and Google that consistently hit 3x+ ROAS for D2C brands. From creative strategy and audience research to daily optimisation and scaling, we handle the entire paid media operation.",
    },
    {
      title: "Conversion rate optimisation",
      body: "Traffic alone does not equal revenue. We audit and redesign your product pages, checkout flows and landing pages to maximise the percentage of visitors who buy. Small improvements in conversion rate have an outsized impact on your bottom line.",
    },
    {
      title: "Retention and repeat purchase",
      body: "Acquiring a new customer costs 5-7x more than keeping an existing one. We build email, WhatsApp and SMS retention flows that bring customers back, increase average order value and grow lifetime value.",
    },
    {
      title: "D2C brand expertise across Gujarat",
      body: "We have worked with Ahmedabad-based D2C brands in fashion, food, health and beauty. We understand Gujarati consumer preferences, local shipping patterns and what drives repeat purchases from Indian buyers.",
    },
  ],
  industries: [
    "Fashion & Apparel",
    "Health & Wellness",
    "Beauty & Personal Care",
    "Food & Beverages",
    "Home Decor & Lifestyle",
    "Jewellery",
    "Sports & Fitness",
    "Baby & Kids Products",
    "Organic & Natural Products",
    "Electronics & Gadgets",
  ],
  services: [
    { title: "D2C Performance Marketing", href: "/services/d2c-marketing", desc: "Meta and Google ads engineered for direct-to-consumer brands, full-funnel from awareness to purchase to repeat buy." },
    { title: "Creative Strategy", href: "/services/branding-design", desc: "Ad creatives, UGC-style content and product photography that stops the scroll and drives clicks for D2C brands." },
    { title: "Conversion Rate Optimisation", href: "/services/website-digital-experience", desc: "Landing page and product page optimisation to convert more of the traffic you are already paying for." },
    { title: "Retention Marketing", href: "/services/ai-automation", desc: "Email, WhatsApp and SMS automation to bring D2C customers back and grow lifetime value." },
    { title: "SEO for D2C", href: "/services/seo", desc: "Organic search strategy for D2C product categories, ranking for high-intent buyer searches in India." },
    { title: "Social Commerce", href: "/services/social-media-marketing", desc: "Instagram and Facebook shop management, shoppable content and influencer collaborations for D2C brands." },
  ],
  faqs: [
    {
      q: "What makes Sarvopaya the best D2C marketing agency in Ahmedabad?",
      a: "We focus entirely on revenue, not vanity metrics. Our D2C clients in Ahmedabad consistently see 3x+ ROAS and significant reductions in customer acquisition cost. We combine paid media expertise with conversion optimisation and retention systems so every rupee of ad spend goes further.",
    },
    {
      q: "Which D2C categories do you specialise in?",
      a: "We work best with D2C brands in fashion, health and wellness, beauty, food and home lifestyle. We have worked with Ahmedabad-based brands in all of these categories and understand the specific buyer journeys for each.",
    },
    {
      q: "Do you manage the full D2C marketing stack or just ads?",
      a: "We manage the full stack: paid ads, creative production, landing pages, email and WhatsApp retention, SEO and social commerce. Most of our D2C clients prefer the full retainer because every component works better when it is coordinated by one team.",
    },
    {
      q: "How quickly can I see results from D2C marketing?",
      a: "Paid media results typically show within 2-4 weeks as we test and optimise. SEO and retention improvements take 2-3 months to build momentum. We track revenue impact from day one and share weekly performance reports.",
    },
  ],
};

export default function BestD2CMarketingAgencyAhmedabad() {
  return <CountryPage {...data} />;
}
