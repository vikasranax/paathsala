// Downloads openly licensed photos from Wikimedia Commons for the Pictures page.
// Run from the project root:
//   node scripts/fetch-gallery-images.mjs                     fetch a photo for every picture that has none yet
//   node scripts/fetch-gallery-images.mjs --redo a,b          fetch these pictures again (use their ids)
//   node scripts/fetch-gallery-images.mjs --redo all          fetch every picture again
//   node scripts/fetch-gallery-images.mjs --candidates a      show a choice of photos for one picture
// A photo is accepted only if it is a free-licence JPEG, wide enough, landscape (unless the subject is a
// statue), its file name mentions the subject, and it does not contain words from the picture's avoid list.
// To force an exact photo, add a line to scripts/gallery-pins.json, then run with --redo and the id.
// Photos go to public/gallery, credits to src/data/galleryImages.generated.ts, and scripts/gallery-review.html
// shows everything so you can check it.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { moreTargets, moreHints } from './gallery-targets-more.mjs';
import { sculptureTargets, sculptureHints } from './gallery-targets-sculpture.mjs';

const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const WIKI = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = 'PaathsalaGallery/1.0 (educational study site; https://paathsala.vercel.app)';
const ACCEPTED = [/^cc0/i, /^public domain/i, /^pd[ -]/i, /^cc[ -]by[ -](sa[ -])?\d/i];
const GENERATED = 'src/data/galleryImages.generated.ts';
const PINS = 'scripts/gallery-pins.json';
const GLOBAL_AVOID = ['map', 'drawing', 'diagram', 'plan', 'logo', 'poster', 'postcard', 'stamp', 'coin'];

// wiki: the English Wikipedia article whose lead photo is tried first. query: a Commons search used after that.
export const targets = [
  { id: 'dancing-girl', wiki: 'Dancing Girl (prehistoric sculpture)', query: 'Dancing Girl Mohenjo-daro bronze statuette' },
  { id: 'harappan-terracotta', query: 'Harappan terracotta figurine' },
  { id: 'priest-king', wiki: 'Priest-King', query: 'Priest King Mohenjo-daro' },
  { id: 'great-bath', wiki: 'Great Bath', query: 'Great Bath Mohenjo-daro' },
  { id: 'lion-capital', wiki: 'Lion Capital of Ashoka', query: 'Lion Capital of Ashoka Sarnath' },
  { id: 'sanchi-stupa', wiki: 'Sanchi Stupa', query: 'Great Stupa Sanchi' },
  { id: 'ajanta-caves', wiki: 'Ajanta Caves', query: 'Ajanta Caves' },
  { id: 'kailasa-temple', wiki: 'Kailasa temple, Ellora', query: 'Kailasa temple Ellora Cave 16' },
  { id: 'konark-sun-temple', wiki: 'Konark Sun Temple', query: 'Konark Sun Temple' },
  { id: 'brihadeeswara-temple', wiki: 'Brihadisvara Temple, Thanjavur', query: 'Brihadisvara Temple Thanjavur' },
  { id: 'qutub-minar', wiki: 'Qutb Minar', query: 'Qutub Minar Delhi' },
  { id: 'taj-mahal', wiki: 'Taj Mahal', query: 'Taj Mahal' },
  { id: 'chola-nataraja', wiki: 'Nataraja', query: 'Chola bronze Nataraja' },
  { id: 'great-pyramid-giza', wiki: 'Great Pyramid of Giza', query: 'Great Pyramid of Giza' },
  { id: 'petra', wiki: 'Petra', query: 'Petra Jordan Treasury' },
  { id: 'machu-picchu', wiki: 'Machu Picchu', query: 'Machu Picchu' },
  { id: 'red-fort', wiki: 'Red Fort', query: 'Red Fort Delhi Lahori Gate' },
  { id: 'agra-fort', wiki: 'Agra Fort', query: 'Agra Fort' },
  { id: 'amber-fort', wiki: 'Amer Fort', query: 'Amber Fort Jaipur' },
  { id: 'fatehpur-sikri', wiki: 'Buland Darwaza', query: 'Buland Darwaza Fatehpur Sikri' },
  { id: 'humayun-tomb', wiki: "Humayun's Tomb", query: "Humayun's Tomb Delhi" },
  { id: 'gol-gumbaz', wiki: 'Gol Gumbaz', query: 'Gol Gumbaz Bijapur' },
  { id: 'charminar', wiki: 'Charminar', query: 'Charminar Hyderabad' },
  { id: 'khajuraho', wiki: 'Kandariya Mahadeva Temple', query: 'Kandariya Mahadeva Temple Khajuraho' },
  { id: 'hampi-stone-chariot', wiki: 'Vittala Temple', query: 'Stone chariot Vittala temple Hampi' },
  { id: 'shore-temple', wiki: 'Shore Temple', query: 'Shore Temple Mahabalipuram' },
  { id: 'modhera-sun-temple', wiki: 'Modhera Sun Temple', query: 'Sun Temple Modhera' },
  { id: 'belur-chennakeshava', wiki: 'Chennakeshava Temple, Belur', query: 'Chennakeshava Temple Belur' },
  { id: 'rani-ki-vav', wiki: 'Rani ki vav', query: 'Rani ki Vav Patan' },
  { id: 'mahabodhi-temple', wiki: 'Mahabodhi Temple', query: 'Mahabodhi Temple Bodh Gaya' },
  { id: 'nalanda-ruins', wiki: 'Nalanda', query: 'Nalanda Mahavihara ruins' },
  { id: 'bhimbetka', wiki: 'Bhimbetka rock shelters', query: 'Bhimbetka rock shelters paintings' },
  { id: 'iron-pillar-delhi', wiki: 'Iron pillar of Delhi', query: 'Iron pillar of Delhi' },
  { id: 'elephanta-caves', wiki: 'Elephanta Caves', query: 'Elephanta Caves Sadashiva' },
  { id: 'sarnath-buddha', query: 'Buddha preaching Sarnath Gupta sculpture' },
  { id: 'gandhara-buddha', query: 'Gandhara Buddha statue' },
  { id: 'colosseum', wiki: 'Colosseum', query: 'Colosseum Rome' },
  { id: 'great-wall-china', wiki: 'Great Wall of China', query: 'Great Wall of China Mutianyu' },
  { id: 'chichen-itza', wiki: 'Chichen Itza', query: 'El Castillo Chichen Itza' },
  { id: 'christ-the-redeemer', wiki: 'Christ the Redeemer (statue)', query: 'Christ the Redeemer Rio de Janeiro' },
  { id: 'angkor-wat', wiki: 'Angkor Wat', query: 'Angkor Wat' },
  { id: 'parthenon', wiki: 'Parthenon', query: 'Parthenon Athens' },
  { id: 'grand-canyon', wiki: 'Grand Canyon', query: 'Grand Canyon' },
  { id: 'victoria-falls', wiki: 'Victoria Falls', query: 'Victoria Falls' },
  { id: 'great-barrier-reef', wiki: 'Great Barrier Reef', query: 'Great Barrier Reef aerial' },
  { id: 'sundarbans', wiki: 'Sundarbans', query: 'Sundarbans mangrove forest' },
  { id: 'kaziranga', wiki: 'Kaziranga National Park', query: 'Kaziranga one-horned rhinoceros' },
];

// Per-picture rules. must: words (a|b means either) the file name needs. avoid: words that reject a photo.
// portraitOk: allow tall photos (statues). Everything else must be landscape.
export const hints = {
  'dancing-girl': { portraitOk: true },
  'priest-king': { portraitOk: true },
  'lion-capital': { portraitOk: true },
  'chola-nataraja': { portraitOk: true },
  'gandhara-buddha': { portraitOk: true },
  'sarnath-buddha': { portraitOk: true },
  'iron-pillar-delhi': { portraitOk: true },
  'harappan-terracotta': { portraitOk: true },
  'agra-fort': { must: ['agra'], avoid: ['monkey', 'macaque', 'langur', 'bird', 'taj'] },
  sundarbans: { must: ['sundarban'], avoid: ['kite', 'bird', 'eagle', 'owl', 'kingfisher', 'heron'] },
  'mahabodhi-temple': { must: ['mahabodhi|maha bodhi'], avoid: ['votive', 'stupa', 'statue', 'relief', 'detail', 'sculpture'] },
  'qutub-minar': { must: ['qutb|qutub|kutub'], avoid: ['iron', 'pillar', 'tree', 'detail', 'inscription'] },
  'konark-sun-temple': { must: ['konark|konarak'], avoid: ['detail', 'carving', 'sculpture', 'erotic', 'statue', 'relief', 'panel'] },
  'great-pyramid-giza': { must: ['pyramid'], avoid: ['sphinx', 'model', 'replica', 'louvre', 'vegas'] },
  'victoria-falls': { must: ['victoria'], avoid: ['bridge', 'hotel'] },
  parthenon: { must: ['parthenon'], avoid: ['nashville', 'replica', 'model', 'column', 'frieze', 'metope', 'detail'] },
  khajuraho: { must: ['khajuraho|kandariya|lakshmana|vishvanatha'], avoid: ['erotic', 'sculpture', 'couple', 'mithuna', 'detail', 'statue', 'carving', 'panel', 'relief'] },
};

targets.push(...moreTargets);
Object.assign(hints, moreHints);
targets.push(...sculptureTargets);
targets.push(
  ...[
    ['mustard', 'Brassica rapa flower'], ['pea', 'Pisum sativum flower pod'], ['china-rose', 'Hibiscus rosa-sinensis flower'], ['tomato', 'Solanum lycopersicum plant fruit'],
    ['lily', 'Lilium flower'], ['sunflower', 'Helianthus annuus flower head'], ['banyan', 'Ficus benghalensis prop roots'], ['sweet-potato', 'Ipomoea batatas tuberous roots'],
    ['potato', 'Solanum tuberosum tubers'], ['opuntia', 'Opuntia cladodes'], ['pitcher-plant', 'Nepenthes pitcher'], ['rhizophora', 'Rhizophora mangrove roots'],
    ['cuscuta', 'Cuscuta parasitic plant'], ['marchantia', 'Marchantia gemma cups'], ['selaginella', 'Selaginella plant'], ['cycas', 'Cycas revoluta'],
  ].map(([id, query]) => ({ id: `plant-${id}`, query })),
);
targets.push(
  { id: 'dilwara-temples', wiki: 'Dilwara Temples', query: 'Dilwara temple Mount Abu' },
  { id: 'lingaraja-temple', wiki: 'Lingaraja Temple', query: 'Lingaraja Temple Bhubaneswar' },
  { id: 'hoysaleswara-temple', wiki: 'Hoysaleswara Temple', query: 'Hoysaleswara Temple Halebidu' },
  { id: 'kumbhalgarh-fort', wiki: 'Kumbhalgarh', query: 'Kumbhalgarh Fort' },
  { id: 'jantar-mantar-jaipur', wiki: 'Jantar Mantar, Jaipur', query: 'Jantar Mantar Jaipur' },
  { id: 'mysore-palace', wiki: 'Mysore Palace', query: 'Mysore Palace' },
  { id: 'bibi-ka-maqbara', wiki: 'Bibi Ka Maqbara', query: 'Bibi Ka Maqbara' },
  { id: 'charaideo-moidams', query: 'Charaideo Maidam Ahom' },
  { id: 'valley-of-flowers', wiki: 'Valley of Flowers National Park', query: 'Valley of Flowers Uttarakhand' },
);
Object.assign(hints, sculptureHints);

export function cleanText(html) {
  return String(html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAccepted(licence) {
  const text = cleanText(licence);
  return ACCEPTED.some((re) => re.test(text));
}

const ratioOf = (info) => (info.height ? info.width / info.height : 2);

// Free-licence JPEGs that are wide enough, in the order Commons returned them.
export function usablePages(pages) {
  return Object.values(pages ?? {})
    .filter((p) => p.imageinfo && p.imageinfo[0])
    .filter((p) => {
      const info = p.imageinfo[0];
      const meta = info.extmetadata ?? {};
      return (
        info.mime === 'image/jpeg' &&
        (info.width ?? 0) >= 800 &&
        isAccepted(meta.LicenseShortName?.value) &&
        String(meta.NonFree?.value ?? '').toLowerCase() !== 'true'
      );
    })
    .sort((a, b) => (a.index ?? 999) - (b.index ?? 999));
}

// Does the file name fit the subject? (checks must / avoid words)
export function passes(page, rules = {}) {
  const title = String(page.title ?? '').toLowerCase().replace(/^file:/, '');
  const avoid = [...GLOBAL_AVOID, ...(rules.avoid ?? [])];
  if (avoid.some((w) => new RegExp(`\\b${w}`, 'i').test(title))) return false;
  return (rules.must ?? []).every((group) => group.split('|').some((w) => title.includes(w)));
}

export function chooseBest(pages, rules = {}, { landscape = false } = {}) {
  return usablePages(pages)
    .filter((p) => passes(p, rules))
    .find((p) => !landscape || rules.portraitOk || ratioOf(p.imageinfo[0]) >= 1.2);
}

export function buildEntry(id, page) {
  const info = page.imageinfo[0];
  const meta = info.extmetadata ?? {};
  const artist = cleanText(meta.Artist?.value) || 'Wikimedia Commons contributor';
  return {
    id,
    title: page.title,
    imageUrl: info.thumburl || info.url,
    image: {
      src: `/gallery/${id}.jpg`,
      credit: `${artist.slice(0, 120)} / Wikimedia Commons`,
      licence: cleanText(meta.LicenseShortName?.value),
      sourceUrl: info.descriptionurl,
    },
  };
}

// images: { id: { src, credit, licence, sourceUrl } }
export function renderGenerated(images) {
  const lines = Object.keys(images)
    .sort()
    .map((id) => {
      const im = images[id];
      return `  '${id}': { src: ${JSON.stringify(im.src)}, credit: ${JSON.stringify(im.credit)}, licence: ${JSON.stringify(im.licence)}, sourceUrl: ${JSON.stringify(im.sourceUrl)} },`;
    });
  return [
    "import type { GalleryImage } from './gallery';",
    '',
    '// Written by scripts/fetch-gallery-images.mjs. Do not edit by hand.',
    'export const generatedImages: Record<string, GalleryImage> = {',
    ...lines,
    '};',
    '',
  ].join('\n');
}

// Reads back what renderGenerated wrote, so a re-run keeps the photos you already have.
export function parseGenerated(text) {
  const out = {};
  const str = '("(?:[^"\\\\]|\\\\.)*")';
  const re = new RegExp(`'([a-z0-9-]+)': \\{ src: ${str}, credit: ${str}, licence: ${str}, sourceUrl: ${str} \\}`, 'g');
  let m;
  while ((m = re.exec(text))) {
    out[m[1]] = { src: JSON.parse(m[2]), credit: JSON.parse(m[3]), licence: JSON.parse(m[4]), sourceUrl: JSON.parse(m[5]) };
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PAGE_STYLE = '<style>body{font-family:sans-serif;margin:20px;background:#f6f1e3}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}figure{margin:0;background:#fff;border:1px solid #ddd;padding:8px}img{width:100%;height:200px;object-fit:cover}figcaption{font-size:12px;line-height:1.55;margin-top:6px;word-break:break-word}code{background:#eee;padding:1px 4px;user-select:all}</style>';

export function renderReview(images) {
  const figures = Object.keys(images)
    .sort()
    .map((id) => {
      const im = images[id];
      let file = im.sourceUrl;
      try {
        file = decodeURIComponent(String(im.sourceUrl).split('/wiki/')[1] ?? im.sourceUrl).replace(/_/g, ' ');
      } catch {
        // keep the raw link
      }
      return `<figure><img src="../public${esc(im.src)}" alt="${esc(id)}" loading="lazy"><figcaption><strong>${esc(id)}</strong><br>${esc(file)}<br>${esc(im.licence)} &middot; <a href="${esc(im.sourceUrl)}" target="_blank" rel="noopener">source</a></figcaption></figure>`;
    })
    .join('\n');
  return `<!doctype html><meta charset="utf-8"><title>Gallery photo review</title>${PAGE_STYLE}<h1>Gallery photo review</h1><p>Check each photo shows the right subject. If one is wrong, run: node scripts/fetch-gallery-images.mjs --candidates the-id, choose a photo, add its line to scripts/gallery-pins.json, then run with --redo the-id.</p><main>${figures}</main>`;
}

export function renderCandidates(id, pages) {
  const rules = hints[id] ?? {};
  const figures = pages
    .map((p) => {
      const info = p.imageinfo[0];
      const meta = info.extmetadata ?? {};
      const fits = passes(p, rules) && (rules.portraitOk || ratioOf(info) >= 1.2);
      const pin = `${JSON.stringify(id)}: ${JSON.stringify(p.title)}`;
      return `<figure><img src="${esc(info.thumburl || info.url)}" alt="" loading="lazy"><figcaption><strong>${esc(p.title)}</strong><br>${info.width} x ${info.height} &middot; ${esc(cleanText(meta.LicenseShortName?.value))}${fits ? ' &middot; <b>fits the rules</b>' : ''}<br>Pin line: <code>${esc(pin)}</code> <a href="${esc(info.descriptionurl)}" target="_blank" rel="noopener">page</a></figcaption></figure>`;
    })
    .join('\n');
  return `<!doctype html><meta charset="utf-8"><title>Choose a photo: ${esc(id)}</title>${PAGE_STYLE}<h1>Choose a photo for ${esc(id)}</h1><p>Copy the pin line of the photo you want into scripts/gallery-pins.json (separate lines with commas), then run: node scripts/fetch-gallery-images.mjs --redo ${esc(id)}</p><main>${figures}</main>`;
}

async function getJson(base, params, fetchImpl) {
  const url = `${base}?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  const res = await fetchImpl(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  return res.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const asPages = (data) => Object.fromEntries((data.query?.pages ?? []).map((p, i) => [i, p]));

const INFO_PARAMS = {
  prop: 'imageinfo',
  iiprop: 'url|size|mime|extmetadata',
  iiurlwidth: '1200',
  iiextmetadatafilter: 'LicenseShortName|Artist|NonFree',
};

// The lead photo Wikipedia chose for an article, if it is freely licensed (it is only a first guess).
export async function leadImageName(article, fetchImpl = fetch) {
  const data = await getJson(
    WIKI,
    { action: 'query', titles: article, redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free' },
    fetchImpl,
  );
  const name = data.query?.pages?.[0]?.pageimage;
  return typeof name === 'string' && name ? name : null;
}

async function pagesFromTitle(title, fetchImpl) {
  return asPages(await getJson(COMMONS, { action: 'query', titles: title, ...INFO_PARAMS }, fetchImpl));
}

async function searchPages(search, fetchImpl) {
  return asPages(
    await getJson(COMMONS, { action: 'query', generator: 'search', gsrsearch: search, gsrnamespace: '6', gsrlimit: '15', ...INFO_PARAMS }, fetchImpl),
  );
}

function ladderFor(target) {
  return [
    `${target.query} incategory:"Featured pictures on Wikimedia Commons" filemime:image/jpeg`,
    `${target.query} incategory:"Quality images" filemime:image/jpeg`,
    `${target.query} filemime:image/jpeg filew:>1199`,
  ];
}

// Gather photos in priority order: the article lead photo, then Featured, Quality, then everything else.
async function gather(target, fetchImpl, log, onStep) {
  const seen = new Map();
  const add = (pages) => {
    for (const p of usablePages(pages)) if (!seen.has(p.title)) seen.set(p.title, p);
  };
  if (target.wiki) {
    try {
      const name = await leadImageName(target.wiki, fetchImpl);
      if (name) add(await pagesFromTitle(`File:${name}`, fetchImpl));
    } catch (error) {
      log(`  Wikipedia lookup failed: ${error.message}`);
    }
    if (onStep(seen)) return seen;
  }
  for (const search of ladderFor(target)) {
    try {
      add(await searchPages(search, fetchImpl));
    } catch (error) {
      log(`  search failed: ${error.message}`);
    }
    if (onStep(seen)) return seen;
    await sleep(350);
  }
  return seen;
}

const asList = (seen) => Object.fromEntries([...seen.values()].map((p, i) => [i, { ...p, index: i }]));

export async function findPage(target, fetchImpl = fetch, log = console.log) {
  // A pinned photo is used as chosen: it only has to be a usable free-licence JPEG.
  if (target.file) return usablePages(await pagesFromTitle(target.file, fetchImpl))[0];

  const rules = hints[target.id] ?? {};
  let hit;
  const seen = await gather(target, fetchImpl, log, (s) => {
    hit = chooseBest(asList(s), rules, { landscape: true });
    return Boolean(hit);
  });
  // No landscape photo fits: accept a tall one that still fits the subject, rather than show nothing.
  return hit ?? chooseBest(asList(seen), rules, { landscape: false });
}

export async function collectCandidates(target, fetchImpl = fetch, log = console.log, limit = 12) {
  const seen = await gather(target, fetchImpl, log, (s) => s.size >= limit);
  return [...seen.values()].slice(0, limit);
}

async function loadPins() {
  if (!existsSync(PINS)) return {};
  try {
    return JSON.parse(await readFile(PINS, 'utf8'));
  } catch {
    throw new Error(`${PINS} is not valid JSON. Check the commas and quotes.`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const valueOf = (flag) => {
    const at = args.indexOf(flag);
    return at >= 0 && args[at + 1] ? args[at + 1].split(',').map((s) => s.trim()) : [];
  };
  const redo = new Set(valueOf('--redo'));
  const redoAll = redo.has('all');
  const candidatesFor = valueOf('--candidates');

  const pins = await loadPins();
  const all = targets.map((t) => (pins[t.id] ? { ...t, file: pins[t.id] } : t));

  if (candidatesFor.length > 0) {
    const target = all.find((t) => t.id === candidatesFor[0]);
    if (!target) throw new Error(`No picture with the id ${candidatesFor[0]}`);
    console.log(`Looking for photos of ${target.id}...`);
    const pages = await collectCandidates({ ...target, file: undefined });
    await writeFile('scripts/gallery-candidates.html', renderCandidates(target.id, pages));
    console.log(`${pages.length} photos found. Open scripts/gallery-candidates.html, choose one, and follow the steps at the top.`);
    return;
  }

  await mkdir('public/gallery', { recursive: true });
  const images = existsSync(GENERATED) ? parseGenerated(await readFile(GENERATED, 'utf8')) : {};
  let added = 0;

  for (const target of all) {
    const have = images[target.id] && existsSync(`public/gallery/${target.id}.jpg`);
    const named = redo.has(target.id);
    if (have && !named && !redoAll) {
      console.log(`${target.id}: already has a photo`);
      continue;
    }
    console.log(`\n${target.id}${target.file ? ' (pinned)' : ''}`);
    try {
      const page = await findPage(target);
      if (!page) {
        if (named && images[target.id]) {
          // you asked for a new photo and none fits: a placeholder is better than a wrong photo
          delete images[target.id];
          await rm(`public/gallery/${target.id}.jpg`, { force: true });
          console.log('  no photo fits: the old photo was removed and a placeholder will show');
          console.log(`  to choose one yourself run: node scripts/fetch-gallery-images.mjs --candidates ${target.id}`);
        } else {
          console.log('  no suitable free photo found, kept as it was');
        }
        continue;
      }
      const entry = buildEntry(target.id, page);
      const res = await fetch(entry.imageUrl, { headers: { 'User-Agent': USER_AGENT } });
      if (!res.ok) throw new Error(`download returned ${res.status}`);
      await writeFile(`public/gallery/${target.id}.jpg`, Buffer.from(await res.arrayBuffer()));
      images[target.id] = entry.image;
      added++;
      console.log(`  ${entry.title}`);
      console.log(`  ${entry.image.licence}`);
    } catch (error) {
      console.log(`  skipped: ${error.message}`);
    }
    await sleep(600);
  }

  await writeFile(GENERATED, renderGenerated(images));
  await writeFile('scripts/gallery-review.html', renderReview(images));
  console.log(`\nAdded or replaced ${added} photos. ${Object.keys(images).length} pictures now have a photo.`);
  console.log('Open scripts/gallery-review.html in your browser and check each photo shows the right subject.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
