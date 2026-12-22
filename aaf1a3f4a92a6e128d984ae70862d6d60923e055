export type ListingImage = {
  src: string;
  alt: string;
};

export type Listing = {
  slug: string;
  status: "Active" | "Pending" | "Sold" | "Coming Soon";
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  livingAreaSqFt: number;
  lotSizeAcres: number;
  mlsNumber: string;
  heroImage: ListingImage;
  gallery: ListingImage[];
  description: string[];
  features: string[];
  /**
   * Fields we do not yet have confirmed data for (e.g. from the full MLS
   * sheet). Surfaced transparently on the page instead of being guessed at.
   */
  detailsPending: string[];
};

const IMAGE_DIR = "/images/listings";

/**
 * The MLS/IDX photo sequence for 130 Water Park Rd is not grouped by room —
 * these bands reflect the actual order (grounds/driveway → exterior →
 * interior → exterior/grounds again) confirmed by sampling the sequence.
 * Alt text for images outside the sampled set uses the accurate band label
 * rather than inventing specific room contents.
 */
function bandAlt(n: number): string {
  if (n <= 5) return "Wooded acreage and driveway at 130 Water Park Rd, Wimberley, TX";
  if (n === 6) return "Front exterior of the home at 130 Water Park Rd, Wimberley, TX";
  if (n <= 8) return "Exterior view of the home at 130 Water Park Rd, Wimberley, TX";
  if (n === 9) return "Entry foyer at 130 Water Park Rd, Wimberley, TX";
  if (n === 10) return "Living room with stone fireplace at 130 Water Park Rd, Wimberley, TX";
  if (n === 12) return "Kitchen at 130 Water Park Rd, Wimberley, TX";
  if (n <= 17) return "Interior room at 130 Water Park Rd, Wimberley, TX";
  if (n === 18) return "Bedroom at 130 Water Park Rd, Wimberley, TX";
  if (n <= 25) return "Interior room at 130 Water Park Rd, Wimberley, TX";
  if (n === 26) return "Rear exterior and deck at 130 Water Park Rd, Wimberley, TX";
  if (n <= 30) return "Exterior view of the home at 130 Water Park Rd, Wimberley, TX";
  if (n === 31) return "Wooded acreage trail at 130 Water Park Rd, Wimberley, TX";
  if (n <= 34) return "Grounds and acreage at 130 Water Park Rd, Wimberley, TX";
  if (n === 35) return "Twilight exterior view of the home at 130 Water Park Rd, Wimberley, TX";
  if (n <= 39) return "Exterior and grounds at 130 Water Park Rd, Wimberley, TX";
  return "Rainwater collection system at 130 Water Park Rd, Wimberley, TX";
}

const WATER_PARK_FILENAMES = [
  "HD_1779304557157_1_130_Water_Park.jpeg",
  "HD_1779304558554_2_130_Water_Park.jpeg",
  "HD_1779304559184_3_130_Water_Park.jpeg",
  "HD_1779304559714_4_130_Water_Park.jpeg",
  "HD_1779304560437_5_130_Water_Park.jpeg",
  "HD_1779304561469_6_130_Water_Park.jpeg",
  "HD_1779304561993_7_130_Water_Park.jpeg",
  "HD_1779304562329_8_130_Water_Park.jpeg",
  "HD_1779304562635_9_130_Water_Park.jpeg",
  "HD_1779304563021_10_130_Water_Park.jpeg",
  "HD_1779304563319_11_130_Water_Park.jpeg",
  "HD_1779304563619_12_130_Water_Park.jpeg",
  "HD_1779304563924_13_130_Water_Park.jpeg",
  "HD_1779304564218_14_130_Water_Park.jpeg",
  "HD_1779304564613_15_130_Water_Park.jpeg",
  "HD_1779304564906_16_130_Water_Park.jpeg",
  "HD_1779304565194_17_130_Water_Park.jpeg",
  "HD_1779304565506_18_130_Water_Park.jpeg",
  "HD_1779304565806_19_130_Water_Park.jpeg",
  "HD_1779304566200_20_130_Water_Park.jpeg",
  "HD_1779304566486_21_130_Water_Park.jpeg",
  "HD_1779304566769_22_130_Water_Park.jpeg",
  "HD_1779304567052_23_130_Water_Park.jpeg",
  "HD_1779304567339_24_130_Water_Park.jpeg",
  "HD_1779304567726_25_130_Water_Park.jpeg",
  "HD_1779304568028_26_130_Water_Park.jpeg",
  "HD_1779304568337_27_130_Water_Park.jpeg",
  "HD_1779304568651_28_130_Water_Park.jpeg",
  "HD_1779304568958_29_130_Water_Park.jpeg",
  "HD_1779304569324_30_130_Water_Park.jpeg",
  "HD_1779304569654_31_130_Water_Park.jpeg",
  "HD_1779304569971_32_130_Water_Park.jpeg",
  "HD_1779304570347_33_130_Water_Park.jpeg",
  "HD_1779304570655_34_130_Water_Park.jpeg",
  "HD_1779304570957_35_130_Water_Park.jpeg",
  "HD_1779304571267_36_130_Water_Park.jpeg",
  "HD_1779304571577_37_130_Water_Park.jpeg",
  "HD_1779304571955_38_130_Water_Park.jpeg",
  "HD_1779304572277_39_130_Water_Park.jpeg",
  "HD_1779304574417_40_130_Water_Park.jpeg",
];

const waterParkGallery: ListingImage[] = WATER_PARK_FILENAMES.map((file, i) => ({
  src: `${IMAGE_DIR}/${file}`,
  alt: bandAlt(i + 1),
}));

export const listings: Listing[] = [
  {
    slug: "130-water-park-rd-wimberley-tx",
    status: "Active",
    streetAddress: "130 Water Park Rd",
    city: "Wimberley",
    state: "TX",
    zip: "78676",
    price: 3500000,
    bedrooms: 4,
    bathrooms: 4.5,
    livingAreaSqFt: 4943,
    lotSizeAcres: 24.03,
    mlsNumber: "1950638",
    heroImage: waterParkGallery[5], // front exterior, image 6
    gallery: waterParkGallery,
    description: [
      "Set back at the end of a long, tree-lined driveway on just over 24 acres, this Hill Country estate pairs serious acreage with a stone-and-timber home built for both everyday living and entertaining. Mature oaks and pecans shade the grounds, and a network of trails winds through the wooded pasture behind the house.",
      "Inside, a vaulted great room centers on a floor-to-ceiling stone fireplace, opening to a chef's kitchen with a center island, granite counters, and stainless appliances. A formal double-door entry, hardwood and stone flooring throughout the main living areas, and a primary suite with a private bath round out a layout built for a full-time residence or a Hill Country retreat.",
      "The home is built into the hillside, with covered porches and a second-story deck overlooking the property, an attached multi-bay garage, and a rainwater collection system. Elevated views of the surrounding hills are visible from the rear of the home and the upper deck.",
    ],
    features: [
      "24.03 acres with mature oak and pecan tree cover",
      "Long private driveway with a circular motor court",
      "Stone-and-timber Hill Country architecture with covered porches",
      "Vaulted great room with a floor-to-ceiling stone fireplace",
      "Chef's kitchen with center island, granite counters, and stainless appliances",
      "Primary suite with a private en-suite bath",
      "Second-story covered deck with elevated hill views",
      "Attached multi-bay garage",
      "Rainwater collection system",
      "Wooded trails throughout the property",
    ],
    detailsPending: [
      "Year built",
      "Exact garage bay count",
      "School district",
      "Utilities (well/septic details)",
      "Property tax figures",
      "Full agent remarks from the MLS listing",
    ],
  },
];

export function findListing(slug: string): Listing | null {
  return listings.find((l) => l.slug === slug) ?? null;
}

export function getAllListingSlugs(): string[] {
  return listings.map((l) => l.slug);
}
