/**
 * Rear bumper corner removal, right rear.
 * The step text is our summary of one forum post. The photos are that poster's: third-party, hosted with credit,
 * and outside this site's MIT and CC BY 4.0 grants (see public/photos/rear-bumper-removal/NOTICE.md).
 */

export const REAR_BUMPER_PATH = "/towing/rear-bumper";
export const REAR_BUMPER_PHOTO_DIR = "/photos/rear-bumper-removal";

export const REAR_BUMPER_SOURCE = {
  author: "andremacd",
  site: "The INEOS Forum",
  threadTitle: "Rear bumper removal",
  threadUrl: "https://www.theineosforum.com/threads/rear-bumper-removal.12415287/",
  postUrl: "https://www.theineosforum.com/threads/rear-bumper-removal.12415287/post-1333312314",
  postNumber: 3,
  posted: "Dec 2, 2024",
  /** Post #11: the parking-sensor plug. */
  sensorPostUrl: "https://www.theineosforum.com/threads/rear-bumper-removal.12415287/post-1333317083",
  /** Post #9: replacement corner price and lead time. */
  partsPostUrl: "https://www.theineosforum.com/threads/rear-bumper-removal.12415287/post-1333316840",
  notice: "/photos/rear-bumper-removal/NOTICE.md",
};

export const REAR_BUMPER_SUMMARY =
  "The rear bumper is not one piece. A small end cap sits below the tailgate badge, between the center section and each corner, with a thin steel bracket under it. Take those two out and the corner comes off on its own. It is held by Torx screws and 13 mm bolts, two of which you reach from inside the wheel well.";

export const REAR_BUMPER_TOOLS = ["Torx T30", "Torx T40", "Torx T45", "13 mm socket"];

export const REAR_BUMPER_CAVEATS = [
  "This is one owner's account, not an INEOS procedure. None of it has been checked against workshop information.",
  "It covers the right rear corner. The left is probably a mirror image, but nobody in the thread confirmed it.",
  "The truck is a South African diesel with an aftermarket 77 L auxiliary fuel tank, which shows in the last photos. A stock truck will look different underneath.",
  "Fastener sizes are as posted. The poster gave the end-cap bolts as T40 from memory. The thread gives no torque figures.",
];

export const REAR_BUMPER_REFIT =
  "Refit in reverse order. Plug the parking sensor back in before the corner goes up, and check the rear parking sensors work before you put the tools away.";

export const REAR_BUMPER_PARTS_NOTE =
  "One owner ordered a replacement rear corner through a dealer in Dec 2024. It arrived in about a week, shipped from Belgium, and cost $534.";

export type BumperPhoto = {
  n: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

function photo(n: number, slug: string, orientation: "landscape" | "portrait", alt: string, caption: string): BumperPhoto {
  const landscape = orientation === "landscape";
  return {
    n,
    src: `${REAR_BUMPER_PHOTO_DIR}/${String(n).padStart(2, "0")}-${slug}.jpg`,
    width: landscape ? 1600 : 1200,
    height: landscape ? 1200 : 1600,
    alt,
    caption,
  };
}

export const REAR_BUMPER_PHOTOS: BumperPhoto[] = [
  photo(1, "corner-assembled", "landscape",
    "Right rear corner of a Grenadier with the bumper assembled: end cap below the tailgate badge, corner section with a parking sensor, recovery ring below.",
    "The right rear corner before work starts."),
  photo(2, "end-cap-bolts-from-below", "landscape",
    "Looking up under the end cap at its two Torx bolts, above the recovery ring.",
    "The end cap's two bolts, seen from underneath."),
  photo(3, "end-cap-lifted-off", "portrait",
    "End cap tilted up and away, showing the thin steel bracket beneath it.",
    "End cap tilted up and off. The steel bracket is underneath."),
  photo(4, "bracket-t30-screws", "portrait",
    "A Torx driver in one of the steel bracket's top screws.",
    "Removing the bracket's T30 screws from above."),
  photo(5, "corner-t45-screw", "portrait",
    "Bracket removed; a Torx driver in a screw on top of the corner section.",
    "Bracket out. Removing a T45 screw on top of the corner."),
  photo(6, "mudflap-t40-screws", "portrait",
    "A Torx driver at the mudflap screws along the rear wheel arch.",
    "Removing the mudflap's T40 screws at the wheel arch."),
  photo(7, "corner-coming-away", "portrait",
    "The corner section pulled partly away from the wheel arch, with removed parts and tools on the ground.",
    "The corner coming away from the wheel arch."),
  photo(8, "corner-underside-bolts", "landscape",
    "Underside of the corner section with two hex bolts.",
    "The two 13 mm bolts on the underside of the corner."),
  photo(9, "corner-support-bracket", "portrait",
    "With the corner off, the steel support bracket the inner bolts thread into, beside a curved mudflap bracket.",
    "Corner off: the support bracket the two inner 13 mm bolts go into."),
  photo(10, "corner-support-bracket-side", "portrait",
    "The same corner support bracket from another angle.",
    "The support bracket from another angle."),
  photo(11, "corner-off-pdc-lead", "landscape",
    "Rear frame end with the corner removed, the recovery ring, and the parking-sensor lead hanging free.",
    "Corner off. The parking-sensor lead hangs free once unplugged."),
  photo(12, "frame-end-pdc-wiring", "landscape",
    "Frame end and parking-sensor wiring behind the rear wheel, corner removed.",
    "Frame end and sensor wiring behind the rear wheel."),
  photo(13, "support-bracket-close-up", "landscape",
    "Close-up of the corner support bracket with a finger pointing at it.",
    "Close-up of the corner support bracket."),
  photo(14, "under-rear-corner", "portrait",
    "Under the rear corner with the bumper removed: brackets, the recovery ring, and a skid plate.",
    "Under the rear corner. The skid plate is probably the aftermarket auxiliary tank's guard, not a stock part."),
];

export type BumperStage = {
  id: string;
  title: string;
  steps: string[];
  photos: number[];
};

export const REAR_BUMPER_STAGES: BumperStage[] = [
  {
    id: "end-cap",
    title: "1. End cap",
    steps: [
      "Remove the two bolts that hold the end cap from underneath. The post gives them as T40 from memory, so have the T30 and T45 bits to hand as well.",
      "Tilt the cap upward and lift it off.",
    ],
    photos: [2, 3],
  },
  {
    id: "bracket",
    title: "2. Steel bracket",
    steps: [
      "Remove the two T30 screws on top of the bracket.",
      "The end-cap bolts from step 1 also hold the bracket's base, so with those and the T30s out, it lifts away.",
    ],
    photos: [4],
  },
  {
    id: "corner",
    title: "3. Corner section",
    steps: [
      "Remove the two T45 screws next to where the cap and bracket were.",
      "Remove the five T40 screws that hold the mudflap.",
      "Remove the two 13 mm bolts on the underside of the corner.",
      "Remove the last two 13 mm bolts from inside the corner. The only way to them is by working an arm in from the wheel well.",
    ],
    photos: [5, 6, 7, 8, 9, 10],
  },
  {
    id: "pdc",
    title: "4. Parking sensor",
    steps: [
      "With the corner free, unplug the parking sensor's push/pull connector and lift the corner away. The sensor stays in the bumper. It does not need to come out first.",
    ],
    photos: [11],
  },
];

export const REAR_BUMPER_BEHIND = {
  title: "Behind the corner",
  text: "With the corner off you can see the frame end, the corner support bracket, and the parking-sensor lead.",
  photos: [12, 13, 14],
};

export function bumperPhoto(n: number): BumperPhoto {
  const found = REAR_BUMPER_PHOTOS.find((item) => item.n === n);
  if (!found) throw new Error(`Missing rear bumper photo ${n}`);
  return found;
}

export const REAR_BUMPER_SEARCH: { type: string; title: string; sub: string; href: string; keywords: string }[] = [
  {
    type: "Guide",
    title: "Rear bumper corner removal",
    sub: "End cap, steel bracket, then the corner. Torx T30, T40, T45 and 13 mm. Right rear, 14 photos from the forum.",
    href: REAR_BUMPER_PATH,
    keywords:
      "rear bumper corner removal remove take off end cap bracket mudflap mud flap pdc parking sensor torx t30 t40 t45 13mm 13 mm wheel well andremacd",
  },
];
