export type BreakpointMode = 'desktop' | 'tablet' | 'mobile';

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  client: string;
  size: string;
  completed: string;
  heroStatement: string;
  heroImage: string;
  heroScrim?: string;
  thumbnailImage: string;
  processSteps: string[];
  detailsStatementPrimary: string;
  detailsBody: string;
  carouselImages: string[];
  detailsQuote: string;
  detailsRowImages: [string, string, string];
  detailsCaptions: [string, string, string];
  galleryImages: [string, string, string, string];
}

export const CMS_PROJECTS: ProjectItem[] = [
  {
    slug: 'maison-dorée',
    title: 'Maison Dorée',
    location: 'Dubai, UAE',
    client: 'Maison Dorée',
    size: '240 sqft',
    completed: '2025',
    heroStatement:
      'intr ® designed Maison Dorée — a private residential sanctuary built around stillness, materiality, and the art of living well.',
    heroImage: '/assets/images/Rz8o27owwyF1UEBlWzPbHElaCA.jpeg',
    heroScrim: 'linear-gradient(180deg, rgba(0, 0, 0, 0.24) 0%, rgba(0, 0, 0, 0.34) 100%)',
    thumbnailImage: '/assets/images/Rz8o27owwyF1UEBlWzPbHElaCA.jpeg',
    processSteps: [
      'Pre-Concept',
      'Concept Design',
      'Schematic Design',
      'Detail Design',
      'Tender Documentation',
      'Construction Support',
    ],
    detailsStatementPrimary:
      'A 180 sqft renovation in the 7th arrondissement — a private client\'s apartment redesigned entirely to honour its architecture while rewriting everything inside it for modern life.',
    detailsBody:
      'intr ® was appointed to restore this Haussmann apartment — the client\'s primary residence and a space carrying the weight of a century of accumulated decisions. The brief was precise: strip everything back to the bones of the architecture, then rebuild with restraint. No ornamentation for its own sake. No imported references. What remained had to feel as if it had always been there. Aged oak, raw plaster walls, unlacquered brass, and deep linen upholstery were chosen for their ability to improve with time rather than date with it. Every junction was resolved before a single wall was touched.',
    carouselImages: [
      '/assets/images/D2QsEiYoN92zqtwZo1UNhopA.jpeg',
      '/assets/images/RAu2l7qVzs8mJFf4H9e0KRTV0sg.jpeg',
      '/assets/images/4M48yqEJqARCp9DVpzsAfDsog.jpeg',
    ],
    detailsQuote:
      '" The apartment needed to feel as if it had always looked this way — like nothing had been done to it at all. That kind of restraint is the hardest thing to achieve and the only thing worth pursuing. "',
    detailsRowImages: [
      '/assets/images/TsFsLHuoUBH3nfNOrFkDVbo88aU.jpeg',
      '/assets/images/KGcraRDiRRivG8lSLZBgrkGTCs.jpeg',
      '/assets/images/qO28hc9LOaAM4zuJvGoS0xqI.jpeg',
    ],
    detailsCaptions: [
      'Stone flooring and a single brass fitting signalling immediately that this is a home built on the principle that quality is felt before it is seen.',
      'Plaster walls and aged oak framing a space that borrows its palette entirely from the Parisian light that enters it each morning.',
      'Honed marble, unlacquered brass, and open shelving designed to be used rather than admired.',
    ],
    galleryImages: [
      '/assets/images/Vg0BXzwOMwSDAm7rhWMJM9RFgrs.jpeg',
      '/assets/images/wIP7Wn1KTlWQzdn6feNnKKQ.jpeg',
      '/assets/images/gEisPRe6HNtrhozQKldimevGWo.jpeg',
      '/assets/images/tEyo5O5qv3AfxjqVqr3z11PPg8.jpeg',
    ],
  },
  {
    slug: 'ciel-penthouse',
    title: 'Ciel Penthouse',
    location: 'Casablanca, Morocco',
    client: 'Ciel Penthouse',
    size: '290 sqft',
    completed: '2024',
    heroStatement:
      'intr ® designed Ciel Penthouse — a rooftop residence in Casablanca suspended between the Atlantic horizon and the city below.',
    heroImage: '/assets/images/yrhxLX5DZ8mVrrkrwtA5aH94w.jpeg',
    heroScrim: 'linear-gradient(180deg, rgba(0, 0, 0, 0.32) 0%, rgba(0, 0, 0, 0.38) 100%)',
    thumbnailImage: '/assets/images/yrhxLX5DZ8mVrrkrwtA5aH94w.jpeg',
    processSteps: [
      'Pre-Concept',
      'Concept Design',
      'Schematic Design',
      'Detail Design',
      'Tender Documentation',
      'Construction Support',
    ],
    detailsStatementPrimary:
      'A 290 sqft penthouse in Casablanca — designed to dissolve the boundary between interior and sky, between the private world and the vast Atlantic beyond it.',
    detailsBody:
      'intr ® was appointed to design a penthouse where the brief was ultimately defined by what lay outside it. Uninterrupted views west toward the ocean demanded an interior that never competed — that receded entirely to allow the horizon to do its work. Every finish was chosen for its ability to disappear: soft white plaster, bleached oak, hand-thrown ceramic, and sheer linen. Furniture sits low throughout. Sightlines were protected in every room. No surface was allowed to draw attention to itself. The architecture of the view was treated as the primary material of the project — everything else was in service of it.',
    carouselImages: [
      '/assets/images/D2QsEiYoN92zqtwZo1UNhopA.jpeg',
      '/assets/images/RAu2l7qVzs8mJFf4H9e0KRTV0sg.jpeg',
      '/assets/images/4M48yqEJqARCp9DVpzsAfDsog.jpeg',
    ],
    detailsQuote:
      '" When the view is this generous, the interior\'s job is simply to get out of the way — and mean it. "',
    detailsRowImages: [
      '/assets/images/4Wt749LjeZSDVcbcgD7vkSpk.jpeg',
      '/assets/images/UwXQbSXHYyQcPWwZeFRt6Wkw.jpeg',
      '/assets/images/3sPHzPsxuMhUkqMofu43UZ6DwzI.jpeg',
    ],
    detailsCaptions: [
      'Bleached oak and white plaster framing an uninterrupted view toward the Atlantic that changes with every hour of the day.',
      'A continuous stone floor running from inside to outside, erasing the boundary between the interior and the sky.',
      'A continuous stone floor running from inside to outside, erasing the boundary between the interior and the sky.',
    ],
    galleryImages: [
      '/assets/images/k9j4V9JdFAEsScKjyQNpJ8GTRec.jpeg',
      '/assets/images/TU1976owUFrsWKkUaFYmduEzD8w.jpeg',
      '/assets/images/sTDLAHJsvzzKsjlxv48n7I.jpeg',
      '/assets/images/M5fZoWCJFu4TEjw1HwIdzqZdCs8.jpeg',
    ],
  },
  {
    slug: 'dune-villa',
    title: 'Dune Villa',
    location: 'Dubai, UAE',
    client: 'Dune Villa',
    size: '410 sqft',
    completed: '2024',
    heroStatement:
      'intr ® designed Dune Villa — a sprawling private residence in Riyadh where desert scale meets considered intimacy.',
    heroImage: '/assets/images/BvNKKOIS3lgQoWccruHXSJYvnFU.jpeg',
    heroScrim: 'linear-gradient(180deg, rgba(0, 0, 0, 0.32) 0%, rgba(0, 0, 0, 0.42) 100%)',
    thumbnailImage: '/assets/images/BvNKKOIS3lgQoWccruHXSJYvnFU.jpeg',
    processSteps: [
      'Pre-Concept',
      'Concept Design',
      'Schematic Design',
      'Detail Design',
      'Tender Documentation',
      'Construction Support',
    ],
    detailsStatementPrimary:
      'A 410 sqft villa in Riyadh — designed to tame the grandeur of the brief into something that actually feels like a home rather than a statement of it.',
    detailsBody:
      'intr ® was appointed to design a family villa where the primary challenge was scale. The rooms were large. The expectations were high. What was missing was warmth. Our approach was to anchor every space in a palette drawn from the desert landscape immediately outside — sandy limestone, smoked oak, deep terracotta, and hand-knotted wool. Furniture was positioned to create rooms within rooms, breaking large volumes into spaces that feel appropriately sized for the moments they host. Lighting was designed separately for day and night, ensuring the villa reads differently — and better — as the sun sets.',
    carouselImages: [
      '/assets/images/LwigL4itqvprPb30p9Q4UYle18.jpeg',
      '/assets/images/VswxkdiPvKhWS8kVBA6L4pLNlfg.jpeg',
      '/assets/images/vBK9eAfHBxr637d58gn3Tzf65Zs.jpeg',
    ],
    detailsQuote:
      '" Scale is easy. The challenge is making a large home feel human — and that is where all the real design work happens. "',
    detailsRowImages: [
      '/assets/images/MQ7YirB9JGX8j8pMDYYRVKXPjg8.jpeg',
      '/assets/images/W9S0OVHjU1WfpmIFmikT5JQR93I.jpeg',
      '/assets/images/603mx7tIxTh2ZlwP584rRzLScdE.jpeg',
    ],
    detailsCaptions: [
      'Limestone flooring and a double-height ceiling brought into proportion by a custom lighting installation scaled specifically to the volume.',
      'Deep sofas, low tables, and a smoked oak wall system creating a sense of enclosure within a generous open plan.',
      'Deep sofas, low tables, and a smoked oak wall system creating a sense of enclosure within a generous open plan.',
    ],
    galleryImages: [
      '/assets/images/cIyVl8nQhorBBHDYkEPfhp8c.jpeg',
      '/assets/images/Ap8SfoB1iZ8HZoX7oS75ArA0.jpeg',
      '/assets/images/FKyU8STEb5AMMk45ra2RJ48tc0Q.jpeg',
      '/assets/images/BcWAi5fj7jhXt9eMnPczazCh5rk.jpeg',
    ],
  },
  {
    slug: 'soft-harmony',
    title: 'Soft Harmony',
    location: 'Paris, France',
    client: 'Soft Harmony',
    size: '240 sqft',
    completed: '2024',
    heroStatement:
      'intr ® designed Soft Harmony — a private residential sanctuary built around stillness, materiality, and the art of living well.',
    heroImage: '/assets/images/o4yK3zdHuztUTdriC2jUNio.jpeg',
    heroScrim: 'linear-gradient(180deg, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.38) 100%)',
    thumbnailImage: '/assets/images/o4yK3zdHuztUTdriC2jUNio.jpeg',
    processSteps: [
      'Pre-Concept',
      'Concept Design',
      'Schematic Design',
      'Detail Design',
      'Tender Documentation',
      'Construction Support',
    ],
    detailsStatementPrimary:
      'A 240 sqft fit-out in Dubai — a private client\'s residence designed entirely to embody how they wished to live: quietly, deliberately, and without excess.',
    detailsBody:
      'intr ® was appointed to design this private residential project — the client\'s primary residence and a permanent expression of how they wished to live: quietly, deliberately, without excess. The brief called for a space that would feel restorative after long days, and gracious enough for intimate gatherings. What was not wanted was performance — no statement pieces, no conspicuous references to taste or status. The result had to feel inevitable, as if it could not have been any other way. Every material and finish decision was made in service of that feeling. Solid travertine, natural linen, honed marble, hand-woven wool, and brushed brass were specified throughout — not as expressions of luxury, but of permanence and restraint. Every element was bespoke, with each detail designed to position the environment as a direct extension of the client\'s values.',
    carouselImages: [
      '/assets/images/xWRrxkNxNBjiOjgFBwDP2WWyKCQ.jpeg',
      '/assets/images/iqCCbGHvgGFXqeUJ0xpApVWaGs.jpeg',
      '/assets/images/3EvRxEJuL8fE8AwWiqnYYCAozoo.jpeg',
    ],
    detailsQuote:
      '" Material choices and detailing were developed for longevity, allowing the space to age with grace. Detailing is extensive — with engravings, hidden messaging, discreet slide-out storage, and a rich number of crafted material junctions for inhabitants to discover over time. "',
    detailsRowImages: [
      '/assets/images/5bs9SHhFq8zJ7F8biq12wHSmpEI.jpeg',
      '/assets/images/faaKSJGGUD4mvZUhgFybYGkSn60.jpeg',
      '/assets/images/KKW2522Q7hGQMOTTQZN2GeBo7jA.jpeg',
    ],
    detailsCaptions: [
      'Material quality signalling immediately that this is a home built for the long view, for a client who expects an environment that reflects the seriousness with which they regard domestic life.',
      'Travertine, linen, and bespoke lighting creating an environment calibrated for stillness, ease, and extended presence.',
      'A marble-topped table, hand-woven chairs, and a single pendant designed to make every meal feel considered.',
    ],
    galleryImages: [
      '/assets/images/rmHcqHqoCLpaicGNn5Z045OzM.jpeg',
      '/assets/images/sLse0DCUx4z8qDrpcpHokJUxxDg.jpeg',
      '/assets/images/3PtRA6HFKoHxLtsx2yawaCEWPVQ.jpeg',
      '/assets/images/XFbdO0aJNrZNVXwYIJ2mTMdAsI.jpeg',
    ],
  },
  {
    slug: 'private-residence',
    title: 'Private Residence',
    location: 'Riyadh , SA',
    client: 'Private Residence',
    size: '420 sqft',
    completed: '2024',
    heroStatement:
      'intr ® designed Private Residence — a sprawling private residence in Riyadh where desert scale meets considered intimacy.',
    heroImage: '/assets/images/rfpaKfA0W3XT23GOhu34R2PDy5w.jpeg',
    heroScrim: 'linear-gradient(180deg, rgba(0, 0, 0, 0.30) 0%, rgba(0, 0, 0, 0.40) 100%)',
    thumbnailImage: '/assets/images/rfpaKfA0W3XT23GOhu34R2PDy5w.jpeg',
    processSteps: [
      'Pre-Concept',
      'Concept Design',
      'Schematic Design',
      'Detail Design',
      'Tender Documentation',
      'Construction Support',
    ],
    detailsStatementPrimary:
      'A 410 sqft villa in Riyadh — designed to tame the grandeur of the brief into something that actually feels like a home rather than a statement of it.',
    detailsBody:
      'intr ® was appointed to design a family villa where the primary challenge was scale. The rooms were large. The expectations were high. What was missing was warmth. Our approach was to anchor every space in a palette drawn from the desert landscape immediately outside — sandy limestone, smoked oak, deep terracotta, and hand-knotted wool. Furniture was positioned to create rooms within rooms, breaking large volumes into spaces that feel appropriately sized for the moments they host. Lighting was designed separately for day and night, ensuring the villa reads differently — and better — as the sun sets.',
    carouselImages: [
      '/assets/images/D3FTR7DbCik3wWKxNtw5ygXM.jpeg',
      '/assets/images/47yYRX0T08HOTkgak1ig7UXm78.jpeg',
      '/assets/images/2BZxG75U7lhGDMa9jOnSBFZWg.jpeg',
    ],
    detailsQuote:
      '" Scale is easy. The challenge is making a large home feel human — and that is where all the real design work happens. "',
    detailsRowImages: [
      '/assets/images/27s4YRp0WCrcF5Us5z0T5cnJ2yM.jpeg',
      '/assets/images/BxvpoNr0eNwpzmf0aUl7rhMv40.jpeg',
      '/assets/images/Gcnx4sELabsQDml2hUAjErsV5E.jpeg',
    ],
    detailsCaptions: [
      'Material quality signalling immediately that this is a home built for the long view, for a client who expects an environment that reflects the seriousness with which they regard domestic life.',
      'Travertine, linen, and bespoke lighting creating an environment calibrated for stillness, ease, and extended presence.',
      'A marble-topped table, hand-woven chairs, and a single pendant designed to make every meal feel considered.',
    ],
    galleryImages: [
      '/assets/images/RqxDjf1GGS7kT2Uo8o6cdE9c7w.jpeg',
      '/assets/images/CszxW7x4g5pWE0P3V9QrPA1KUL4.jpeg',
      '/assets/images/7AxNw913RzDBL5xNudZBoTw7Mk.jpeg',
      '/assets/images/Fheni6APVAyLaD8Xj18Ppjz3X9k.jpeg',
    ],
  },
];

export const HOME_SELECTED_SLUGS = [
  'private-residence',
  'soft-harmony',
  'dune-villa',
  'ciel-penthouse',
];

export function findProjectBySlug(rawSlug: string | undefined): ProjectItem | undefined {
  if (!rawSlug) return undefined;
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }
  return CMS_PROJECTS.find(
    (p) =>
      p.slug === decoded ||
      encodeURIComponent(p.slug) === rawSlug ||
      p.slug.normalize('NFD') === decoded.normalize('NFD')
  );
}

export function getUpNextProjects(currentSlug: string): ProjectItem[] {
  const filtered = CMS_PROJECTS.filter((p) => p.slug !== currentSlug);
  // Matches Framer query offset: 1, limit: 2
  return filtered.slice(1, 3);
}
