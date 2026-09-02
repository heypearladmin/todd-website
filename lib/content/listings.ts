export type ListingImage = {
  src: string;
  alt: string;
};

export type Listing = {
  slug: string;
  status: "Active" | "Price Change" | "Pending" | "Sold" | "Coming Soon";
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  livingAreaSqFt: number;
  lotSizeAcres: number;
  yearBuilt?: number;
  mlsNumber: string;
  heroImage: ListingImage;
  gallery: ListingImage[];
  /** Optional floor plan graphic, shown in the Property Details section. */
  floorPlanImage?: ListingImage;
  /**
   * Optional community-level amenity photos (clubhouse, pool, entrance,
   * etc.) for listings inside an established master-planned community.
   * Kept separate from `gallery` since these depict the community, not the
   * specific property.
   */
  communityAmenities?: {
    communityName: string;
    neighborhoodPath?: string;
    images: ListingImage[];
  };
  /** Short headline for the "About this property" section H2. */
  descriptionHeadline: string;
  description: string[];
  features: string[];
  /**
   * Fields we do not yet have confirmed data for (e.g. from the full MLS
   * sheet). Surfaced transparently on the page instead of being guessed at.
   */
  detailsPending: string[];
};

const IMAGE_DIR = "/images/listings";
const IMAGE_DIR_2 = "/images/listings2";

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

/**
 * 1930 Rothschild's photo gallery, ordered by the numeric sequence code
 * embedded in each filename (the two naming conventions in this folder —
 * "HD_<timestamp>_<seq>_..." and "Rothschild_<seq>.webp" — both carry the
 * same underlying 3-digit MLS sequence number at the end).
 * Alt text is specific for images actually reviewed; the rest use an
 * accurate-but-general "exterior"/"interior" label based on their position
 * in a standard MLS gallery (exterior → interior → exterior/grounds).
 */
function rothschildAlt(seq: number): string {
  if (seq === 1) return "Twilight front exterior of the home at 1930 Rothschild, New Braunfels, TX";
  if (seq === 3) return "Street view of 1930 Rothschild on its cul-de-sac lot in Vintage Oaks, New Braunfels, TX";
  if (seq <= 6) return "Exterior view of the home at 1930 Rothschild, New Braunfels, TX";
  if (seq === 7) return "Covered front entry with wrought-iron double doors at 1930 Rothschild, New Braunfels, TX";
  if (seq === 12) return "Living room with exposed wood beams and a limestone fireplace at 1930 Rothschild, New Braunfels, TX";
  if (seq === 33) return "Bathroom at 1930 Rothschild, New Braunfels, TX";
  if (seq <= 38) return "Interior view of the home at 1930 Rothschild, New Braunfels, TX";
  if (seq === 48) return "Aerial view of the home and lot at 1930 Rothschild, New Braunfels, TX";
  return "Exterior view of the home at 1930 Rothschild, New Braunfels, TX";
}

const ROTHSCHILD_FILES: Array<{ file: string; seq: number }> = [
  { file: "HD_1776366671144_02_1930_Rothschild_001_2.webp", seq: 1 },
  { file: "Rothschild_003.webp", seq: 3 },
  { file: "HD_1776366676797_06_1930_Rothschild_005.webp", seq: 5 },
  { file: "HD_1776366678528_08_1930_Rothschild_007.webp", seq: 7 },
  { file: "HD_1776366820522_09_1930_Rothschild_008.webp", seq: 8 },
  { file: "HD_1776366821669_10_1930_Rothschild_009.webp", seq: 9 },
  { file: "HD_1776366822703_13_1930_Rothschild_012.webp", seq: 12 },
  { file: "Rothschild_015.webp", seq: 15 },
  { file: "HD_1776366862238_17_1930_Rothschild_016.webp", seq: 16 },
  { file: "HD_1776366863449_18_1930_Rothschild_017.webp", seq: 17 },
  { file: "HD_1776366906017_23_1930_Rothschild_022.webp", seq: 22 },
  { file: "HD_1776366944501_24_1930_Rothschild_023.webp", seq: 23 },
  { file: "HD_1776366945044_25_1930_Rothschild_024.webp", seq: 24 },
  { file: "HD_1776366945567_26_1930_Rothschild_025.webp", seq: 25 },
  { file: "Rothschild_026.webp", seq: 26 },
  { file: "HD_1776366908493_31_1930_Rothschild_030.webp", seq: 30 },
  { file: "HD_1776366907241_33_1930_Rothschild_032.webp", seq: 32 },
  { file: "HD_1776366907789_34_1930_Rothschild_033.webp", seq: 33 },
  { file: "Rothschild_035.webp", seq: 35 },
  { file: "Rothschild_037.webp", seq: 37 },
  { file: "Rothschild_038.webp", seq: 38 },
  { file: "HD_1776367069522_44_1930_Rothschild_043.webp", seq: 43 },
  { file: "Rothschild_048.webp", seq: 48 },
];

const rothschildGallery: ListingImage[] = ROTHSCHILD_FILES.map(({ file, seq }) => ({
  src: `${IMAGE_DIR_2}/${file}`,
  alt: rothschildAlt(seq),
}));

const rothschildAmenityImages: ListingImage[] = [
  { file: "Rothschild_Amenities_Vintage_Oaks_entrance.webp", alt: "Vintage Oaks community entrance in New Braunfels, TX" },
  { file: "Rothschild_Amenities.webp", alt: "Vintage Oaks community clubhouse and pool amenities in New Braunfels, TX" },
  { file: "Rothschild_Amenities_Lazy_River.webp", alt: "Lazy river amenity at Vintage Oaks in New Braunfels, TX" },
  { file: "Rothschild_Amenities_Tennis_court.webp", alt: "Tennis courts at Vintage Oaks in New Braunfels, TX" },
  { file: "Rothschild_Amenities_Playground.webp", alt: "Playground at Vintage Oaks in New Braunfels, TX" },
].map(({ file, alt }) => ({ src: `${IMAGE_DIR_2}/${file}`, alt }));

/**
 * 3034 Agar Park's photo gallery, ordered by the numeric sequence code
 * embedded in each filename. Alt text is specific for images actually
 * reviewed; the rest use an accurate-but-general label based on their
 * position in a standard MLS gallery (exterior → interior → exterior/yard).
 */
function agarParkAlt(seq: number): string {
  if (seq === 1) return "Front exterior of the home at 3034 Agar Park, Bulverde, TX";
  if (seq <= 4) return "Exterior view of the home at 3034 Agar Park, Bulverde, TX";
  if (seq === 5) return "Entry hallway at 3034 Agar Park, Bulverde, TX";
  if (seq === 7) return "Bedroom at 3034 Agar Park, Bulverde, TX";
  if (seq === 9) return "Home office at 3034 Agar Park, Bulverde, TX";
  if (seq === 11) return "Living room and open kitchen at 3034 Agar Park, Bulverde, TX";
  if (seq <= 24) return "Interior view of the home at 3034 Agar Park, Bulverde, TX";
  if (seq === 30) return "Backyard and covered patio at 3034 Agar Park, Bulverde, TX";
  return "Exterior view of the home at 3034 Agar Park, Bulverde, TX";
}

const AGAR_PARK_FILES: Array<{ file: string; seq: number }> = [
  { file: "HD_1775231568331_01_3034_Agar_Pk_001.webp", seq: 1 },
  { file: "HD_1775231567630_03_3034_Agar_Pk_002.webp", seq: 2 },
  { file: "HD_1775231566906_05_3034_Agar_Pk_004.webp", seq: 4 },
  { file: "HD_1775231566578_06_3034_Agar_Pk_005.webp", seq: 5 },
  { file: "HD_1775231566238_07_3034_Agar_Pk_006.webp", seq: 6 },
  { file: "HD_1775231565857_08_3034_Agar_Pk_007.webp", seq: 7 },
  { file: "HD_1775231565528_09_3034_Agar_Pk_008.webp", seq: 8 },
  { file: "HD_1775231565188_10_3034_Agar_Pk_009.webp", seq: 9 },
  { file: "HD_1775231564797_11_3034_Agar_Pk_010.webp", seq: 10 },
  { file: "HD_1775231564470_12_11.webp", seq: 11 },
  { file: "HD_1775231564131_13_3034_Agar_Pk_012.webp", seq: 12 },
  { file: "HD_1775231563738_14_13.webp", seq: 13 },
  { file: "HD_1775231563079_16_3034_Agar_Pk_015.webp", seq: 15 },
  { file: "HD_1775231562694_17_3034_Agar_Pk_016.webp", seq: 16 },
  { file: "HD_1775231562359_18_3034_Agar_Pk_017.webp", seq: 17 },
  { file: "HD_1775231562033_19_3034_Agar_Pk_018.webp", seq: 18 },
  { file: "HD_1775231561319_21_3034_Agar_Pk_020.webp", seq: 20 },
  { file: "HD_1775231560983_22_3034_Agar_Pk_021.webp", seq: 21 },
  { file: "HD_1775231560268_24_3034_Agar_Pk_023.webp", seq: 23 },
  { file: "HD_1775231559935_25_3034_Agar_Pk_024.webp", seq: 24 },
  { file: "HD_1775231559231_27_3034_Agar_Pk_026.webp", seq: 26 },
  { file: "HD_1775231558888_28_3034_Agar_Pk_027.webp", seq: 27 },
  { file: "HD_1775231558513_29_3034_Agar_Pk_028.webp", seq: 28 },
  { file: "HD_1775231557010_31_3034_Agar_Pk_030.webp", seq: 30 },
];

const IMAGE_DIR_3 = "/images/listings3";

const agarParkGallery: ListingImage[] = AGAR_PARK_FILES.map(({ file, seq }) => ({
  src: `${IMAGE_DIR_3}/${file}`,
  alt: agarParkAlt(seq),
}));

/**
 * 509 Roadrunner Ave's photo gallery, ordered by the numeric sequence code
 * embedded in each filename. Alt text is specific for images actually
 * reviewed; the rest use an accurate-but-general label based on their
 * position in a standard MLS gallery (exterior → interior → exterior/yard).
 */
function roadrunnerAlt(seq: number): string {
  if (seq === 1) return "Front exterior of the home at 509 Roadrunner Ave, New Braunfels, TX";
  if (seq <= 5) return "Exterior view of the home at 509 Roadrunner Ave, New Braunfels, TX";
  if (seq === 6) return "Dining area with an arched window at 509 Roadrunner Ave, New Braunfels, TX";
  if (seq === 11) return "Kitchen with a view to the living room fireplace at 509 Roadrunner Ave, New Braunfels, TX";
  if (seq <= 33) return "Interior view of the home at 509 Roadrunner Ave, New Braunfels, TX";
  if (seq === 37) return "Fenced backyard and covered patio at 509 Roadrunner Ave, New Braunfels, TX";
  return "Exterior view of the home at 509 Roadrunner Ave, New Braunfels, TX";
}

const ROADRUNNER_FILES: Array<{ file: string; seq: number }> = [
  { file: "HD_1786735410414_001_001_curb360_real_estate_photography_535.webp", seq: 1 },
  { file: "HD_1786735411900_002_002_curb360_real_estate_photography_796.webp", seq: 2 },
  { file: "HD_1786735413468_004_004_curb360_real_estate_photography_190.webp", seq: 4 },
  { file: "HD_1786735414017_005_005_curb360_real_estate_photography_508.webp", seq: 5 },
  { file: "HD_1786735414568_006_006_curb360_real_estate_photography_424.webp", seq: 6 },
  { file: "HD_1786735415504_008_008_curb360_real_estate_photography_445.webp", seq: 8 },
  { file: "HD_1786735418923_009_009_curb360_real_estate_photography_413.webp", seq: 9 },
  { file: "HD_1786735419651_010_010_curb360_real_estate_photography_399.webp", seq: 10 },
  { file: "HD_1786735420245_011_011_curb360_real_estate_photography_492.webp", seq: 11 },
  { file: "HD_1786735420810_012_012_curb360_real_estate_photography_87.webp", seq: 12 },
  { file: "HD_1786735421293_013_013_curb360_real_estate_photography_441.webp", seq: 13 },
  { file: "HD_1786735422305_015_015_curb360_real_estate_photography_171.webp", seq: 15 },
  { file: "HD_1786735424308_018_018_curb360_real_estate_photography_265.webp", seq: 18 },
  { file: "HD_1786735426402_022_022_curb360_real_estate_photography_997.webp", seq: 22 },
  { file: "HD_1786735427414_023_023_curb360_real_estate_photography_932.webp", seq: 23 },
  { file: "HD_1786735429215_026_026_curb360_real_estate_photography_216.webp", seq: 26 },
  { file: "HD_1786735430226_028_028_curb360_real_estate_photography_369.webp", seq: 28 },
  { file: "HD_1786735430698_029_029_curb360_real_estate_photography_864.webp", seq: 29 },
  { file: "HD_1786735431749_031_031_curb360_real_estate_photography_393.webp", seq: 31 },
  { file: "HD_1786735433234_034_034_curb360_real_estate_photography_665.webp", seq: 34 },
  { file: "HD_1786735433810_035_035_curb360_real_estate_photography_497.webp", seq: 35 },
  { file: "HD_1786735434381_036_036_curb360_real_estate_photography_508.webp", seq: 36 },
  { file: "HD_1786735434943_037_037_curb360_real_estate_photography_246.webp", seq: 37 },
];

const IMAGE_DIR_4 = "/images/listings4";

const roadrunnerGallery: ListingImage[] = ROADRUNNER_FILES.map(({ file, seq }) => ({
  src: `${IMAGE_DIR_4}/${file}`,
  alt: roadrunnerAlt(seq),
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
    descriptionHeadline: "24 acres of Hill Country, minutes from town.",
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
  {
    slug: "1930-rothschild-new-braunfels-tx",
    status: "Active",
    streetAddress: "1930 Rothschild",
    city: "New Braunfels",
    state: "TX",
    zip: "78132",
    price: 784000,
    bedrooms: 3,
    bathrooms: 3,
    livingAreaSqFt: 2700,
    lotSizeAcres: 1.09,
    yearBuilt: 2018,
    mlsNumber: "1959292",
    heroImage: rothschildGallery[0], // twilight front exterior
    gallery: rothschildGallery,
    floorPlanImage: { src: "/images/listings2/Floor_Plan_without_Dim.webp", alt: "Floor plan of 1930 Rothschild, New Braunfels, TX (approximate, for marketing purposes only)" },
    communityAmenities: {
      communityName: "Vintage Oaks",
      neighborhoodPath: "/neighborhoods/vintage-oaks",
      images: rothschildAmenityImages,
    },
    descriptionHeadline: "Single-story living on a wooded acre in Vintage Oaks.",
    description: [
      "Hill Country living in Vintage Oaks. Set on 1.09 acres beneath mature oak trees, this custom single-story residence combines generous space, architectural detail, and a distinctive Texas Hill Country setting. Positioned on a cul-de-sac, the property offers more than an acre of land within the Vintage Oaks community.",
      "Inside, exposed wood beams and a floor-to-ceiling limestone fireplace create a striking focal point in the open living area. The thoughtfully designed kitchen connects with the living and dining spaces, creating a functional layout for everyday living and entertaining. The floor plan includes three bedrooms, three baths, and a dedicated office, providing flexibility while maintaining the convenience of single-story living. The primary suite offers generous space, while the additional bedrooms provide options for guest accommodations, hobbies, or other uses.",
      "Outside, mature oak trees and the surrounding Hill Country landscape create multiple opportunities for outdoor living and enjoyment. The three-car garage adds additional versatility, with the third bay cooled and currently configured as a workshop suitable for woodworking, hobbies, projects, or year-round workspace.",
    ],
    features: [
      "1.09 acres on a cul-de-sac lot beneath mature oak trees",
      "Single-story custom floor plan with 3 bedrooms, 3 baths, and a dedicated office",
      "Exposed wood beam ceilings in the open living area",
      "Floor-to-ceiling limestone fireplace",
      "Kitchen open to the living and dining spaces",
      "Primary suite with generous separate living space",
      "Three-car garage with a cooled third bay configured as a workshop",
      "Located within the Vintage Oaks master-planned community",
    ],
    detailsPending: ["School district", "HOA fee amount", "Property tax figures"],
  },
  {
    slug: "3034-agar-park-bulverde-tx",
    status: "Active",
    streetAddress: "3034 Agar Park",
    city: "Bulverde",
    state: "TX",
    zip: "78163",
    price: 549000,
    bedrooms: 4,
    bathrooms: 3,
    livingAreaSqFt: 2551,
    lotSizeAcres: 0.183,
    yearBuilt: 2024,
    mlsNumber: "1955294",
    heroImage: agarParkGallery[0], // front exterior
    gallery: agarParkGallery,
    floorPlanImage: { src: "/images/listings3/HD_1775231633842_02_Floor_Plan_without_Dim.webp", alt: "Floor plan of 3034 Agar Park, Bulverde, TX (approximate, for marketing purposes only)" },
    descriptionHeadline: "A nearly new home in Ventana, without the construction wait.",
    description: [
      "3034 Agar Park is a 2024-built home for sale in the Ventana community offering 4 bedrooms, 3 baths, 2,551 square feet, modern finishes, and the convenience of a completed home without the construction wait. The bright, open-concept floor plan connects the living room, kitchen, and dining areas, creating a functional layout for everyday living and entertaining.",
      "The flexible design also provides options for a home office, guest room, hobby space, or additional living area. The primary suite offers generous space, while the additional bedrooms and bathrooms provide flexibility throughout the home. Buyers looking for a newer home can enjoy contemporary finishes and a nearly new property without waiting for a new construction timeline.",
      "Outside, the covered patio and private backyard extend the living space for outdoor dining, entertaining, or relaxing. Located in Ventana, this home offers access to community amenities including pools, fitness facilities, parks, trails, and gathering spaces in a Texas Hill Country setting.",
    ],
    features: [
      "Built in 2024 — nearly new with no construction timeline",
      "Open-concept living room, kitchen, and dining areas",
      "Primary suite with generous separate living space",
      "Dedicated home office / flex room",
      "Covered patio and private backyard",
      "Attached 2-car garage",
      "Located within the Ventana master-planned community",
      "Community access to pools, fitness facilities, parks, and trails",
    ],
    detailsPending: ["School district", "HOA fee amount", "Property tax figures"],
  },
  {
    slug: "509-roadrunner-ave-new-braunfels-tx",
    status: "Price Change",
    streetAddress: "509 Roadrunner Ave",
    city: "New Braunfels",
    state: "TX",
    zip: "78130",
    price: 299000,
    bedrooms: 4,
    bathrooms: 3.5,
    livingAreaSqFt: 2550,
    lotSizeAcres: 0.184,
    yearBuilt: 2007,
    mlsNumber: "2008755",
    heroImage: roadrunnerGallery[0], // front exterior
    gallery: roadrunnerGallery,
    descriptionHeadline: "Space, updates, and New Braunfels convenience.",
    description: [
      "509 Roadrunner Ave offers approximately 2,550 square feet with 4 bedrooms, 3.5 baths, multiple living areas, a dedicated study, and flexible bonus space for a home office, hobbies, or additional living. The classic brick exterior, mature trees, and attached garage create a welcoming first impression.",
      "Inside, vaulted ceilings, a fireplace with tile surround, built-in features, ceiling fans, and updated flooring add character and function throughout the home. The kitchen features granite countertops, stainless steel appliances, tile flooring, and built-in appliances including an electric range, microwave, dishwasher, and range hood. An arched window brings natural light into the adjoining dining area.",
      "Major improvements already completed include foundation work with a transferable lifetime warranty, a newer shingle roof, a brand-new water heater, and flooring updates throughout much of the home. Outside, enjoy a fenced backyard with mature landscaping, a storage shed, manicured lawn, and covered patio.",
      "Located in New Braunfels, the property offers convenient access to shopping, dining, everyday services, and major roadways. Fischer Park, the city's 62-acre park with more than two miles of trails, fishing ponds, playgrounds, a spray ground, and a nature education center, is also nearby. New Braunfels sits along the I-35 corridor between San Antonio and Austin, offering access to both metro areas, with drive times varying by destination and traffic.",
    ],
    features: [
      "4 bedrooms, 3.5 baths, plus a dedicated study",
      "Vaulted ceilings and a fireplace with tile surround",
      "Kitchen with granite countertops and stainless steel appliances",
      "Arched window bringing natural light into the dining area",
      "Foundation work completed with a transferable lifetime warranty",
      "Newer shingle roof and brand-new water heater",
      "Fenced backyard with mature landscaping, storage shed, and covered patio",
      "Near Fischer Park (62 acres, trails, fishing ponds, playgrounds)",
    ],
    detailsPending: ["School district", "HOA fee amount", "Property tax figures"],
  },
];

export function findListing(slug: string): Listing | null {
  return listings.find((l) => l.slug === slug) ?? null;
}

export function getAllListingSlugs(): string[] {
  return listings.map((l) => l.slug);
}
