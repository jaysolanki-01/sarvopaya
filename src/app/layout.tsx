import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};
import { ConditionalShell } from "@/components/ConditionalShell";
import { HtmlLangPatcher } from "@/components/HtmlLangPatcher";
import "./globals.css";

const siteUrl = "https://www.sarvopaya.com";
const siteName = "Sarvopaya";
const siteDescription =
  "Sarvopaya is a digital growth partner helping businesses grow through performance marketing, SEO, website development, creative media, AI and automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sarvopaya | Digital Growth, Marketing & AI Automation Agency",
    template: "%s | Sarvopaya",
  },
  description: siteDescription,
  keywords: [
    "growth marketing agency",
    "growth marketing agency India",
    "digital marketing agency India",
    "performance marketing agency India",
    "AI automation agency India",
    "n8n automation agency",
    "lead generation agency India",
  ],
  authors: [{ name: "Sarvopaya" }],
  alternates: {
    canonical: "https://www.sarvopaya.com",
    languages: {
      "en": "https://www.sarvopaya.com",
      "x-default": "https://www.sarvopaya.com",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: "Sarvopaya | Make the Audience Move.",
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Make the Audience Move. Creative Media · Technology · AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarvopaya | Make the Audience Move.",
    description: siteDescription,
    images: ["/images/og-image.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/icon_mark.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/icon_mark.png",
  },
  verification: {
    google: "2SYm5cFKe3bzUEdnyfyVHLcC2kbqsYrRm4luQ41GMJc",
    other: {
      "business-profile-verification": "Kb1Zu-vAnFBpAf212i0xpVA0-dWo913NB8M3lKaZFiY",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  "@id": "https://www.sarvopaya.com/#organization",
  name: siteName,
  alternateName: "Sarvopaya Digital",
  disambiguatingDescription: "Sarvopaya is a digital growth and AI automation agency based in Ahmedabad, India — distinct from Sarvodaya.",
  url: siteUrl,
  legalName: "Sarvopaya Private Limited",
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/icon_mark.png`,
    width: 748,
    height: 719,
  },
  image: `${siteUrl}/images/icon_mark.png`,
  founder: {
    "@type": "Person",
    "@id": "https://www.sarvopaya.com/author/jay-solanki#jay-solanki",
    name: "Jay Solanki",
  },
  description: siteDescription,
  email: "jay@sarvopaya.com",
  telephone: "+91-92655-03415",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-1102, PNTC, Times Of India Press Road, Vejalpur",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380015",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.0009,
    longitude: 72.5169,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "jay@sarvopaya.com",
      telephone: "+91-92655-03415",
      areaServed: ["IN", "US", "GB", "AE", "SA", "AU", "CA", "SG"],
      availableLanguage: ["en"],
    },
  ],
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Singapore" },
  ],
  foundingDate: "2022",
  slogan: "Make the Audience Move.",
  hasMap: "https://maps.google.com/?q=23.0009,72.5169",
  knowsAbout: [
    "D2C marketing",
    "performance marketing",
    "search engine optimisation",
    "AI answer engine optimisation",
    "AI automation",
    "n8n workflow automation",
    "ecommerce growth",
    "conversion rate optimisation",
    "Meta Ads",
    "Google Ads",
    "server-side tracking",
    "first-party data strategy",
    "brand identity design",
    "growth strategy consulting",
  ],
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.sarvopaya.com/contact",
      inLanguage: "en",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: {
      "@type": "Reservation",
      name: "Book a Free Strategy Call",
    },
  },
  sameAs: [
    "https://www.linkedin.com/company/sarvopaya/",
    "https://www.instagram.com/sarvopaya/",
    "https://www.facebook.com/profile.php?id=61590305765567",
    "https://www.reddit.com/user/sarvopaya/",
    "https://x.com/sarvopaya",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing & AI Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Performance Advertising" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO & GEO" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Automation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "D2C Marketing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website & Digital Experience" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Growth Consulting" } },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.sarvopaya.com/#website",
  name: "Sarvopaya",
  alternateName: [
    "Sarvopaya Digital",
    "sarvopaya.com",
  ],
  url: "https://www.sarvopaya.com/",
  inLanguage: "en",
  publisher: { "@id": "https://www.sarvopaya.com/#organization" },
  sameAs: [
    "https://www.linkedin.com/company/sarvopaya/",
    "https://www.instagram.com/sarvopaya/",
    "https://x.com/sarvopaya",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        <meta name="business-profile-verification" content="Kb1Zu-vAnFBpAf212i0xpVA0-dWo913NB8M3lKaZFiY" />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MTGRSVDB');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Analytics 4 + Google Ads — conversion tracking */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Y7QVWVVC7S" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18621153647" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','G-Y7QVWVVC7S');
gtag('config','AW-18621153647');

function gtag_report_conversion(url){
  var cb=function(){if(typeof url!='undefined'){window.location=url;}};
  gtag('event','conversion',{'send_to':'AW-18621153647/9p98CJ_08ccdEO-Coa9F','event_callback':cb});
  return false;
}

document.addEventListener('click',function(e){
  var a=e.target.closest('a');
  if(!a)return;
  var href=a.getAttribute('href')||'';
  if(href.startsWith('tel:')||href.includes('wa.me')){
    gtag_report_conversion();
  }
});
            `.trim(),
          }}
        />
        {/* End Google Ads */}

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MTGRSVDB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <HtmlLangPatcher />
        <ConditionalShell>{children}</ConditionalShell>
      </body>
    </html>
  );
}
