import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// Disable Sharp file cache to prevent Windows file locking
sharp.cache(false);

const PUBLIC_DIR = 'client/public';

function getFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getFiles(full, files);
    } else if (/\.(jpe?g|png|webp|gif)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function processSpecialAssets() {
  console.log('--- Processing Special Heavy Assets ---');
  let totalSaved = 0;

  // 1. rks logo.png (huge uncompressed PNG)
  const rksPath = path.join(PUBLIC_DIR, 'rks logo.png');
  if (fs.existsSync(rksPath)) {
    const orig = fs.statSync(rksPath).size;
    const buf = await sharp(rksPath)
      .resize({ width: 600, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true, quality: 85 })
      .toBuffer();
    if (buf.length < orig) {
      fs.writeFileSync(rksPath, buf);
      const saved = orig - buf.length;
      totalSaved += saved;
      console.log(`✓ rks logo.png: ${(orig/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB (-${((saved/orig)*100).toFixed(1)}%)`);
    }
  }

  // 2. HRL LOGO.jpeg
  const hrlPath = path.join(PUBLIC_DIR, 'HRL LOGO.jpeg');
  if (fs.existsSync(hrlPath)) {
    const orig = fs.statSync(hrlPath).size;
    const buf = await sharp(hrlPath)
      .resize({ width: 600, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toBuffer();
    if (buf.length < orig) {
      fs.writeFileSync(hrlPath, buf);
      const saved = orig - buf.length;
      totalSaved += saved;
      console.log(`✓ HRL LOGO.jpeg: ${(orig/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB (-${((saved/orig)*100).toFixed(1)}%)`);
    }
  }

  // 3. Map_thecity-mobile.gif (is actually a 3MB JPEG named .gif!)
  const mapMobilePath = path.join(PUBLIC_DIR, 'Map_thecity-mobile.gif');
  if (fs.existsSync(mapMobilePath)) {
    const orig = fs.statSync(mapMobilePath).size;
    const buf = await sharp(mapMobilePath)
      .resize({ width: 1080, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true, progressive: true })
      .toBuffer();
    if (buf.length < orig) {
      fs.writeFileSync(mapMobilePath, buf);
      const saved = orig - buf.length;
      totalSaved += saved;
      console.log(`✓ Map_thecity-mobile.gif: ${(orig/1024).toFixed(1)}KB -> ${(buf.length/1024).toFixed(1)}KB (-${((saved/orig)*100).toFixed(1)}%)`);
    }
  }

  // 4. Map_thecity.gif -> Map_thecity.webp (1440w animated WebP)
  const mapGifPath = path.join(PUBLIC_DIR, 'Map_thecity.gif');
  const mapWebpPath = path.join(PUBLIC_DIR, 'Map_thecity.webp');
  if (fs.existsSync(mapGifPath)) {
    console.log('Generating Map_thecity.webp (1440w animated webp)...');
    const orig = fs.statSync(mapGifPath).size;
    const buf = await sharp(mapGifPath, { animated: true })
      .resize({ width: 1440, withoutEnlargement: true })
      .webp({ quality: 75, effort: 4 })
      .toBuffer();
    fs.writeFileSync(mapWebpPath, buf);
    const saved = orig - buf.length;
    console.log(`✓ Map_thecity.webp created: ${(orig/1024).toFixed(1)}KB (GIF) -> ${(buf.length/1024).toFixed(1)}KB (WebP) (-${((saved/orig)*100).toFixed(1)}%)`);
  }

  // 5. where-opportunity-bg-clear.png -> where-opportunity-bg-clear.webp
  const bgClearPath = path.join(PUBLIC_DIR, 'where-opportunity-bg-clear.png');
  const bgClearWebpPath = path.join(PUBLIC_DIR, 'where-opportunity-bg-clear.webp');
  if (fs.existsSync(bgClearPath)) {
    const orig = fs.statSync(bgClearPath).size;
    const buf = await sharp(bgClearPath)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toBuffer();
    fs.writeFileSync(bgClearWebpPath, buf);
    const saved = orig - buf.length;
    console.log(`✓ where-opportunity-bg-clear.webp created: ${(orig/1024).toFixed(1)}KB (PNG) -> ${(buf.length/1024).toFixed(1)}KB (WebP) (-${((saved/orig)*100).toFixed(1)}%)`);
  }

  return totalSaved;
}

async function compressImage(filePath) {
  // Skip files handled specifically or animated gif directly
  const basename = path.basename(filePath);
  if (['rks logo.png', 'HRL LOGO.jpeg', 'Map_thecity-mobile.gif', 'Map_thecity.gif', 'Map_thecity.webp'].includes(basename)) {
    return { originalSize: 0, newSize: 0, saved: 0, skipped: true };
  }

  const originalSize = fs.statSync(filePath).size;
  const ext = path.extname(filePath).toLowerCase();

  try {
    const inputBuffer = fs.readFileSync(filePath);
    const meta = await sharp(inputBuffer).metadata();
    let pipeline = sharp(inputBuffer);

    const isMobileImage = /mobile/i.test(filePath);
    if (isMobileImage && meta.width > 1080) {
      pipeline = pipeline.resize({ width: 1080, withoutEnlargement: true });
    } else if (!isMobileImage && meta.width > 1920) {
      pipeline = pipeline.resize({ width: 1920, withoutEnlargement: true });
    }

    let buffer;
    if (ext === '.webp') {
      buffer = await pipeline
        .webp({ quality: 78, effort: 5 })
        .toBuffer();
    } else if (ext === '.png') {
      buffer = await pipeline
        .png({ quality: 80, compressionLevel: 9, palette: true })
        .toBuffer();
    } else if (ext === '.jpg' || ext === '.jpeg') {
      buffer = await pipeline
        .jpeg({ quality: 80, progressive: true, mozjpeg: true })
        .toBuffer();
    }

    if (buffer && buffer.length < originalSize) {
      fs.writeFileSync(filePath, buffer);
      const saved = originalSize - buffer.length;
      const pct = ((saved / originalSize) * 100).toFixed(1);
      console.log(`✓ ${path.relative(PUBLIC_DIR, filePath)}: ${(originalSize/1024).toFixed(1)}KB -> ${(buffer.length/1024).toFixed(1)}KB (-${pct}%)`);
      return { originalSize, newSize: buffer.length, saved, skipped: false };
    } else {
      return { originalSize, newSize: originalSize, saved: 0, skipped: false };
    }
  } catch (err) {
    return { originalSize, newSize: originalSize, saved: 0, skipped: false };
  }
}

async function run() {
  console.log('Starting comprehensive image compression suite...');
  const specialSaved = await processSpecialAssets();

  console.log('\n--- Batch Scanning All Remaining Images ---');
  const files = getFiles(PUBLIC_DIR);
  let batchOriginal = 0;
  let batchNew = 0;
  let optimizedCount = 0;

  for (const file of files) {
    const res = await compressImage(file);
    if (!res.skipped) {
      batchOriginal += res.originalSize;
      batchNew += res.newSize;
      if (res.saved > 0) optimizedCount++;
    }
  }

  const batchSaved = batchOriginal - batchNew;
  const grandTotalSaved = specialSaved + batchSaved;

  console.log('\n=======================================');
  console.log(`Images further optimized in batch: ${optimizedCount}`);
  console.log(`Batch savings: ${(batchSaved / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Special assets direct savings: ${(specialSaved / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Grand Total Saved: ${(grandTotalSaved / (1024 * 1024)).toFixed(2)} MB`);
  console.log('=======================================');
}

run();
