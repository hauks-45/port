export interface Project {
  id: string;
  title: string;
  sector: string;
  scope: string;
  format: "Mobile web" | "Desktop web";
  image: string;
  alt: string;
  width: number;
  height: number;
  summary: string;
  notes: string[];
  statusNote: string;
}

export const projects: Project[] = [
  {
    id: "ksrtc",
    title: "KSRTC",
    sector: "Public transit",
    scope: "Mobile booking concept",
    format: "Mobile web",
    image: "/ksrtc.png",
    alt: "KSRTC mobile web concept screen showing an orange-and-cream Kerala bus on a misty hillside road with Book and Schedule actions",
    width: 612,
    height: 1340,
    summary:
      "Mobile web concept giving regional bus riders immediate access to ticket booking and route schedules from the opening screen.",
    notes: [
      "Places Book and Schedule controls at thumb height below the coach photograph.",
      "Limits top-bar navigation to three destinations (Home, History, About) to keep first-time booking direct.",
      "Anchors the interface with an uncropped highway photograph of an RPC207 KSRTC coach rather than generic map graphics.",
    ],
    statusNote: "Concept study. Request interactive prototype details by email.",
  },
  {
    id: "zerofit",
    title: "Zerofit",
    sector: "Apparel",
    scope: "E-commerce storefront",
    format: "Desktop web",
    image: "/zerofit.png",
    alt: "Zerofit apparel storefront hero featuring dual-angle t-shirt studio photography beside Shop Mens and Shop Womens links",
    width: 1354,
    height: 816,
    summary:
      "Direct-to-consumer clothing storefront separating men's and women's lines above an editorial catalog transition.",
    notes: [
      "Pairs dual-angle garment photography with two underlined entry links: Shop Mens and Shop Womens.",
      "Groups navigation on the left and utility actions (wishlist, account, search, cart) on the right of a flat header bar.",
      "Transitions directly into the main catalog grid using oversized lowercase section typography.",
    ],
    statusNote: "Concept study. Request Framer build details by email.",
  },
  {
    id: "hobartrrj",
    title: "HobartRRJ",
    sector: "Music release",
    scope: "Artist single site",
    format: "Desktop web",
    image: "/hobart.png",
    alt: "HobartRRJ release page in warm terracotta red with artist side-profile portrait and embedded Spotify preview for Unwind",
    width: 1184,
    height: 808,
    summary:
      "Single-release microsite for HobartRRJ combining an embedded Spotify preview for Unwind with direct Music and Videos tabs.",
    notes: [
      "Surfaces the playable Spotify preview card immediately beside the artist profile and embossed emblem.",
      "Keeps media switching in two clean tabs (Music and Videos) below the release header.",
      "Derives the entire palette from the terracotta warmth of the release artwork.",
    ],
    statusNote: "Release microsite. Contact by email for archive details.",
  },
  {
    id: "inkspresso",
    title: "Inkspresso",
    sector: "Commercial print",
    scope: "B2B landing page",
    format: "Desktop web",
    image: "/inkspresso.png",
    alt: "Inkspresso B2B commercial print landing page on dark drafting grid lines with Get started and View Samples actions",
    width: 1416,
    height: 876,
    summary:
      "Commercial printing landing page framed around drafting crop marks with immediate paths to start an order or inspect print samples.",
    notes: [
      "Uses fine dashed registration lines around the hero copy to reference physical print layout grids.",
      "Offers two distinct next steps: Get started for direct orders and View Samples for quality verification.",
      "Separates Enterprise, Docs, and About links in a compact top bar with no dropdown clutter.",
    ],
    statusNote: "Concept study. Contact by email for Framer source details.",
  },
];
