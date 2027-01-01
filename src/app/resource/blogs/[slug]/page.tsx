import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostDetail from "@/components/BlogPostDetail";
import { getBlogPostBySlug, blogPosts } from "@/lib/blogPosts";
import { AUTHOR_PERSON_SCHEMA, ORGANIZATION_SCHEMA } from "@/lib/authorSchema";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) return { title: "Post Not Found" };

  const title = { absolute: post.metaTitle ?? post.title };
  const description = post.metaDescription ?? post.excerpt;

  return {
    title,
    description,
    alternates: { canonical: `https://www.sarvopaya.com/${post.slug}` },
    openGraph: {
      title,
      description,
      url: `https://www.sarvopaya.com/${post.slug}`,
      type: "article",
      siteName: "Sarvopaya",
      locale: "en_US",
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? "2027-01-01",
      authors: ["https://www.sarvopaya.com/author/jay-solanki"],
      tags: [post.tag],
      ...(post.image && {
        images: [{ url: `https://www.sarvopaya.com${post.image}`, width: 1200, height: 630, alt: post.title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@sarvopaya",
      ...(post.image && { images: [`https://www.sarvopaya.com${post.image}`] }),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const wordCount = post.sections.reduce((acc, s) => {
    let n = s.body.split(/\s+/).filter(Boolean).length;
    if (s.subsections) n += s.subsections.reduce((a, ss) => a + ss.body.split(/\s+/).filter(Boolean).length, 0);
    return acc + n;
  }, 0);

  const schemas: object[] = [
    AUTHOR_PERSON_SCHEMA,
    ORGANIZATION_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `https://www.sarvopaya.com/${post.slug}#article`,
      mainEntityOfPage: `https://www.sarvopaya.com/${post.slug}`,
      headline: post.title,
      description: post.excerpt,
      url: `https://www.sarvopaya.com/${post.slug}`,
      datePublished: post.date,
      dateModified: post.dateModified ?? "2027-01-01",
      articleSection: post.tag,
      wordCount,
      image: {
        "@type": "ImageObject",
        url: post.image ? `https://www.sarvopaya.com${post.image}` : "https://www.sarvopaya.com/images/homepage-og.webp",
        width: 1200,
        height: 630,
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
          width: 3564,
          height: 719,
        },
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.sarvopaya.com/resource/blogs#blog",
        name: "Sarvopaya Growth & Marketing Blog",
        url: "https://www.sarvopaya.com/resource/blogs",
      },
      keywords: [post.tag],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sarvopaya.com" },
        { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.sarvopaya.com/resource/blogs" },
        { "@type": "ListItem", position: 3, name: post.title, item: `https://www.sarvopaya.com/${post.slug}` },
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
        parentLabel="Blogs"
        parentHref="/resource/blogs"
        watermark="BLOG"
      />
    </>
  );
}
