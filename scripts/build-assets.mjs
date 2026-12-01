// Gera as imagens do site a partir de assets/source:
//   public/marcos.webp  retrato otimizado (720px de largura)
//   public/og.png       cartão de compartilhamento (1200x630) usado no LinkedIn, WhatsApp e redes
// Uso: npm run assets:build
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assets", "source", "marcos.webp");
const publicDir = path.join(root, "public");
await mkdir(publicDir, { recursive: true });

// 1. Retrato do site
const portrait = await sharp(source).resize({ width: 720 }).webp({ quality: 80 }).toBuffer();
await sharp(portrait).toFile(path.join(publicDir, "marcos.webp"));
const meta = await sharp(portrait).metadata();
console.log(`marcos.webp ${meta.width}x${meta.height} (${Math.round(portrait.length / 1024)} KB)`);

// 2. Cartão Open Graph
const W = 1200;
const H = 630;
const photoW = 380;
const photoH = 470;
const photoX = 740;
const photoY = 80;
const photo = await sharp(source)
  .resize({ width: photoW, height: photoH, fit: "cover", position: "top" })
  .png()
  .toBuffer();

const font = "Arial Black, Arial, Helvetica, sans-serif";
const mono = "Consolas, Courier New, monospace";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#101010"/>
  <rect x="60" y="60" width="26" height="26" fill="#C8FF00"/>
  <text x="104" y="82" fill="#FFFFFF" font-family="${mono}" font-size="22" letter-spacing="3">PORTFOLIO 2026</text>
  <text x="56" y="300" fill="#FFFFFF" font-family="${font}" font-size="128" font-weight="900" letter-spacing="-4">MARCOS</text>
  <text x="56" y="424" fill="#FFFFFF" font-family="${font}" font-size="128" font-weight="900" letter-spacing="-4">VINICIUS</text>
  <rect x="${56 + 640}" y="372" width="30" height="30" fill="#C8FF00"/>
  <line x1="60" y1="470" x2="690" y2="470" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>
  <text x="60" y="520" fill="#C8FF00" font-family="${mono}" font-size="30">Desenvolvedor full-stack</text>
  <text x="60" y="565" fill="#FFFFFF" fill-opacity="0.7" font-family="${mono}" font-size="24">NestJS · Next.js · PostgreSQL · BullMQ</text>
  <rect x="${photoX - 8}" y="${photoY - 8}" width="${photoW + 16}" height="${photoH + 16}" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="${photoX + photoW - 14}" y="${photoY - 22}" width="44" height="44" fill="#C8FF00"/>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: photo, left: photoX, top: photoY }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, "og.png"));
console.log("og.png 1200x630");
