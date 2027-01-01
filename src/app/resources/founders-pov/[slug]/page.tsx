import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostDetail from "@/components/BlogPostDetail";
import { getFounderPovBySlug, founderPovs } from "@/lib/founderPovs";
import { AUTHOR_PERSON_SCHEMA, ORGANIZATION_SCHEMA } from "@/lib/authorSchema";

export function generateStaticParams() {
  return founderPovs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getFounderPovBySlug(slug);

  if (!post) return { title: "Post Not Found | Sarvopaya" };

  const canonicalUrl = `https://www.sarvopaya.com/resources/founders-pov/${post.slug}`;
  const ogImageUrl = `${canonicalUrl}/opengraph-image`;

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: canonicalUrl,
      type: "article",
      locale: "en_US",
      siteName: "Sarvopaya",
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      authors: ["https://www.sarvopaya.com/author/jay-solanki"],
      tags: [post.tag],
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      creator: "@sarvopaya",
      images: [ogImageUrl],
    },
  };
}

export default async function FounderPovPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getFounderPovBySlug(slug);

  if (!post) notFound();

  const canonicalUrl = `https://www.sarvopaya.com/resources/founders-pov/${post.slug}`;
  const ogImageUrl = `${canonicalUrl}/opengraph-image`;

  const wordCount = post.sections.reduce((acc, s) => {
    const text = s.heading + " " + s.body;
    return acc + text.split(/\s+/).filter(Boolean).length;
  }, 0);

  const schemas: object[] = [
    AUTHOR_PERSON_SCHEMA,
    ORGANIZATION_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: canonicalUrl,
      headline: post.title,
      description: post.metaDescription,
      url: canonicalUrl,
      datePublished: post.date,
      dateModified: post.dateModified ?? post.date,
      image: {
        "@type": "ImageObject",
        url: ogImageUrl,
        width: 1200,
        height: 630,
      },
      inLanguage: "en-US",
      articleSection: post.tag,
      wordCount,
      keywords: [post.tag],
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.sarvopaya.com/resources/founders-pov#founders-pov",
        name: "Sarvopaya Founder's POV",
        url: "https://www.sarvopaya.com/resources/founders-pov",
      },
      author: {
        "@type": "Person",
        "@id": "https://www.sarvopaya.com/author/jay-solanki#jay-solanki",
        name: post.author,
        jobTitle: "Founder & Growth Architect",
        url: "https://www.sarvopaya.com/author/jay-solanki",
        image: "https://www.sarvopaya.com/images/jay-solanki.png",
      },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.sarvopaya.com/#organization",
        name: "Sarvopaya",
        url: "https://www.sarvopaya.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.sarvopaya.com/images/Logo_black.png",
          width: 3564,
          height: 719,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sarvopaya.com" },
        { "@type": "ListItem", position: 2, name: "Resources", item: "https://www.sarvopaya.com/resources" },
        { "@type": "ListItem", position: 3, name: "Founder's POV", item: "https://www.sarvopaya.com/resources/founders-pov" },
        { "@type": "ListItem", position: 4, name: post.title, item: canonicalUrl },
      ],
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <BlogPostDetail
        post={post}
        parentLabel="Founder's POV"
        parentHref="/resources/founders-pov"
        watermark="POV"
      />
    </>
  );
}
