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
  { label: "Name",           value: "Sarvopaya Private Limited" },
  { label: "Brand",          value: "Sarvopaya" },
  { label: "Founder",        value: "Jay Solanki", href: "/author/jay-solanki" },
  { label: "Office",         value: "C-1102, PNTC, Times Of India Press Road, Vejalpur, Ahmedabad, Gujarat 380015, India" },
  {
    label: "What we do",
    value:
      "Performance marketing (Meta & Google Ads), SEO & AEO, AI automation, D2C growth marketing, website development, growth consulting",
  },
  { label: "Who we work with", value: "D2C brands, startups, B2B SaaS and manufacturers across India, US, UK & UAE" },
  { label: "Partners",       value: "Google Partner · Meta Partner" },
  {
    label: "Track record",
    value: "50+ brands scaled · ₹5 Cr+ ad budget managed · 7X average ROAS",
  },
  { label: "Email",          value: "jay@sarvopaya.com", href: "mailto:jay@sarvopaya.com" },
  { label: "Website",        value: "www.sarvopaya.com", href: "https://www.sarvopaya.com" },
];

const profiles = [
  { label: "LinkedIn",  href: "https://www.linkedin.com/company/sarvopaya/" },
  { label: "Instagram", href: "https://www.instagram.com/sarvopaya/" },
  { label: "Facebook",  href: "https://www.facebook.com/profile.php?id=61590305765567" },
  { label: "Reddit",    href: "https://www.reddit.com/user/sarvopaya/" },
];

export default function PressKit() {
  return (
    <main className="min-h-screen bg-white">
      {/* ── Breadcrumb ── */}
      <div className="mx-auto max-w-2xl px-5 pt-10 sm:px-6">
        <nav className="flex items-center gap-1.5 text-xs text-black/40">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <span className="text-black/70">Press kit</span>
        </nav>
      </div>

      <div className="mx-auto max-w-2xl px-5 pb-24 pt-8 sm:px-6">

        {/* ── Category tag ── */}
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Company</p>

        {/* ── Title ── */}
        <h1 className="mt-3 font-heading text-5xl font-black leading-tight tracking-tight text-black sm:text-6xl">
          Press kit
        </h1>
        <p className="mt-4 text-base leading-7 text-black/55 max-w-lg">
          Facts, the boilerplate, the logo and the founder, for journalists, event organisers and
          anyone writing about Sarvopaya.
        </p>

        <hr className="my-10 border-black/10" />

        {/* ── Boilerplate ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Boilerplate</h2>
          <p className="text-base leading-7 text-black/70">
            Sarvopaya is a digital growth and AI automation agency based in Ahmedabad, India. We help
            D2C brands, startups and B2B companies grow through performance marketing (Meta & Google
            Ads), SEO & AEO, AI-powered automation, website development and full-funnel growth
            consulting. We manage ₹5 Cr+ in ad budgets, deliver an average 7X ROAS and serve clients
            across India, the US, the UK and the UAE.
          </p>
        </section>

        {/* ── Facts ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Facts</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th className="pb-2 pr-6 text-left text-[11px] font-bold uppercase tracking-widest text-black/35 w-32">
                  Fact
                </th>
                <th className="pb-2 text-left text-[11px] font-bold uppercase tracking-widest text-black/35">
                  Detail
                </th>
              </tr>
            </thead>
            <tbody>
              {facts.map((f) => (
                <tr key={f.label} className="border-b border-black/6 align-top">
                  <td className="py-3 pr-6 font-semibold text-black/80 leading-6 w-32 shrink-0">
                    {f.label}
                  </td>
                  <td className="py-3 leading-6 text-black/60">
                    {f.href ? (
                      <a
                        href={f.href}
                        className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
                        {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {f.value}
                      </a>
                    ) : (
                      f.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ── Founder ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Founder</h2>
          <p className="text-base leading-7 text-black/70">
            Sarvopaya was founded and is led by{" "}
            <Link href="/author/jay-solanki" className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity">
              Jay Solanki
            </Link>
            . Jay has spent years in performance marketing and digital growth, working with brands
            across India and internationally. He started Sarvopaya to bring together creative strategy,
            data-driven media buying and AI automation under one roof.{" "}
            <Link href="/author/jay-solanki" className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity">
              More about Jay →
            </Link>
          </p>
        </section>

        {/* ── Logo ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Logo</h2>
          <p className="mb-6 text-sm leading-6 text-black/55">
            Please use the full wordmark. Do not use the icon mark on its own without written
            permission.
          </p>

          <div className="flex flex-col gap-4">
            {/* Light version */}
            <div className="flex flex-col gap-3 overflow-hidden rounded-xl border border-black/10 bg-black p-6">
              <Image
                src="/images/Logo_white.png"
                alt="Sarvopaya — white logo on dark background"
                width={400}
                height={80}
                className="h-10 w-auto object-contain"
              />
              <p className="text-xs text-white/40">White wordmark — for dark backgrounds</p>
            </div>

            {/* Dark version */}
            <div className="flex flex-col gap-3 overflow-hidden rounded-xl border border-black/10 bg-white p-6">
              <Image
                src="/images/Logo_black.png"
                alt="Sarvopaya — black logo on light background"
                width={400}
                height={80}
                className="h-10 w-auto object-contain"
              />
              <p className="text-xs text-black/40">Black wordmark — for light backgrounds</p>
            </div>
          </div>
        </section>

        {/* ── Results ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Results</h2>
          <p className="text-base leading-7 text-black/70">
            Real client results, brand names kept private.{" "}
            <Link
              href="/case-studies"
              className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
            >
              See the case studies →
            </Link>
          </p>
        </section>

        {/* ── Profiles ── */}
        <section className="mb-12">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Profiles</h2>
          <ul className="flex flex-col gap-1.5">
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Contact ── */}
        <section className="mb-0">
          <h2 className="mb-4 font-heading text-2xl font-bold text-black">Contact</h2>
          <p className="text-base leading-7 text-black/70">
            Press and partnerships:{" "}
            <a
              href="mailto:jay@sarvopaya.com"
              className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
            >
              jay@sarvopaya.com
            </a>
            {"  ·  "}
            Brands:{" "}
            <Link
              href="/contact"
              className="text-[var(--accent)] underline underline-offset-2 hover:opacity-75 transition-opacity"
            >
              book a call
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
