import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Bloomcraft Blooms",
  shortName: "Bloomcraft",
  tagline: "Bouquets, floral arrangements and wedding bouquets from a florist in Toronto and the GTA.",
  category: "Florist",
  schemaType: "Florist",
  area: "Toronto and GTA, ON",
  siteUrl: "https://bloomcraft-blooms-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "floral-elegant",
    colors: { accent: "#2f9fb5" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Florist in Toronto and the GTA",
    headline: "Where flowers become feelings",
    subhead: "Bloomcraft Blooms designs bouquets, floral arrangements and wedding bouquets for Toronto and the GTA. Every arrangement is uniquely made, just like the moments it celebrates. DM us to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/bloomcraftblooms" },
    images: [
      { src: "/images/post-1.jpg", alt: "Bouquet of pink, yellow and cream roses wrapped in brown paper with a pink ribbon", width: 720, height: 1280 },
      { src: "/images/post-5.jpg", alt: "Wedding bouquet of red and peach roses with eucalyptus held by a bridesmaid", width: 1536, height: 2048 },
      { src: "/images/post-6.jpg", alt: "Lush arrangement of red roses and greenery", width: 2160, height: 2880 },
    ],
    secondaryCta: { label: "See the flowers", href: "#gallery" },
  },

  highlights: [
    "Bouquets and floral arrangements",
    "Wedding bouquets",
    "Uniquely made arrangements",
    "Toronto and GTA",
    "Orders by DM",
  ],

  about: {
    title: "Every bloom has a place in the story",
    body: [
      "Bloomcraft Blooms is where flowers become feelings. We design bouquets and floral arrangements for Toronto and the GTA.",
      "Every arrangement is uniquely made, just like the moments they celebrate, thoughtfully designed and made to be remembered.",
    ],
    image: { src: "/images/post-11.jpg", alt: "Bouquet of red and white roses with a burgundy ribbon beside a small photo print", width: 2160, height: 2880 },
  },

  menu: {
    label: "Flowers",
    title: "What we design",
    variant: "list",
    showPrices: false,
    priceNote: "DM us for pricing and to order.",
    groups: [
      {
        title: "Bouquets and arrangements",
        items: [
          { name: "Bouquets", description: "Fresh bouquets, uniquely made for the moment." },
          { name: "Floral arrangements", description: "Thoughtfully designed arrangements made to be remembered." },
          { name: "Wedding bouquets", description: "Bouquets for the wedding day and the bridal party." },
        ],
      },
    ],
    footnote: "Serving Toronto and the GTA.",
  },

  gallery: {
    title: "Recent blooms",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "Pink, yellow and cream rose bouquet with a pink ribbon", caption: "Joyful rose bouquet", href: "https://www.instagram.com/p/DgVHukSuMv_/" },
      { src: "/images/post-5.jpg", width: 1536, height: 2048, alt: "Red and peach rose wedding bouquet", caption: "Wedding bouquet", href: "https://www.instagram.com/p/Df50AovsONr/" },
      { src: "/images/post-6.jpg", width: 2160, height: 2880, alt: "Red rose arrangement with cascading greenery", caption: "Red rose arrangement", href: "https://www.instagram.com/p/DgkjWTPFBOv/" },
      { src: "/images/post-11.jpg", width: 2160, height: 2880, alt: "Red and white rose bouquet with autumn leaves", caption: "Not your ordinary bouquet", href: "https://www.instagram.com/p/DgQz493jOp-/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "bloomcraftblooms",
    embeds: ["https://www.instagram.com/p/DgVHukSuMv_/", "https://www.instagram.com/p/Df50AovsONr/", "https://www.instagram.com/p/DgkjWTPFBOv/"],
  },

  order: {
    label: "How to order",
    title: "Order your flowers",
    intro: "DM us to order a bouquet or arrangement.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Bloomcraft Blooms! I would like to order flowers.\nDate needed:\nOccasion:\nBouquet or arrangement:\nLocation:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/bloomcraftblooms" },
    ],
    note: "Serving Toronto and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us with the date, occasion and the flowers you have in mind." },
    { q: "What do you make?", a: "Bouquets, floral arrangements and wedding bouquets." },
    { q: "Where are you based?", a: "Toronto and the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and GTA, ON",
    socials: [
    ],
  },

  seo: {
    title: "Bloomcraft Blooms | Florist in Toronto and the GTA",
    description: "Bouquets, floral arrangements and wedding bouquets from Bloomcraft Blooms in Toronto and the GTA. Every arrangement is uniquely made. DM us to order.",
    keywords: ["Toronto florist", "GTA florist", "wedding bouquets Toronto", "floral arrangements GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
