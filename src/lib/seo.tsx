import type { ReactNode } from "react";

// Production origin, used for canonical URLs and social previews.
// Keep in sync with public/robots.txt and public/sitemap.xml.
export const SITE_URL = "https://thijar.com";
export const SITE_NAME = "THIJAR";

const OG_IMAGE = `${SITE_URL}/og-image.png`;

interface PageSeo {
  path: string;
  title: string;
  description: string;
}

type MetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

interface PageHead {
  meta: MetaTag[];
  links: { rel: string; href: string }[];
}

export function pageHead({
  path,
  title,
  description,
}: PageSeo): PageHead {
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:url", content: url },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function PageMetadata(props: PageSeo): ReactNode {
  const { meta, links } = pageHead(props);

  return (
    <>
      {meta.map((tag) => {
        if ("title" in tag) {
          return <title key="page-title">{tag.title}</title>;
        }

        if ("name" in tag) {
          return (
            <meta
              key={`name:${tag.name}`}
              name={tag.name}
              content={tag.content}
            />
          );
        }

        return (
          <meta
            key={`property:${tag.property}`}
            property={tag.property}
            content={tag.content}
          />
        );
      })}

      {links.map((link) => (
        <link
          key={`${link.rel}:${link.href}`}
          rel={link.rel}
          href={link.href}
        />
      ))}
    </>
  );
}