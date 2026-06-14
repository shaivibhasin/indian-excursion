// ─────────────────────────────────────────────────────────────────────────────
//  CENTRALIZED IMAGE MANAGEMENT
// ─────────────────────────────────────────────────────────────────────────────
//
//  This is the SINGLE place to manage every tour / category / card image.
//
//  HOW TO USE
//  ----------
//  • Each tour, category and Tours-page card has ONE camelCase key below.
//  • Paste a value to assign an image. Two kinds of value are accepted:
//        1. A remote URL ...........  "https://example.com/taj.jpg"
//        2. A local image path ......  an imported asset (see founder/cert/gallery
//                                      examples at the bottom of this file)
//  • Leave a key as "" (empty string) and the app will automatically:
//        – render the neutral PLACEHOLDER_IMAGE instead of a broken image, and
//        – log the missing key to the console (so it never silently disappears).
//
//  Components NEVER hard-code image paths anymore — they call getPhoto(id|slug|name)
//  which normalizes the identifier to the matching key below.
//
//  To see every key that still needs an image at any time, call
//  getMissingPhotoKeys() (also printed once on load in development).
// ─────────────────────────────────────────────────────────────────────────────

// Local bundled assets (already shipped with the site). Replace any of these with
// a "https://…" string if you ever want to swap to a remote image.
import founderImg from '../assets/images/founder.jpg'
import cert1 from '../assets/images/cert1.jpg'
import cert2 from '../assets/images/cert2.jpg'
import cert3 from '../assets/images/cert3.jpg'
import gallery1 from '../assets/images/gallery1.jpg'
import gallery2 from '../assets/images/gallery2.jpg'
import gallery3 from '../assets/images/gallery3.jpg'
import gallery4 from '../assets/images/gallery4.jpg'
import image1 from '../assets/images/image1.png'
import image2 from '../assets/images/image2.png'
import image3 from '../assets/images/image3.png'
import image4 from '../assets/images/image4.png'
import image5 from '../assets/images/image5.png'
import image6 from '../assets/images/image6.png'
import image7 from '../assets/images/image7.png'
import image8 from '../assets/images/image8.png'
import image9 from '../assets/images/image9.png'
import image10 from '../assets/images/image10.png'
import image11 from '../assets/images/image11.png'
import image12 from '../assets/images/image12.png'
import image13 from '../assets/images/image13.png'
import image14 from '../assets/images/image14.png'
import image15 from '../assets/images/image15.png'
import image16 from '../assets/images/image16.png'
import image17 from '../assets/images/image17.png'
import image18 from '../assets/images/image18.png'
import image19 from '../assets/images/image19.png'
import image20 from '../assets/images/image20.png'
import image21 from '../assets/images/image21.png'
import image22 from '../assets/images/image22.png'
import image23 from '../assets/images/image23.png'
import image24 from '../assets/images/image24.png'
import image25 from '../assets/images/image25.png'
import image26 from '../assets/images/image26.png'
import image27 from '../assets/images/image27.png'
import image28 from '../assets/images/image28.png'
import image29 from '../assets/images/image29.png'
import image30 from '../assets/images/image30.png'



// ── THE IMAGE TABLE ──────────────────────────────────────────────────────────
// Key = camelCase identifier of the tour / category / card.
// Value = image URL, imported asset, or "" (→ placeholder + logged as missing).
export const photoConfig = {
  // ── CATEGORY HEROES ────────────────────────────────────────────────────────
  culturalHeritage: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1600&q=90&fit=crop',
  wildlife:         'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1600&q=90&fit=crop',
  rajasthan:        'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=90&fit=crop',
  northIndia:       'https://images.unsplash.com/photo-1545126327-7a0e4c8f7b28?w=1600&q=90&fit=crop',
  southIndia:       'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1600&q=90&fit=crop',
  himalayan:        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=90&fit=crop',
  adventure:        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=90&fit=crop',
  fairsFestivals:   'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=1600&q=90&fit=crop',

  // ── CULTURAL & HERITAGE TOURS ────────────────────────────────────────────────
  heritageIndiaTigerTour:     'https://images.unsplash.com/photo-1548013146-72479768bada?w=1600&q=90&fit=crop',
  discoverIndia:               image29,
  centralIndiaTour:           image30,
  indianCulturalHeritageTour: image21,
  culturalIndiaTour:          'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=90&fit=crop',
  colorfulGujarat:            image28,
  buddhasFootsteps:           image27,
  // ── WILDLIFE TOURS ───────────────────────────────────────────────────────────
  bestOfIndiaWildlifeTour:   image1,
  rajasthanWildlifeTour:    'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1600&q=90&fit=crop',
  tigerTourKanhaBandhavgarh:'https://images.unsplash.com/photo-1615824996195-f780bba7cfab?w=1600&q=90&fit=crop',
  kanhaKiplingsCountry:      image2,
  birdingAndTigersTour:     'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1600&q=90&fit=crop',
  corbettAdventureTour:      image3,
  royalBengalTigerTour:     'https://images.unsplash.com/photo-1591025207163-942350e47db2?w=1600&q=90&fit=crop',

  // ── RAJASTHAN TOURS ──────────────────────────────────────────────────────────
  rajasthanTourTiger:    'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=90&fit=crop',
  rajasthanCulturalTour: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1600&q=90&fit=crop',
  pushkarFairTour:       'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=1600&q=90&fit=crop',
  rajasthanHeritageTour:  image5,
  rajasthanWithGoa:      'https://images.unsplash.com/photo-1591017171892-4f7a31c9cad7?w=1600&q=90&fit=crop',
  rajasthanVillageTour:   image6,
  taleOfBeautifulCities: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1600&q=90&fit=crop',
  historyAndTheWilds:    'https://images.unsplash.com/photo-1516563012543-b28a0f7c1d00?w=1600&q=90&fit=crop',

  // ── NORTH INDIA TOURS ────────────────────────────────────────────────────────
  // ⚠ No dedicated images today — these are the cards that were showing the
  //   generic category fallback. Paste real images here to fix them.
  alongTheGanges:            image22,
  northIndiaTourWithGoa:     image23,
  himalayasGoldenTempleTour: image24,
  northEastIndiaTour:        image25,
  beautifulKashmir:          image26,

  // ── SOUTH INDIA TOURS ────────────────────────────────────────────────────────
  southIndiaBeachTour:            image17,
  goldenTriangleKeralaTour:       image18,
  theSouthernSplendor:            image7,
  keralaTour:                     image19,
  southIndiaCulturalHeritageTour: image20,

  // ── HIMALAYAN TOURS ──────────────────────────────────────────────────────────
  indiaNepalBhutanTour:        image14,
  indiaWithNepalTour:          image15,
  sikkimsBestKanchenjungaTrek: image16,

  // ── ADVENTURE TOURS ──────────────────────────────────────────────────────────
  himalayanAdventureTrekkingTourPackages: image13,

  // ── FAIRS & FESTIVALS TOURS ──────────────────────────────────────────────────
  pushkarFairPackageTour:      image4,
  jaisalmerDesertFestivalTour: image12,
  elloraFestivalTour:          image8,
  khajurahoDanceFestivalTour:  image9,
  hemisFestivalLadakhTour:     image11,
  puriRathYatraKonarkTour:     image10,

  // ── TOURS-PAGE PREVIEW CARDS (catData grid) ──────────────────────────────────
  // Cultural & Heritage
  goldenTriangleSplendour: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=340&q=80&fit=crop',
  khajurahoOrchha:         'https://images.unsplash.com/photo-1608112197744-4eba9a5d8a2c?w=800&q=80&fit=crop',
  rajputanaHeritage:       'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80&fit=crop',
  // Wildlife
  tigerTrailKanha:    'https://images.unsplash.com/photo-1615824996195-f780bba7cfab?w=800&q=80&fit=crop',
  bandhavgarhSafari:  'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80&fit=crop',
  ranthambhoreCircuit:'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80&fit=crop',
  // Rajasthan
  royalRajasthan:  'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80&fit=crop',
  desertDunes:     'https://images.unsplash.com/photo-1590050751812-25b55b08e6e4?w=800&q=80&fit=crop',
  lakesideUdaipur: 'https://images.unsplash.com/photo-1591017171892-4f7a31c9cad7?w=800&q=80&fit=crop',
  // North India
  spiritualNorthIndia: 'https://images.unsplash.com/photo-1561117825-c55a8afe5c0d?w=800&q=80&fit=crop',
  himalayanFoothills:  'https://images.unsplash.com/photo-1545126327-7a0e4c8f7b28?w=800&q=80&fit=crop',
  agraMathura:         'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80&fit=crop',
  // South India
  keralaBackwaters: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80&fit=crop',
  tamilNaduTemples: 'https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=800&q=80&fit=crop',
  karnatakaHeritage:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&fit=crop',
  // Himalayan
  ladakhExpedition:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&fit=crop',
  spitiValley:     'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&fit=crop',
  shimlaManali:    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80&fit=crop',
  // Adventure
  roopkundTrek:    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&fit=crop',
  valleyOfFlowers: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&fit=crop',
  rishikeshRafting:'https://images.unsplash.com/photo-1558618047-f4e60f3c7ccd?w=800&q=80&fit=crop',
  // Fairs & Festivals
  pushkarCamelFair:'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800&q=80&fit=crop',
  holiInVrindavan: 'https://images.unsplash.com/photo-1590050751812-25b55b08e6e4?w=800&q=80&fit=crop',
  kumbhMela:       'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80&fit=crop',

  // ── STATIC PAGE IMAGES (local bundled assets) ────────────────────────────────
  founder: founderImg,
  cert1,
  cert2,
  cert3,
  gallery1,
  gallery2,
  gallery3,
  gallery4,
}

// ── PLACEHOLDER ──────────────────────────────────────────────────────────────
// Self-contained inline SVG (no network request) shown wherever an image key is
// empty/unknown. Neutral, on-brand tones so it never looks like a hard error.
export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a1208"/>
          <stop offset="1" stop-color="#0c0904"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <text x="600" y="395" font-family="Georgia, 'Times New Roman', serif" font-size="44"
            fill="#b8872a" text-anchor="middle" opacity="0.85">Indian Excursion</text>
      <text x="600" y="450" font-family="Arial, sans-serif" font-size="22" letter-spacing="4"
            fill="#8a7a55" text-anchor="middle" opacity="0.7">IMAGE COMING SOON</text>
    </svg>`
  )

// ── KEY NORMALIZER ───────────────────────────────────────────────────────────
// Converts a kebab-case id ("heritage-india-tiger-tour"), a category slug
// ("cultural-heritage") or a free-text name ("Khajuraho & Orchha") into the
// matching camelCase key used in photoConfig. Idempotent for keys already in
// camelCase.
export function toPhotoKey(input) {
  if (!input) return ''
  const parts = String(input)
    .replace(/['’]/g, '')            // drop apostrophes: Buddha's → Buddhas
    .split(/[^a-zA-Z0-9]+/)          // split on spaces, "-", "&", em-dashes, etc.
    .filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) {
    // Single token — assume it's already a key; just lower-case the first char.
    return parts[0].charAt(0).toLowerCase() + parts[0].slice(1)
  }
  return parts
    .map((p, i) =>
      i === 0
        ? p.toLowerCase()
        : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()
    )
    .join('')
}

// ── MISSING-IMAGE LOGGING ────────────────────────────────────────────────────
const _loggedMissing = new Set()
function logMissingPhoto(key, original) {
  if (_loggedMissing.has(key)) return // log each key only once to avoid spam
  _loggedMissing.add(key)
  const ref = original && original !== key ? ` (requested as "${original}")` : ''
  console.warn(
    `[photoConfig] Missing image for key "${key}"${ref} — showing placeholder. ` +
      `Add an image in src/data/photoConfig.js.`
  )
}

// ── MAIN RESOLVER ────────────────────────────────────────────────────────────
// Accepts a tour id, category slug, card name, or an exact photoConfig key.
// Returns the configured image, or the placeholder (and logs) when missing.
export function getPhoto(idOrSlugOrName) {
  const key = toPhotoKey(idOrSlugOrName)
  const src = photoConfig[key]
  if (!src) {
    logMissingPhoto(key || String(idOrSlugOrName), idOrSlugOrName)
    return PLACEHOLDER_IMAGE
  }
  return src
}

// ── AUDIT HELPER ─────────────────────────────────────────────────────────────
// Returns every key whose image has not been assigned yet (value is empty).
export function getMissingPhotoKeys() {
  return Object.keys(photoConfig).filter((k) => !photoConfig[k])
}

// In development, print the outstanding list once on load so missing images are
// never a surprise.
if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
  const missing = getMissingPhotoKeys()
  if (missing.length) {
    console.warn(
      `[photoConfig] ${missing.length} image key(s) still need an image assigned:\n` +
        missing.map((k) => `  • ${k}`).join('\n')
    )
  }
}
