/**
 * Génère les images optimisées du site à partir des originaux de `ressources/`.
 *
 * - Photos : AVIF + WebP en plusieurs largeurs (sans agrandissement) + JPEG de repli.
 * - Logo : versions rondes transparentes pour l'en-tête et le pied de page.
 * - Favicons et image Open Graph (1200×630).
 *
 * Usage : npm run images
 * Pour ajouter une photo : la déposer dans `ressources/`, l'ajouter à PHOTOS ci-dessous,
 * puis la déclarer dans `src/data/photos.ts`.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = "ressources";
const PHOTO_OUT = "public/images/photos";
const BRAND_OUT = "public/images/brand";
const PUBLIC_DIR = "public";
const WIDTHS = [480, 800, 1280];

/** Original → nom de fichier descriptif (utilisé aussi dans src/data/photos.ts). */
const PHOTOS = {
  "photo_2026-12-10_19-25-18.jpg": "immobilisation-plan-dur-collier-cervical",
  "photo_2026-12-10_19-25-24.jpg": "demonstration-defibrillateur-acls",
  "photo_2026-12-10_19-25-21.jpg": "attelles-depression-ventilation-ballon",
  "photo_2026-12-10_19-25-35.jpg": "mannequins-rcp-defibrillateur-bls",
  "photo_2026-12-10_19-25-51.jpg": "manoeuvre-heimlich-premiers-secours",
  "photo_2026-12-10_19-25-32.jpg": "cours-theorique-salle-formation",
  "photo_2026-12-10_19-25-12.jpg": "mise-en-situation-victime-traumatisee",
  "photo_2026-12-10_19-25-16.jpg": "participants-formation-peka",
  "photo_2026-12-10_19-25-27.jpg": "moniteur-defibrillateur-materiel-voies-aeriennes",
  "photo_2026-12-10_19-25-30.jpg": "formateur-palettes-defibrillation",
  "photo_2026-12-10_19-25-39.jpg": "atelier-rcp-mannequins-salle",
  "photo_2026-12-10_19-25-42.jpg": "exercice-desobstruction-voies-aeriennes",
  "photo_2026-12-10_19-25-45.jpg": "exercice-signe-etouffement",
  "photo_2026-12-10_19-25-48.jpg": "claques-dorsales-desobstruction",
  "photo_2026-12-10_19-25-54.jpg": "seance-theorique-echanges",
  "photo_2026-12-10_19-25-57.jpg": "briefing-formation-salle",
  // photo_2026-12-10_19-25-36.jpg : doublon exact de 19-25-35, volontairement exclu.
};

/**
 * Visuels des formations : une planche de 4 vignettes (2×2) séparées par des filets blancs,
 * découpée en une image par formation (zones mesurées sur l'original de 1536×1024).
 */
const TRAINING_SHEET = "Formation aux gestes d’urgence PEKA.png";
const TRAINING_VISUALS = {
  "visuel-formation-bls": { left: 2, top: 2, width: 762, height: 504 },
  "visuel-formation-acls": { left: 772, top: 2, width: 762, height: 504 },
  "visuel-formation-phtls": { left: 2, top: 518, width: 762, height: 504 },
  "visuel-formation-premiers-secours": { left: 772, top: 518, width: 762, height: 504 },
};

/** Seconde planche (métiers) : on retient les deux vignettes du haut. */
const CAREER_SHEET = "aidesoignantetdelegue.jpeg";
const CAREER_VISUALS = {
  "visuel-formation-aide-soignant": { left: 0, top: 0, width: 670, height: 377 },
  "visuel-formation-delegue-medical": { left: 674, top: 0, width: 670, height: 377 },
};

async function optimizePhoto(source, name, region) {
  let input = sharp(path.join(SOURCE_DIR, source)).rotate();
  if (region) input = sharp(await input.extract(region).toBuffer());
  const { width } = await input.metadata();
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];

  for (const w of widths) {
    const resized = input.clone().resize({ width: w, withoutEnlargement: true });
    await resized.clone().avif({ quality: 55, effort: 6 }).toFile(`${PHOTO_OUT}/${name}-${w}.avif`);
    await resized.clone().webp({ quality: 78 }).toFile(`${PHOTO_OUT}/${name}-${w}.webp`);
  }
  await input
    .clone()
    .resize({ width: Math.min(800, width) })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`${PHOTO_OUT}/${name}.jpg`);
  return widths;
}

/** Découpe le logo en disque (fond transparent) pour qu'il s'intègre sur tous les fonds. */
async function buildLogo() {
  const source = path.join(SOURCE_DIR, "logo-peka.jpg");
  const { width, height } = await sharp(source).metadata();
  const size = Math.min(width, height);
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
  );
  const round = await sharp(source)
    .extract({ left: 0, top: 0, width: size, height: size })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  for (const s of [96, 192, 384]) {
    await sharp(round).resize(s, s).webp({ quality: 90 }).toFile(`${BRAND_OUT}/logo-peka-${s}.webp`);
  }
  await sharp(round).resize(512, 512).png().toFile(`${BRAND_OUT}/logo-peka-512.png`);

  // Favicon : pictogramme cœur + croix du haut du logo, lisible en petite taille.
  const emblem = await sharp(source)
    .extract({ left: 585, top: 70, width: 425, height: 425 })
    .extend({ top: 30, bottom: 30, left: 30, right: 30, background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .toBuffer();
  await sharp(emblem).resize(32, 32).png().toFile(`${PUBLIC_DIR}/favicon-32.png`);
  await sharp(emblem).resize(180, 180).png().toFile(`${PUBLIC_DIR}/apple-touch-icon.png`);
  await sharp(emblem).resize(192, 192).png().toFile(`${PUBLIC_DIR}/icon-192.png`);
  await sharp(emblem).resize(512, 512).png().toFile(`${PUBLIC_DIR}/icon-512.png`);
}

async function buildOpenGraphImage() {
  await sharp(path.join(SOURCE_DIR, "photo_2026-12-10_19-25-24.jpg"))
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${PUBLIC_DIR}/images/og-peka-training-center.jpg`);
}

await mkdir(PHOTO_OUT, { recursive: true });
await mkdir(BRAND_OUT, { recursive: true });

for (const [source, name] of Object.entries(PHOTOS)) {
  const widths = await optimizePhoto(source, name);
  console.log(`✓ ${name} [${widths.join(", ")}]`);
}
for (const [name, region] of Object.entries(TRAINING_VISUALS)) {
  const widths = await optimizePhoto(TRAINING_SHEET, name, region);
  console.log(`✓ ${name} [${widths.join(", ")}]`);
}
for (const [name, region] of Object.entries(CAREER_VISUALS)) {
  const widths = await optimizePhoto(CAREER_SHEET, name, region);
  console.log(`✓ ${name} [${widths.join(", ")}]`);
}
await buildLogo();
await buildOpenGraphImage();
console.log("✓ logo, favicons, image Open Graph");
