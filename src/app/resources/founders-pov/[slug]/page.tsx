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

  const title = `${post.title} | Sarvopaya Founder's POV`;
  const canonicalUrl = `https://www.sarvopaya.com/resources/founders-pov/${post.slug}`;

  return {
    title: { absolute: title },
    description: post.excerpt,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description: post.excerpt,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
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

  const schemas: object[] = [
    AUTHOR_PERSON_SCHEMA,
    ORGANIZATION_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: canonicalUrl,
      headline: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      datePublished: post.date,
      dateModified: post.date,
      image: {
        "@type": "ImageObject",
        url: "https://www.sarvopaya.com/images/homepage-og.webp",
        width: 1456,
        height: 816,
      },
      inLanguage: "en-US",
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
        },
      },
      keywords: post.tag,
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
