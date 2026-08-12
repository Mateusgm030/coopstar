import sharp from "sharp";
import { mkdir, readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const srcDir = join(root, "old", "banner");
const photosDir = join(root, "old", "imagens");
const outBanner = join(root, "public", "assets", "banner");
const outPhotos = join(root, "public", "assets", "fotos");

async function toWebp(file, outDir, width) {
  const outFile = join(outDir, file.replace(/\.(jpg|jpeg|png)$/i, ".webp"));
  await sharp(join(srcDir, file)).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(outFile);
  console.log(`  ${file} -> ${outFile.split(root)[1]} (${width}px)`);
}

async function toFotos(file, outDir) {
  const outFile = join(outDir, file.replace(/\.(jpg|jpeg|png)$/i, ".webp"));
  await sharp(join(photosDir, file)).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 80 }).toFile(outFile);
  console.log(`  ${file} -> ${outFile.split(root)[1]}`);
}

await mkdir(outBanner, { recursive: true });
await mkdir(outPhotos, { recursive: true });

const banners = (await readdir(srcDir)).filter((f) => /\.(jpg|jpeg)$/i.test(f));
console.log("Banners (hero):");
for (const b of banners) {
  await toWebp(b, outBanner, 1600);
}

const fotos = (await readdir(photosDir)).filter((f) => /^img[123]\.jpg$/i.test(f));
console.log("Fotos serviços:");
for (const f of fotos) {
  await toFotos(f, outPhotos);
}

const logo = await readFile(join(root, "old", "imagens", "logotipo.png"));
await sharp(logo).resize({ height: 64 }).webp({ quality: 90 }).toFile(join(outPhotos, "logotipo.webp"));
console.log("logotipo -> public/assets/fotos/logotipo.webp");

const favicon = await sharp(logo)
  .resize({ width: 64, height: 64, fit: "contain", background: "#FFFFFF" })
  .png()
  .toFile(join(root, "public", "favicon.png"));
console.log("favicon -> public/favicon.png");
