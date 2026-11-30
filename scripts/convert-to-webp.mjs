import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

sharp.cache(false);

const PUBLIC_DIR = 'client/public';

function getFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getFiles(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

async function run() {
  console.log('=== Step 1: Converting JPG, JPEG, and PNG images to WebP ===');
  const allFiles = getFiles(PUBLIC_DIR);
  let convertedCount = 0;
  let convertedSavedBytes = 0;

  for (const file of allFiles) {
    const ext = path.extname(file).toLowerCase();
    if (['.jpg', '.jpeg', '.png'].includes(ext)) {
      const origSize = fs.statSync(file).size;
      const webpPath = file.slice(0, -ext.length) + '.webp';
      try {
        const inputBuffer = fs.readFileSync(file);
        const meta = await sharp(inputBuffer).metadata();
        let pipeline = sharp(inputBuffer);

        const isMobile = /mobile/i.test(file);
        if (isMobile && meta.width > 900) {
          pipeline = pipeline.resize({ width: 900, withoutEnlargement: true });
        } else if (!isMobile && meta.width > 1440) {
          pipeline = pipeline.resize({ width: 1440, withoutEnlargement: true });
        }

        const isLogo = /logo|rks|hrl/i.test(file);
        const quality = isLogo ? 82 : 75;

        const webpBuffer = await pipeline.webp({ quality, effort: 5 }).toBuffer();
        fs.writeFileSync(webpPath, webpBuffer);
        convertedCount++;
        const saved = origSize - webpBuffer.length;
        if (saved > 0) convertedSavedBytes += saved;
        console.log(`Converted: ${path.relative(PUBLIC_DIR, file)} (${(origSize/1024).toFixed(1)}KB) -> ${(webpBuffer.length/1024).toFixed(1)}KB WebP`);
      } catch (err) {
        console.error(`Error converting ${file}:`, err.message);
      }
    }
  }

  console.log('\n=== Step 2: Optimizing Map Assets ===');
  // Map_thecity.webp
  const mapGif = path.join(PUBLIC_DIR, 'Map_thecity.gif');
  const mapWebp = path.join(PUBLIC_DIR, 'Map_thecity.webp');
  if (fs.existsSync(mapGif)) {
    const origWebpSize = fs.existsSync(mapWebp) ? fs.statSync(mapWebp).size : 0;
    console.log('Re-encoding animated Map_thecity.webp (1280w, q65)...');
    const buf = await sharp(mapGif, { animated: true })
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 65, effort: 5 })
      .toBuffer();
    fs.writeFileSync(mapWebp, buf);
    console.log(`✓ Map_thecity.webp: ${(origWebpSize/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB`);
  }

  // Map_thecity-mobile.webp
  const mapMobileGif = path.join(PUBLIC_DIR, 'Map_thecity-mobile.gif');
  const mapMobileWebp = path.join(PUBLIC_DIR, 'Map_thecity-mobile.webp');
  if (fs.existsSync(mapMobileGif)) {
    console.log('Creating Map_thecity-mobile.webp (800w, q75)...');
    const buf = await sharp(mapMobileGif)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 75, effort: 6 })
      .toBuffer();
    fs.writeFileSync(mapMobileWebp, buf);
    console.log(`✓ Map_thecity-mobile.webp: ${(fs.statSync(mapMobileGif)/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB`);
  }

  console.log('\n=== Step 3: Deeper Compression & Resizing on Oversized WebP ===');
  const webpFiles = getFiles(PUBLIC_DIR).filter(f => f.endsWith('.webp') && !f.includes('Map_thecity.webp') && !f.includes('Map_thecity-mobile.webp'));
  let webpOptimized = 0;
  let webpSavedBytes = 0;

  for (const file of webpFiles) {
    try {
      const origSize = fs.statSync(file).size;
      const inputBuffer = fs.readFileSync(file);
      const meta = await sharp(inputBuffer).metadata();
      let pipeline = sharp(inputBuffer);

      const isMobile = /mobile/i.test(file);
      let needsResize = false;
      if (isMobile && meta.width > 900) {
        pipeline = pipeline.resize({ width: 900, withoutEnlargement: true });
        needsResize = true;
      } else if (!isMobile && meta.width > 1440) {
        pipeline = pipeline.resize({ width: 1440, withoutEnlargement: true });
        needsResize = true;
      }

      const quality = 75;
      const buf = await pipeline.webp({ quality, effort: 5 }).toBuffer();
      if (buf.length < origSize) {
        fs.writeFileSync(file, buf);
        const saved = origSize - buf.length;
        webpSavedBytes += saved;
        webpOptimized++;
        console.log(`✓ Rescaled/Compressed ${path.relative(PUBLIC_DIR, file)}: ${(origSize/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB (-${((saved/origSize)*100).toFixed(1)}%)`);
      }
    } catch (err) {
      // skip
    }
  }

  console.log('\n=======================================');
  console.log(`Images converted to WebP: ${convertedCount}`);
  console.log(`Existing WebP images further optimized: ${webpOptimized}`);
  console.log(`Direct savings from WebP resizing/compression: ${(webpSavedBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log('=======================================');
}

run();
