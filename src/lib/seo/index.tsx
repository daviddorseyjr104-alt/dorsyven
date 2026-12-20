import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.legalName}`, description, url, siteName: site.legalName, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.legalName}`, description },
  };
}

/** Organization schema — only facts that are true today. */
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: site.brand,
    url: site.url,
    logo: `${site.url}/brand/app-icon.svg`,
    slogan: site.tagline,
    description: site.description,
    founder: { "@type": "Person", name: site.founder },
    areaServed: { "@type": "Place", name: site.region },
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  };
}

export function serviceLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@type": "Organization", name: site.legalName, url: site.url },
    areaServed: { "@type": "Place", name: site.region },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

/** JSON-LD script; `<` is escaped so content can never break out of the tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}
