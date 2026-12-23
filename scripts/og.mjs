// Renders public/og.png (1200x630) and public/favicon.ico from code and the desktop picture.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const W = 1200, H = 630;
const mask = Buffer.from('<svg width="1040" height="530"><rect width="1040" height="560" rx="22" fill="#fff"/></svg>');
const pic = await sharp('src/assets/desktop.png').resize(1040).extract({ left: 0, top: 0, width: 1040, height: 529 })
  .composite([{ input: await sharp(mask).resize(1040, 529, { fit: 'cover', position: 'top' }).png().toBuffer(), blend: 'dest-in' }]).png().toBuffer();
const text = Buffer.from(`<svg width="${W}" height="${H}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
  <text x="80" y="118" font-size="66" font-weight="700" fill="#17152b" letter-spacing="-2">PixelPerch</text>
  <text x="80" y="176" font-size="33" fill="#514f6b">A Dynamic Island and dock for Windows</text>
  <text x="1120" y="118" text-anchor="end" font-size="26" fill="#4534cf">pixelperch.org</text></svg>`);
await sharp({ create: { width: W, height: H, channels: 3, background: '#f1f0fd' } })
  .composite([{ input: await sharp(pic).extract({ left: 0, top: 0, width: 1040, height: 400 }).toBuffer(), left: 80, top: 230 }, { input: text, left: 0, top: 0 }])
  .png({ palette: true }).toFile('public/og.png');

const png = await sharp('public/favicon.svg', { density: 300 }).resize(32, 32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32;
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([head, png]));
