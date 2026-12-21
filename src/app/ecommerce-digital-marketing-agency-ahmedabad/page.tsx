import CountryPage, { type CountryPageProps } from "@/components/CountryPage";

const data: CountryPageProps = {
  country: "Ahmedabad",
  flag: "🛒",
  region: "Ecommerce Marketing",
  slug: "ecommerce-digital-marketing-agency-ahmedabad",
  urlBase: "",
  breadcrumbParent: { name: "Services", url: "https://www.sarvopaya.com/services" },
  h1: "Ecommerce Digital Marketing Agency in Ahmedabad",
  intro:
    "Sarvopaya is Ahmedabad's leading ecommerce digital marketing agency. We help online stores grow revenue with performance-focused Meta Ads, Google Shopping campaigns, SEO and conversion rate optimisation. Whether you sell on Shopify, your own website or a marketplace, we build the systems that drive consistent, scalable online sales.",
  stats: [
    { value: "4.2x", label: "Average ROAS for ecommerce clients" },
    { value: "35%", label: "Average increase in online revenue" },
    { value: "₹30 Cr+", label: "Ecommerce GMV generated" },
  ],
  whyUs: [
    {
      title: "Google Shopping and Performance Max",
      body: "We build and manage Google Shopping and Performance Max campaigns that put your products in front of buyers at the moment they are ready to purchase. Our campaigns consistently outperform industry ROAS benchmarks for Indian ecommerce categories.",
    },
    {
      title: "Meta product catalogue ads",
      body: "Dynamic product ads on Meta retarget visitors who viewed or added to cart but did not purchase. We set up full Meta catalogue campaigns with audience segmentation that recovers lost sales and scales to new buyers profitably.",
    },
    {
      title: "Ecommerce SEO that drives organic revenue",
      body: "We optimise product pages, category pages and site structure for high-intent ecommerce searches. Ranking organically reduces your dependence on paid ads and compounds your returns over time.",
    },
    {
      title: "Conversion optimisation for Indian buyers",
      body: "We understand how Indian consumers shop online: payment preferences, trust signals, COD vs prepaid behaviour and mobile checkout patterns. Our CRO work is built for Indian ecommerce, not borrowed from Western playbooks.",
    },
  ],
  industries: [
    "Fashion & Apparel",
    "Electronics & Gadgets",
    "Health & Wellness",
    "Beauty & Personal Care",
    "Home Furnishing & Decor",
    "Food & Gourmet",
    "Jewellery & Accessories",
    "Sports & Fitness",
    "Baby & Kids",
    "Books & Stationery",
  ],
  services: [
    { title: "Google Shopping Ads", href: "/services/d2c-marketing", desc: "Product listing ads and Performance Max campaigns that put your products in front of high-intent buyers on Google." },
    { title: "Meta Ecommerce Ads", href: "/services/d2c-marketing", desc: "Dynamic product ads, catalogue campaigns and retargeting on Facebook and Instagram to recover abandoned carts and scale new customer acquisition." },
    { title: "Ecommerce SEO", href: "/services/seo", desc: "Product and category page SEO, site architecture and content that ranks for high-intent ecommerce searches in India." },
    { title: "Conversion Rate Optimisation", href: "/services/website-digital-experience", desc: "Checkout flow, product page and landing page optimisation to convert more visitors into paying customers." },
    { title: "Email & WhatsApp for Ecommerce", href: "/services/ai-automation", desc: "Abandoned cart recovery, post-purchase sequences and win-back flows to increase customer lifetime value." },
    { title: "Marketplace Marketing", href: "/services/d2c-marketing", desc: "Amazon and Flipkart seller account management, listing optimisation and sponsored ads for Indian marketplace sellers." },
  ],
  faqs: [
    {
      q: "Do you work with Shopify stores based in Ahmedabad?",
      a: "Yes. Shopify is our most common platform for D2C ecommerce clients. We integrate with Shopify for ad tracking, conversion optimisation, email and analytics. We also work with WooCommerce, custom storefronts and Indian platforms like Dukaan and OpenCart.",
    },
    {
      q: "What ROAS can I expect from ecommerce ads?",
      a: "Our ecommerce clients in Ahmedabad typically see 3-5x ROAS on Meta and Google within the first 60-90 days. The final number depends on your product category, margin, average order value and how well your store converts. We track revenue, not just clicks, and optimise for real business outcomes.",
    },
    {
      q: "Do you manage marketplaces like Amazon and Flipkart?",
      a: "Yes. We manage sponsored product ads, listing SEO and account health for Amazon and Flipkart sellers in Ahmedabad and across Gujarat. If you sell on multiple channels, we coordinate the marketing across all of them.",
    },
    {
      q: "How do you handle ecommerce tracking and attribution?",
      a: "We set up proper server-side tracking, Google Analytics 4 ecommerce events and Meta Conversions API so you have accurate data even with iOS privacy changes. Attribution is a constant challenge in ecommerce and we invest heavily in getting it right so you can make confident scaling decisions.",
    },
  ],
};

export default function EcommerceDigitalMarketingAgencyAhmedabad() {
  return <CountryPage {...data} />;
}
