import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'showcase-build-'));
const jobs = [
  ['01-ecommerce.html', '01-lumen-ecommerce.pdf', '01-lumen-ecommerce.jpg'],
  ['02-investment.html', '02-northstar-investment.pdf', '02-northstar-investment.jpg'],
  ['03-clothing.html', '03-atelier-noir-clothing.pdf', '03-atelier-noir-clothing.jpg'],
  ['04-delivery.html', '04-porter-delivery.pdf', '04-porter-delivery.jpg'],
  ['05-hotels-luxury.html', '05-maison-azure-hotels-luxury.pdf', '05-maison-azure-hotels-luxury.jpg'],
];
const only = process.argv[2];

const ps = `
param([string]$In,[string]$Out)
Add-Type -AssemblyName System.Drawing
$img=[System.Drawing.Image]::FromFile($In)
$bmp=New-Object System.Drawing.Bitmap 1280,800
$g=[System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode=[System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode=[System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode=[System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.DrawImage($img,0,0,1280,800)
$codec=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object {$_.MimeType -eq 'image/jpeg'}
$params=New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]90)
$bmp.Save($Out,$codec,$params)
$g.Dispose(); $bmp.Dispose(); $img.Dispose()
`;
const psPath = path.join(profile, 'to-jpg.ps1');
fs.writeFileSync(psPath, ps);

for (const [src, pdfName, jpgName] of jobs) {
  if (only && !src.startsWith(only)) continue;
  const srcUrl = pathToFileURL(path.join(root, 'source', src)).href;
  const pdfPath = path.join(root, 'pdfs', pdfName);
  const pngPath = path.join(root, 'previews', pdfName.replace(/\.pdf$/, '.png'));
  const jpgPath = path.join(root, 'previews', jpgName);

  let r = spawnSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`,
    '--no-pdf-header-footer', '--print-to-pdf-no-header',
    '--run-all-compositor-stages-before-draw', '--virtual-time-budget=4000',
    `--print-to-pdf=${pdfPath}`, srcUrl,
  ], { encoding: 'utf8', timeout: 60000 });
  if (r.status !== 0 || !fs.existsSync(pdfPath)) throw new Error(`PDF failed for ${src}: ${r.stderr}`);

  r = spawnSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`,
    '--window-size=1600,1000', '--force-device-scale-factor=0.8',
    `--screenshot=${pngPath}`, srcUrl,
  ], { encoding: 'utf8', timeout: 60000 });
  if (r.status !== 0 || !fs.existsSync(pngPath)) throw new Error(`Screenshot failed for ${src}: ${r.stderr}`);

  r = spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psPath, '-In', pngPath, '-Out', jpgPath], { encoding: 'utf8', timeout: 60000 });
  if (r.status !== 0 || !fs.existsSync(jpgPath)) throw new Error(`JPG failed for ${src}: ${r.stderr}`);

  const raw = fs.readFileSync(pdfPath).toString('latin1');
  const pages = (raw.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const box = raw.match(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/);
  console.log(`${pdfName}: ${pages} page(s), MediaBox [${box ? box.slice(1).join(' ') : '?'}], ${(fs.statSync(pdfPath).size / 1024).toFixed(0)} KB; preview ${(fs.statSync(jpgPath).size / 1024).toFixed(0)} KB`);
  fs.rmSync(pngPath, { force: true });
}
fs.rmSync(profile, { recursive: true, force: true });
