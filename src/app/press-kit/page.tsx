import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Press Kit | Sarvopaya",
  description:
    "Facts, boilerplate, logo files and founder information for journalists, event organisers and anyone writing about Sarvopaya.",
  alternates: { canonical: "https://www.sarvopaya.com/press-kit" },
};

const facts = [
  { label: "Company",          value: "Sarvopaya Private Limited" },
  { label: "Brand",            value: "Sarvopaya" },
  { label: "Founded",          value: "2022, Ahmedabad, India" },
  { label: "Founder",          value: "Jay Solanki", href: "/author/jay-solanki" },
  { label: "Office",           value: "C-1102, PNTC, Times Of India Press Road, Vejalpur, Ahmedabad 380015, India" },
  { label: "Services",         value: "Performance marketing · SEO & AEO · AI automation · D2C growth · Website development · Growth consulting" },
  { label: "Clients",          value: "D2C brands, startups, B2B SaaS and manufacturers" },
  { label: "Markets",          value: "India · United States · United Kingdom · UAE" },
  { label: "Track record",     value: "50+ brands · ₹50 Cr+ ad budget managed · 7X average ROAS" },
  { label: "Partners",         value: "Google Partner · Meta Partner" },
  { label: "Press contact",    value: "jay@sarvopaya.com", href: "mailto:jay@sarvopaya.com" },
  { label: "Website",          value: "www.sarvopaya.com", href: "https://www.sarvopaya.com" },
];

const stats = [
  { value: "50+",    label: "Brands Scaled" },
  { value: "7X",     label: "Average ROAS" },
  { value: "₹50 Cr+", label: "Ad Budget Managed" },
  { value: "4",      label: "Countries Served" },
];

const profiles = [
  { label: "LinkedIn",  href: "https://www.linkedin.com/company/sarvopaya/" },
  { label: "Instagram", href: "https://www.instagram.com/sarvopaya/" },
  { label: "Facebook",  href: "https://www.facebook.com/profile.php?id=61590305765567" },
  { label: "Reddit",    href: "https://www.reddit.com/user/sarvopaya/" },
];

export default function PressKit() {
  return (
    <main className="min-h-screen">

      {/* ── Hero ── */}
      <section className="bg-black pt-32 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-1.5 text-xs text-white/35">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/60">Press Kit</span>
          </nav>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Company</p>
          <h1 className="font-heading text-6xl font-black leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
            Press Kit
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-7 text-white/50">
            Facts, the boilerplate, the logo and the founder — for journalists, event
            organisers and anyone writing about Sarvopaya.
          </p>

          {/* Stats strip */}
          <div className="mt-14 grid grid-cols-2 gap-px bg-white/8 overflow-hidden rounded-2xl sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center justify-center gap-1.5 bg-black px-6 py-8 text-center">
                <span className="font-heading text-4xl font-black text-white sm:text-5xl">
                  {s.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">

            {/* ── Left: Facts table ── */}
            <div className="lg:col-span-1">
              <h2 className="mb-6 font-heading text-2xl font-black text-black">Facts</h2>
              <div className="divide-y divide-black/8">
                {facts.map((f) => (
                  <div key={f.label} className="py-4">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-black/35">
                      {f.label}
                    </p>
                    {f.href ? (
                      <a
                        href={f.href}
                        className="text-sm leading-6 text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
                        {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {f.value}
                      </a>
                    ) : (
                      <p className="text-sm leading-6 text-black/70">{f.value}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Profiles */}
              <div className="mt-10">
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-black/35">Social profiles</h3>
                <div className="flex flex-col gap-2">
                  {profiles.map((p) => (
                    <a
                      key={p.label}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[var(--accent)] hover:opacity-75 transition-opacity"
                    >
                      {p.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: Boilerplate + Founder + Logo ── */}
            <div className="lg:col-span-2 flex flex-col gap-14">

              {/* Boilerplate */}
              <div>
                <h2 className="mb-4 font-heading text-2xl font-black text-black">Boilerplate</h2>
                <p className="text-base leading-8 text-black/60">
                  Sarvopaya is a digital growth and AI automation agency based in Ahmedabad, India.
                  We help D2C brands, startups and B2B companies grow through performance marketing
                  (Meta & Google Ads), SEO & AEO, AI-powered automation, website development and
                  full-funnel growth consulting. We manage ₹50 Cr+ in ad budgets, deliver an average
                  7X ROAS and serve clients across India, the US, the UK and the UAE.
                </p>
                <p className="mt-4 text-sm text-black/40 italic">
                  Feel free to use this text as-is in articles, speaker bios or event listings.
                </p>
              </div>

              {/* Founder */}
              <div>
                <h2 className="mb-4 font-heading text-2xl font-black text-black">Founder</h2>
                <p className="text-base leading-8 text-black/60">
                  Sarvopaya was founded and is led by{" "}
                  <Link
                    href="/author/jay-solanki"
                    className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
                  >
                    Jay Solanki
                  </Link>
                  . Jay has spent years in performance marketing and digital growth, working with brands
                  across India and internationally. He started Sarvopaya to bring together creative
                  strategy, data-driven media buying and AI automation under one roof.
                </p>
                <Link
                  href="/author/jay-solanki"
                  className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:opacity-75 transition-opacity"
                >
                  Full bio & headshots →
                </Link>
              </div>

              {/* Partner Badges */}
              <div>
                <h2 className="mb-4 font-heading text-2xl font-black text-black">Partner Badges</h2>
                <p className="mb-6 text-sm leading-6 text-black/50">
                  Official certifications. Use with attribution to Sarvopaya.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <Image
                    src="/images/badge-google-partner.png"
                    alt="Google Partner"
                    width={200}
                    height={80}
                    className="h-16 w-auto object-contain"
                  />
                  <Image
                    src="/images/badge-meta-partner.png"
                    alt="Meta Business Partner"
                    width={160}
                    height={160}
                    className="h-20 w-auto object-contain"
                  />
                </div>
              </div>

              {/* Logo */}
              <div>
                <h2 className="mb-2 font-heading text-2xl font-black text-black">Logo</h2>
                <p className="mb-6 text-sm leading-6 text-black/50">
                  Use the full wordmark. Do not use the icon mark alone without written permission.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <a
                    href="/images/Logo_white.png"
                    download="Sarvopaya-Logo-White.png"
                    className="group flex flex-col gap-3 overflow-hidden rounded-2xl border border-black/8 bg-black p-8 transition-opacity hover:opacity-80"
                  >
                    <Image
                      src="/images/Logo_white.png"
                      alt="Sarvopaya — white wordmark"
                      width={320}
                      height={64}
                      className="h-10 w-auto object-contain"
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-white/35">White wordmark — dark backgrounds</p>
                      <span className="text-xs text-white/35 group-hover:text-white/60 transition-colors">↓ PNG</span>
                    </div>
                  </a>
                  <a
                    href="/images/Logo_black.png"
                    download="Sarvopaya-Logo-Black.png"
                    className="group flex flex-col gap-3 overflow-hidden rounded-2xl border border-black/10 bg-[#f4f4f4] p-8 transition-opacity hover:opacity-80"
                  >
                    <Image
                      src="/images/Logo_black.png"
                      alt="Sarvopaya — black wordmark"
                      width={320}
                      height={64}
                      className="h-10 w-auto object-contain"
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-black/40">Black wordmark — light backgrounds</p>
                      <span className="text-xs text-black/40 group-hover:text-black/60 transition-colors">↓ PNG</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Results */}
              <div>
                <h2 className="mb-4 font-heading text-2xl font-black text-black">Results</h2>
                <p className="text-base leading-8 text-black/60">
                  Real client results, brand names kept private.{" "}
                  <Link
                    href="/case-studies"
                    className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
                  >
                    See the case studies →
                  </Link>
                </p>
              </div>

              {/* Contact */}
              <div className="rounded-2xl bg-black p-8">
                <h2 className="mb-3 font-heading text-2xl font-black text-white">Get in touch</h2>
                <p className="mb-5 text-sm leading-7 text-white/50">
                  For press inquiries, speaker requests or media partnerships reach Jay directly.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="mailto:jay@sarvopaya.com"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                  >
                    jay@sarvopaya.com
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white hover:border-white/40 transition-colors"
                  >
                    Book a call
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
