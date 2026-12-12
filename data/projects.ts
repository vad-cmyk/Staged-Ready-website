// Portfolio case studies. Each entry becomes a case-study card with a
// before/after comparison slider on the homepage and the /portfolio page.
//
// Shape of one entry:
//   id            — unique slug, e.g. "norfolk-3bed-newbuild"
//   title         — e.g. "3-Bed New Build"
//   propertyType  — "sale" | "hmo" | "serviced" — controls which filter tab shows it
//   location      — e.g. "Norfolk"
//   beforeImage   — optional path under /brand_assets/...
//   afterImage    — optional path under /brand_assets/...
//   stagedIn      — optional, e.g. "5 days"
//   result        — optional, e.g. "Sold within 3 weeks"
//   feedback      — optional client quote shown on the card
//   summary       — optional longer blurb
//
// If only one of beforeImage/afterImage is set, the card shows that single
// image instead of a slider. If neither is set, the card shows a plain
// placeholder-free text card. Add real case studies here as before/after
// photos and results become available — copy the commented example below.
//
// {
//   id: 'norfolk-3bed-newbuild',
//   title: '3-Bed New Build',
//   propertyType: 'sale',
//   location: 'Norfolk',
//   beforeImage: '/brand_assets/IMG_0503.JPG',
//   afterImage: '/brand_assets/IMG_0518.JPG',
//   stagedIn: '5 days',
//   result: 'Sold within 3 weeks',
// },

export type RoomPair = { room: string; before: string; after: string };

export type Project = {
  id: string;
  title: string;
  propertyType: 'sale' | 'hmo' | 'serviced';
  location: string;
  beforeImage?: string;
  afterImage?: string;
  stagedIn?: string;
  result?: string;
  summary?: string;
  /** Screen-reader descriptions of the before/after photos */
  beforeAlt?: string;
  afterAlt?: string;
  /** Photo frame shape, e.g. '4 / 5' for portrait shots (default '4 / 3') */
  aspectRatio?: string;
  /** Room-by-room before/after photos. When set, the project gets its own
   *  page at /portfolio/<id> and the card links to it. */
  gallery?: RoomPair[];
  /** A short client quote shown on the card, e.g. "Jaz made the whole process effortless." */
  feedback?: string;
};

// Locations are listed as Norfolk pending exact towns from Vad.
// beforeImage + feedback: [VAD TO SUPPLY] — the card upgrades itself to a
// before/after slider and shows the quote as soon as they're added here.
// Numbered photos in /public/images/portfolio/norwich-apt<N>/ come in
// before/after pairs: an odd number is the empty room, the next number the
// same room staged.
const pairs = (apt: number, rooms: [number, string][]): RoomPair[] =>
  rooms.map(([n, room]) => ({
    room,
    before: `/images/portfolio/norwich-apt${apt}/${String(n).padStart(2, '0')}.jpg`,
    after: `/images/portfolio/norwich-apt${apt}/${String(n + 1).padStart(2, '0')}.jpg`,
  }));

export const projects: Project[] = [
  // Norwich new development — 3 apartments staged for sale in 8 days (Dec 2026).
  // Results confirmed by Vad: apartments 2 and 6 sold within 2 weeks of staging.
  {
    id: 'norwich-development-apartment-2',
    title: 'New Development, Apartment 2',
    propertyType: 'sale',
    location: 'Norwich',
    beforeImage: '/images/portfolio/norwich-apt2-before.jpg',
    afterImage: '/images/portfolio/norwich-apt2-after.jpg',
    beforeAlt: 'Apartment 2 before staging: an empty room with pale blue walls and pink carpet',
    afterAlt: 'Apartment 2 after staging: a double bed, cream loveseat, desk and artwork on a jute rug',
    aspectRatio: '4 / 5',
    stagedIn: '8 days (all three apartments)',
    result: 'Sold within 2 weeks of staging',
    summary: 'One of three apartments in a new development block, staged for sale throughout.',
    gallery: pairs(2, [
      [1, 'Main bedroom'],
      [3, 'Main bedroom'],
      [5, 'Main bedroom'],
      [11, 'Bathroom'],
      [13, 'Second bedroom'],
      [15, 'Open-plan living and kitchen'],
      [17, 'Kitchen'],
      [19, 'Kitchen and dining'],
    ]),
  },
  {
    id: 'norwich-development-apartment-6',
    title: 'New Development, Apartment 6',
    propertyType: 'sale',
    location: 'Norwich',
    beforeImage: '/images/portfolio/norwich-apt6-before.jpg',
    afterImage: '/images/portfolio/norwich-apt6-after.jpg',
    beforeAlt: 'Apartment 6 before staging: an empty panelled living room with bare pine floorboards',
    afterAlt: 'Apartment 6 after staging: a cream sofa, armchairs, leather pouffes and a coffee table on a woven rug',
    aspectRatio: '4 / 5',
    stagedIn: '8 days (all three apartments)',
    result: 'Sold within 2 weeks of staging',
    summary: 'Open-plan living, dining, bedrooms and bathrooms furnished and styled for viewings.',
    gallery: pairs(6, [
      [21, 'Living room'],
      [23, 'Living room'],
      [25, 'Dining area'],
      [9, 'Main bedroom'],
      [11, 'Main bedroom'],
      [13, 'Main bedroom'],
      [7, 'Second bedroom'],
      [1, 'Study'],
      [3, 'Study'],
      [5, 'Study'],
      [15, 'Bathroom'],
      [19, 'Bathroom'],
      [17, 'Shower room'],
    ]),
  },
  {
    id: 'norwich-development-apartment-5',
    title: 'New Development, Apartment 5',
    propertyType: 'sale',
    location: 'Norwich',
    beforeImage: '/images/portfolio/norwich-apt5-before.jpg',
    afterImage: '/images/portfolio/norwich-apt5-after.jpg',
    beforeAlt: 'Apartment 5 before staging: an empty panelled bedroom with grey carpet',
    afterAlt: 'Apartment 5 after staging: an upholstered bed, bench, bedside lamps and artwork',
    aspectRatio: '4 / 5',
    stagedIn: '8 days (all three apartments)',
    summary: 'Panelled period-style rooms staged to show buyers the space and light.',
    gallery: pairs(5, [
      [1, 'Living room'],
      [3, 'Living room'],
      [5, 'Living room'],
      [7, 'Main bedroom'],
      [9, 'Main bedroom'],
      [11, 'Second bedroom'],
      [13, 'Second bedroom'],
      [15, 'Second bedroom'],
      [21, 'Kitchen'],
      [17, 'Bathroom'],
      [19, 'Hallway'],
    ]),
  },
  {
    id: 'barn-conversion-serviced-accommodation',
    title: 'Barn Conversion Short-Let',
    propertyType: 'serviced',
    location: 'Norfolk',
    afterImage: '/brand_assets/IMG_1601.jpg',
    summary:
      'Turnkey furnishing of an open-plan barn conversion for serviced accommodation — living, kitchen and bedrooms styled to photograph beautifully for Airbnb and Booking.com.',
  },
  {
    id: 'home-staged-for-sale',
    title: 'Home Staged for Sale',
    propertyType: 'sale',
    location: 'Norfolk',
    afterImage: '/brand_assets/IMG_0566.JPG',
    summary:
      'Full staging of a property going to market — living room, bedrooms and hallway dressed so buyers can picture themselves living there.',
  },
  {
    id: 'hmo-furniture-package',
    title: 'HMO Furniture Package',
    propertyType: 'hmo',
    location: 'Norfolk',
    afterImage: '/brand_assets/IMG_0503.JPG',
    summary:
      'Multi-room furnishing for an HMO — every letting bedroom plus communal spaces, specified for durability and tenant turnover.',
  },
];
