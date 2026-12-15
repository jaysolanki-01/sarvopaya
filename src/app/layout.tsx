import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookMeeting from "@/components/BookMeeting";
import LeadPopup from "@/components/LeadPopup";
import CookieBanner from "@/components/CookieBanner";
import { AnimationProviders } from "@/components/animation";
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
    "AI automation agency",
    "AI automation agency India",
    "growth marketing agency",
    "digital marketing agency India",
    "performance marketing agency",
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
    title: "AI Automation & Growth Marketing Agency India | Sarvopaya",
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/images/homepage-og.webp",
        width: 1512,
        height: 756,
        alt: "Sarvopaya — Creative. Technology. AI. Complete digital solutions for ambitious brands.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Growth Marketing Agency India | Sarvopaya",
    description: siteDescription,
    images: ["/images/homepage-og.webp"],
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
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.sarvopaya.com/#localbusiness",
  name: "Sarvopaya",
  alternateName: "Sarvopaya Digital",
  disambiguatingDescription: "Sarvopaya is a digital growth and AI automation agency based in Ahmedabad, India — distinct from Sarvodaya.",
  url: siteUrl,
  logo: `${siteUrl}/images/Main_icon.png`,
  image: `${siteUrl}/images/Main_icon.png`,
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
  sameAs: [
    "https://www.linkedin.com/company/sarvopaya/",
    "https://www.instagram.com/sarvopaya/",
    "https://www.facebook.com/profile.php?id=61590305765567",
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.sarvopaya.com/#organization",
  name: siteName,
  alternateName: "Sarvopaya Digital",
  disambiguatingDescription: "Sarvopaya is a digital growth and AI automation agency based in Ahmedabad, India — distinct from Sarvodaya.",
  url: siteUrl,
  logo: `${siteUrl}/images/Main_icon.png`,
  description: siteDescription,
  email: "jay@sarvopaya.com",
  telephone: "+91-92655-03415",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-1102, PNTC, Times Of India Press Road, Vejalpur",
    addressLocality: "Ahmedabad",
    postalCode: "380015",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "jay@sarvopaya.com",
      telephone: "+91-92655-03415",
      areaServed: ["IN", "US", "GB", "AE", "SA", "AU", "CA", "SG", "DE"],
      availableLanguage: ["en", "de"],
    },
  ],
  areaServed: ["IN", "US", "GB", "AE", "SA", "AU", "CA", "SG", "DE"],
  sameAs: [
    "https://www.linkedin.com/company/sarvopaya/",
    "https://www.instagram.com/sarvopaya/",
    "https://www.facebook.com/profile.php?id=61590305765567",
    "https://www.reddit.com/user/sarvopaya/",
  ],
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
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.sarvopaya.com/?s={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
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

        {/* Google reCAPTCHA v3 */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
          <script
            src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
            async
            defer
          />
        )}

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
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
        <AnimationProviders>
          <Navbar />
          <div className="relative z-10 bg-background">{children}</div>
          <Footer />

        </AnimationProviders>
        <BookMeeting />
        <LeadPopup />
        <CookieBanner />

        {/* WhatsApp floating button */}
        <div className="fixed bottom-6 right-6 z-50">
          {/* pulsing ring */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full animate-ping opacity-60"
            style={{ background: "#25D366" }}
          />
          <a
            href="https://wa.me/919265503415"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50"
            style={{ background: "#25D366" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-white" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.528 5.845L.057 23.43a.75.75 0 0 0 .924.924l5.594-1.474A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.73 9.73 0 0 1-4.964-1.357l-.355-.213-3.685.97.986-3.595-.232-.37A9.718 9.718 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
            </svg>
          </a>
        </div>
      </body>
    </html>
  );
}
