// Downloads openly licensed photos from Wikimedia Commons for the Pictures page.
// Run from the project root:
//   node scripts/fetch-gallery-images.mjs                  fetch a photo for every picture that has none yet
//   node scripts/fetch-gallery-images.mjs --redo a,b       fetch these pictures again (use their ids)
//   node scripts/fetch-gallery-images.mjs --redo all       fetch every picture again
// For each picture it first takes the lead photo of the matching Wikipedia article (chosen by
// editors to show that subject), and only if that is not freely licensed does it search Commons.
// It saves photos to public/gallery, records each photo's credit, licence and source link in
// src/data/galleryImages.generated.ts, and writes scripts/gallery-review.html so you can check them.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const WIKI = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = 'PaathsalaGallery/1.0 (educational study site; https://paathsala.vercel.app)';
const ACCEPTED = [/^cc0/i, /^public domain/i, /^pd[ -]/i, /^cc[ -]by[ -](sa[ -])?\d/i];
const GENERATED = 'src/data/galleryImages.generated.ts';

// id -> wiki: the English Wikipedia article whose lead photo shows the subject.
//       query: a Commons search used only if the lead photo is not usable.
//       file: pin one exact Commons file, for example file: 'File:Exact name.jpg' (then run with --redo id).
export const targets = [
  { id: 'dancing-girl', wiki: 'Dancing Girl (statue)', query: 'Dancing Girl Mohenjo-daro bronze statuette' },
  { id: 'harappan-terracotta', query: 'Harappan terracotta figurine' },
  { id: 'priest-king', wiki: 'Priest-King', query: 'Priest King Mohenjo-daro' },
  { id: 'great-bath', wiki: 'Great Bath', query: 'Great Bath Mohenjo-daro' },
  { id: 'lion-capital', wiki: 'Lion Capital of Ashoka', query: 'Lion Capital of Ashoka Sarnath' },
  { id: 'sanchi-stupa', wiki: 'Sanchi Stupa', query: 'Great Stupa Sanchi' },
  { id: 'ajanta-caves', wiki: 'Ajanta Caves', query: 'Ajanta Caves' },
  { id: 'kailasa-temple', wiki: 'Kailasa temple, Ellora', query: 'Kailasa temple Ellora Cave 16' },
  { id: 'konark-sun-temple', wiki: 'Konark Sun Temple', query: 'Konark Sun Temple' },
  { id: 'brihadeeswara-temple', wiki: 'Brihadisvara Temple, Thanjavur', query: 'Brihadisvara Temple Thanjavur' },
  { id: 'qutub-minar', wiki: 'Qutb Minar', query: 'Qutub Minar' },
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

// Pick the best usable page: a JPEG, wide enough, openly licensed, not marked non-free.
export function chooseBest(pages) {
  const usable = Object.values(pages ?? {})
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
  return usable[0];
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
  return `<!doctype html><meta charset="utf-8"><title>Gallery photo review</title><style>body{font-family:sans-serif;margin:20px;background:#f6f1e3}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}figure{margin:0;background:#fff;border:1px solid #ddd;padding:8px}img{width:100%;height:190px;object-fit:cover}figcaption{font-size:12px;line-height:1.5;margin-top:6px;word-break:break-word}</style><h1>Gallery photo review</h1><p>Check that each photo shows the right subject. To replace one, add file: 'File:Exact name.jpg' to its row in scripts/fetch-gallery-images.mjs, then run the script with --redo and the id.</p><main>${figures}</main>`;
}

async function getJson(base, params, fetchImpl) {
  const url = `${base}?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  const res = await fetchImpl(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  return res.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const INFO_PARAMS = {
  prop: 'imageinfo',
  iiprop: 'url|size|mime|extmetadata',
  iiurlwidth: '1200',
  iiextmetadatafilter: 'LicenseShortName|Artist|NonFree',
};

// The lead photo Wikipedia editors chose for an article, if it is freely licensed.
export async function leadImageName(article, fetchImpl = fetch) {
  const data = await getJson(
    WIKI,
    { action: 'query', titles: article, redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free' },
    fetchImpl,
  );
  const name = data.query?.pages?.[0]?.pageimage;
  return typeof name === 'string' && name ? name : null;
}

async function pageFromTitle(title, fetchImpl) {
  const data = await getJson(COMMONS, { action: 'query', titles: title, ...INFO_PARAMS }, fetchImpl);
  return chooseBest(Object.fromEntries((data.query?.pages ?? []).map((p, i) => [i, p])));
}

export async function findPage(target, fetchImpl = fetch, log = console.log) {
  if (target.file) return pageFromTitle(target.file, fetchImpl);

  if (target.wiki) {
    try {
      const name = await leadImageName(target.wiki, fetchImpl);
      if (name) {
        const page = await pageFromTitle(`File:${name}`, fetchImpl);
        if (page) return page;
        log('  the article lead photo is not usable here, searching instead');
      }
    } catch (error) {
      log(`  Wikipedia lookup failed: ${error.message}`);
    }
  }

  const ladder = [
    `${target.query} incategory:"Featured pictures on Wikimedia Commons" filemime:image/jpeg`,
    `${target.query} incategory:"Quality images" filemime:image/jpeg`,
    `${target.query} filemime:image/jpeg filew:>1199`,
  ];
  for (const search of ladder) {
    try {
      const data = await getJson(
        COMMONS,
        { action: 'query', generator: 'search', gsrsearch: search, gsrnamespace: '6', gsrlimit: '10', ...INFO_PARAMS },
        fetchImpl,
      );
      const pages = Object.fromEntries((data.query?.pages ?? []).map((p, i) => [i, p]));
      const best = chooseBest(pages);
      if (best) return best;
    } catch (error) {
      log(`  search failed: ${error.message}`);
    }
    await sleep(400);
  }
  return undefined;
}

async function main() {
  const args = process.argv.slice(2);
  const at = args.indexOf('--redo');
  const redo = new Set(at >= 0 && args[at + 1] ? args[at + 1].split(',').map((s) => s.trim()) : []);
  const redoAll = redo.has('all');

  await mkdir('public/gallery', { recursive: true });
  const images = existsSync(GENERATED) ? parseGenerated(await readFile(GENERATED, 'utf8')) : {};
  let added = 0;

  for (const target of targets) {
    const have = images[target.id] && existsSync(`public/gallery/${target.id}.jpg`);
    const named = redo.has(target.id);
    if (have && !named && !redoAll) {
      console.log(`${target.id}: already has a photo`);
      continue;
    }
    console.log(`\n${target.id}`);
    try {
      const page = await findPage(target);
      if (!page) {
        if (named && images[target.id]) {
          // you asked for a new photo and none was found: do not keep a photo you called wrong
          delete images[target.id];
          await rm(`public/gallery/${target.id}.jpg`, { force: true });
          console.log('  no free photo found: the old photo was removed and a placeholder will show');
        } else {
          console.log('  no openly licensed photo found, kept as it was');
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
  main();
}
