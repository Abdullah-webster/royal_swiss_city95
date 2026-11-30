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
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function compressImage(filePath) {
  const originalSize = fs.statSync(filePath).size;
  const ext = path.extname(filePath).toLowerCase();

  try {
    // Read entirely into memory to avoid holding file descriptors open on Windows
    const inputBuffer = fs.readFileSync(filePath);
    const meta = await sharp(inputBuffer).metadata();

    let pipeline = sharp(inputBuffer);

    // If dimensions are unnecessarily huge (> 2560px for desktop, > 1200px for mobile):
    const isMobileImage = /mobile/i.test(filePath);
    if (isMobileImage && meta.width > 1200) {
      pipeline = pipeline.resize({ width: 1200, withoutEnlargement: true });
    } else if (!isMobileImage && meta.width > 2560) {
      pipeline = pipeline.resize({ width: 2560, withoutEnlargement: true });
    }

    let buffer;
    if (ext === '.webp') {
      buffer = await pipeline
        .webp({ quality: 80, effort: 6 })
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
      return { originalSize, newSize: buffer.length, saved };
    } else {
      console.log(`= ${path.relative(PUBLIC_DIR, filePath)}: already optimal (${(originalSize/1024).toFixed(1)}KB)`);
      return { originalSize, newSize: originalSize, saved: 0 };
    }
  } catch (err) {
    console.error(`✗ Error compressing ${filePath}:`, err.message);
    return { originalSize, newSize: originalSize, saved: 0 };
  }
}

async function run() {
  console.log('Starting image compression scan...');
  const files = getFiles(PUBLIC_DIR);
  console.log(`Found ${files.length} images in ${PUBLIC_DIR}`);

  let totalOriginal = 0;
  let totalNew = 0;

  for (const file of files) {
    const res = await compressImage(file);
    totalOriginal += res.originalSize;
    totalNew += res.newSize;
  }

  const totalSaved = totalOriginal - totalNew;
  const totalSavedMB = (totalSaved / (1024 * 1024)).toFixed(2);
  const totalOriginalMB = (totalOriginal / (1024 * 1024)).toFixed(2);
  const totalNewMB = (totalNew / (1024 * 1024)).toFixed(2);
  const overallPct = ((totalSaved / totalOriginal) * 100).toFixed(1);

  console.log('\n=======================================');
  console.log(`Initial total: ${totalOriginalMB} MB`);
  console.log(`Compressed total: ${totalNewMB} MB`);
  console.log(`Total saved: ${totalSavedMB} MB (-${overallPct}%)`);
  console.log('=======================================');
}

run();
