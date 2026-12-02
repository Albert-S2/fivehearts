export const SITE_URL = "https://www.fiveheartsgames.com";

export const DEFAULT_SEO_TITLE =
  "Five Hearts Games | Free Browser Games for Everyone";

export const DEFAULT_SEO_DESCRIPTION =
  "Play free browser games on Five Hearts Games, including Five Hearts Quiz trivia and The Hexagon color-matching memory game.";

const SOCIAL_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Five Hearts Games free browser games",
};

export function createPageMetadata({ path, title, description }) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: "Five Hearts Games",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
