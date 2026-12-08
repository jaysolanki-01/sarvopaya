"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const sections = [
  { id: "acceptance",        title: "1. Acceptance of Terms" },
  { id: "services",          title: "2. Services" },
  { id: "eligibility",       title: "3. Eligibility & Accounts" },
  { id: "ip",                title: "4. Intellectual Property" },
  { id: "client-content",    title: "5. Client Content & Data" },
  { id: "payments",          title: "6. Payments & Fees" },
  { id: "confidentiality",   title: "7. Confidentiality" },
  { id: "disclaimers",       title: "8. Disclaimers" },
  { id: "liability",         title: "9. Limitation of Liability" },
  { id: "indemnification",   title: "10. Indemnification" },
  { id: "termination",       title: "11. Termination" },
  { id: "governing-law",     title: "12. Governing Law" },
  { id: "changes",           title: "13. Changes to These Terms" },
  { id: "contact",           title: "14. Contact Us" },
];

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState<string>("acceptance");
  const [readProgress, setReadProgress]   = useState<number>(0);
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / totalHeight) * 100))));
      }
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileTocOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Reading progress bar */}
      <div
        className="fixed top-0 left-0 z-50 h-0.5 bg-accent transition-all duration-150"
        style={{ width: `${readProgress}%` }}
      />

      {/* Hero */}
      <section className="relative border-b border-white/10 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="mb-4 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              Legal
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-base text-white/50">
              Last updated: 8 December 2024 &nbsp;·&nbsp; Effective: 8 December 2024
            </p>
            <p className="mt-4 max-w-2xl text-base text-white/70">
              These Terms &amp; Conditions govern your access to and use of{" "}
              <strong className="text-white">sarvopaya.com</strong> and all services offered by{" "}
              <strong className="text-white">Sarvopaya</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;). By using our website or engaging our services you agree to these
              terms in full.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Body: sidebar TOC + content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:flex lg:gap-12 lg:px-8">

        {/* Mobile TOC toggle */}
        <div className="mb-6 lg:hidden">
          <button
            onClick={() => setMobileTocOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white"
          >
            <span>Table of Contents</span>
            <svg
              className={`h-4 w-4 transition-transform ${mobileTocOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {mobileTocOpen && (
            <nav className="mt-2 rounded-xl border border-white/10 bg-white/5 p-4">
              <ul className="space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => scrollTo(s.id, e)}
                      className={`block rounded px-3 py-2 text-sm transition-colors ${
                        activeSection === s.id
                          ? "bg-accent/10 text-accent"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Desktop sticky sidebar */}
        <aside className="hidden lg:block lg:w-72 xl:w-80 shrink-0">
          <div className="sticky top-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/30">
              Contents
            </p>
            <nav>
              <ul className="space-y-0.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => scrollTo(s.id, e)}
                      className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                        activeSection === s.id
                          ? "bg-accent/10 font-medium text-accent"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-xs text-white/30">Reading progress</p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${readProgress}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-white/30">{readProgress}%</p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 prose prose-invert prose-sm max-w-none
          prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-white
          prose-p:text-white/70 prose-li:text-white/70 prose-strong:text-white
          prose-a:text-accent prose-a:no-underline hover:prose-a:underline">

          <Section id="acceptance" title="1. Acceptance of Terms">
            <p>
              By accessing or using the Sarvopaya website (<strong>sarvopaya.com</strong>), booking
              a consultation, or engaging Sarvopaya for any service, you confirm that you have read,
              understood, and agree to be bound by these Terms &amp; Conditions and our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>
            <p>
              If you are entering into these terms on behalf of a company or other legal entity, you
              represent that you have the authority to bind that entity. If you do not agree to these
              terms, please do not use our website or services.
            </p>
          </Section>

          <Section id="services" title="2. Services">
            <p>
              Sarvopaya provides digital growth and marketing services including, but not limited to:
            </p>
            <ul>
              <li>Performance advertising (Google Ads, Meta Ads, and other paid channels)</li>
              <li>Search Engine Optimisation (SEO) and Answer Engine Optimisation (AEO)</li>
              <li>Website development and digital experience design</li>
              <li>AI automation and workflow development</li>
              <li>D2C marketing and e-commerce growth</li>
              <li>Branding, creative, and content production</li>
              <li>Growth consulting, go-to-market strategy, and ongoing advisory</li>
            </ul>
            <p>
              The specific scope, deliverables, timeline, and fees for client engagements are defined
              in a separate Statement of Work (SOW) or Service Agreement signed by both parties.
              These Terms &amp; Conditions apply in addition to and do not replace that agreement.
            </p>
            <p>
              We reserve the right to modify, suspend, or discontinue any service or feature at any
              time with reasonable notice.
            </p>
          </Section>

          <Section id="eligibility" title="3. Eligibility & Accounts">
            <p>
              Our services are intended for businesses and individuals who are at least 18 years of
              age. By using our services you represent that you meet this requirement.
            </p>
            <p>
              When you book a consultation or create an account with us, you agree to provide
              accurate, complete, and current information. You are responsible for maintaining the
              confidentiality of any login credentials and for all activity that occurs under your
              account. Notify us immediately at{" "}
              <a href="mailto:jay@sarvopaya.com">jay@sarvopaya.com</a> if you suspect unauthorised
              access.
            </p>
          </Section>

          <Section id="ip" title="4. Intellectual Property">
            <h3>4.1 Our Content</h3>
            <p>
              All content on this website — including text, graphics, logos, images, videos, code,
              and design — is the exclusive property of Sarvopaya or its licensors and is protected
              by Indian and international copyright, trademark, and other intellectual property laws.
              You may not reproduce, distribute, modify, or create derivative works without our
              express written permission.
            </p>
            <h3>4.2 Client Deliverables</h3>
            <p>
              Upon receipt of full payment for a project, Sarvopaya assigns to the client all rights
              to the agreed deliverables (e.g. website code, ad creatives, brand assets) as specified
              in the SOW. Sarvopaya retains the right to display the work in its portfolio unless the
              client requests confidentiality in writing.
            </p>
            <h3>4.3 Tools & Frameworks</h3>
            <p>
              Any third-party tools, libraries, templates, or software used in the delivery of
              services remain subject to their respective licences. Sarvopaya does not transfer
              licences it does not own.
            </p>
          </Section>

          <Section id="client-content" title="5. Client Content & Data">
            <p>
              You retain ownership of all content, data, and materials you provide to Sarvopaya
              (&ldquo;Client Content&rdquo;). By providing Client Content you grant Sarvopaya a
              limited, non-exclusive licence to use it solely for the purpose of delivering the
              agreed services.
            </p>
            <p>
              You represent and warrant that you have all rights, licences, and permissions necessary
              to provide the Client Content and that it does not infringe any third-party rights or
              applicable laws.
            </p>
            <p>
              We handle all personal data in accordance with our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> and applicable data protection laws
              (GDPR, DPDPA, CCPA, etc.).
            </p>
          </Section>

          <Section id="payments" title="6. Payments & Fees">
            <h3>6.1 Fees</h3>
            <p>
              Fees are as agreed in your SOW or proposal. Unless otherwise stated, all prices are
              exclusive of applicable taxes (GST, VAT, withholding tax, etc.), which will be added
              where required by law.
            </p>
            <h3>6.2 Payment Terms</h3>
            <p>
              Invoices are due within the period stated on the invoice (typically 7–15 days). Late
              payments may incur an interest charge of 1.5% per month (or the maximum rate permitted
              by law, whichever is lower) on the outstanding balance.
            </p>
            <h3>6.3 Refunds</h3>
            <p>
              Fees paid for work already delivered or in progress are non-refundable unless
              otherwise stated in writing. For retainer or subscription arrangements, cancellation
              terms are as defined in the SOW.
            </p>
            <h3>6.4 Suspension for Non-Payment</h3>
            <p>
              Sarvopaya reserves the right to pause or suspend active campaigns and deliverables if
              a valid invoice remains unpaid for more than 15 days after the due date.
            </p>
          </Section>

          <Section id="confidentiality" title="7. Confidentiality">
            <p>
              Each party agrees to keep confidential any non-public information received from the
              other party that is designated as confidential or that reasonably should be understood
              to be confidential (&ldquo;Confidential Information&rdquo;).
            </p>
            <p>
              Confidential Information does not include information that: (a) was already publicly
              known; (b) becomes publicly known through no breach of this agreement; (c) was
              independently developed without reference to Confidential Information; or (d) is
              required to be disclosed by law or court order, provided the disclosing party gives
              prior written notice where legally permitted.
            </p>
            <p>
              This obligation survives termination of any engagement for a period of two (2) years.
            </p>
          </Section>

          <Section id="disclaimers" title="8. Disclaimers">
            <p>
              <strong>No Guarantee of Results.</strong> Digital marketing outcomes depend on many
              factors outside our control, including market conditions, platform algorithm changes,
              and client-side execution. We do not guarantee specific results such as a particular
              number of leads, sales, rankings, or return on ad spend.
            </p>
            <p>
              <strong>Website &ldquo;As Is&rdquo;.</strong> This website is provided on an
              &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We make no warranties,
              express or implied, regarding the accuracy, completeness, reliability, or availability
              of the website or its content.
            </p>
            <p>
              <strong>Third-Party Platforms.</strong> We are not responsible for the policies,
              availability, or performance of third-party platforms (Google, Meta, LinkedIn, etc.)
              used in the delivery of services. Changes to those platforms may affect campaign
              performance and are outside our control.
            </p>
          </Section>

          <Section id="liability" title="9. Limitation of Liability">
            <p>
              To the fullest extent permitted by applicable law, Sarvopaya&apos;s total liability to
              you for any claim arising out of or relating to these terms or our services shall not
              exceed the fees paid by you to Sarvopaya in the three (3) months immediately preceding
              the event giving rise to the claim.
            </p>
            <p>
              In no event shall Sarvopaya be liable for any indirect, incidental, special,
              consequential, or punitive damages, including loss of profits, revenue, data, goodwill,
              or business opportunities, even if advised of the possibility of such damages.
            </p>
            <p>
              Some jurisdictions do not allow the exclusion of certain warranties or the limitation of
              certain damages, so some of the above limitations may not apply to you.
            </p>
          </Section>

          <Section id="indemnification" title="10. Indemnification">
            <p>
              You agree to indemnify, defend, and hold harmless Sarvopaya and its officers,
              directors, employees, and agents from and against any claims, liabilities, damages,
              losses, costs, and expenses (including reasonable legal fees) arising out of or related
              to: (a) your use of our website or services; (b) your violation of these terms; (c) any
              Client Content you provide; or (d) your violation of any applicable law or third-party
              rights.
            </p>
          </Section>

          <Section id="termination" title="11. Termination">
            <p>
              Either party may terminate an engagement by providing written notice as specified in the
              applicable SOW. We reserve the right to terminate or suspend access to our services
              immediately and without prior notice if you breach any provision of these terms or if
              required by law.
            </p>
            <p>
              Upon termination: (a) you will pay for all work completed up to the termination date;
              (b) each party will return or destroy the other&apos;s Confidential Information on
              request; and (c) provisions that by their nature should survive (IP ownership,
              confidentiality, limitation of liability, governing law) will survive.
            </p>
          </Section>

          <Section id="governing-law" title="12. Governing Law">
            <p>
              These terms are governed by and construed in accordance with the laws of{" "}
              <strong>India</strong>, without regard to conflict of law principles. Any dispute
              arising out of or in connection with these terms shall be subject to the exclusive
              jurisdiction of the courts located in <strong>Ahmedabad, Gujarat, India</strong>.
            </p>
            <p>
              For clients located outside India, mandatory consumer-protection provisions of your
              local law continue to apply to the extent they cannot be waived by contract.
            </p>
          </Section>

          <Section id="changes" title="13. Changes to These Terms">
            <p>
              We may update these Terms &amp; Conditions from time to time. When we do, we will
              revise the &ldquo;Last updated&rdquo; date at the top of this page. For material
              changes we will make reasonable efforts to notify active clients by email.
            </p>
            <p>
              Continued use of our website or services after changes become effective constitutes
              your acceptance of the revised terms.
            </p>
          </Section>

          <Section id="contact" title="14. Contact Us">
            <p>
              If you have any questions about these Terms &amp; Conditions, please contact us:
            </p>
            <ul>
              <li><strong>Email:</strong> <a href="mailto:jay@sarvopaya.com">jay@sarvopaya.com</a></li>
              <li><strong>Phone:</strong> +91 92655 03415</li>
              <li>
                <strong>Address:</strong> C-1102, PNTC, Times Of India Press Road, Vejalpur,
                Ahmedabad, Gujarat 380015, India
              </li>
            </ul>
            <p>
              You may also reach us via our{" "}
              <Link href="/contact">contact page</Link> or{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> page.
            </p>
          </Section>

        </main>
      </div>
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 scroll-mt-28 border-b border-white/5 pb-14 last:border-0"
    >
      <h2 className="mb-5 text-2xl font-bold text-white">{title}</h2>
      {children}
    </motion.section>
  );
}
