const fs = require('fs');
const https = require('https');
const path = require('path');

const urls = require('C:/Users/sgsqa4/.gemini/antigravity/scratch/temp-matches.json');

const categories = [
  'automobile',
  'electric-motor',
  'gear-box',
  'engineering-component',
  'pump-component'
];

let selectedUrls = [];

categories.forEach(cat => {
  const catMatches = urls.filter(u => u.includes(cat));
  // Limit to 8 per category to get exactly 40 (5 x 8 = 40)
  selectedUrls = selectedUrls.concat(catMatches.slice(0, 8));
});

console.log(`Selected ${selectedUrls.length} images to download.`);

const outDir = path.join('C:/Users/sgsqa4/.gemini/antigravity/scratch/public/product-gallery');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

let downloaded = 0;

const downloadImage = (urlPath) => {
  return new Promise((resolve) => {
    const fullUrl = 'https://noventra-orcin.vercel.app' + urlPath;
    const fileName = path.basename(urlPath);
    const dest = path.join(outDir, fileName);
    
    https.get(fullUrl, (res) => {
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        downloaded++;
        console.log(`Downloaded ${downloaded}/${selectedUrls.length}: ${fileName}`);
        resolve();
      });
    }).on('error', (err) => {
      console.error('Error downloading:', fullUrl, err);
      resolve();
    });
  });
};

async function run() {
  for (const url of selectedUrls) {
    await downloadImage(url);
  }
  
  // Create a JSON file mapping category to images
  const galleryData = selectedUrls.map(url => {
    const fileName = path.basename(url);
    const cat = categories.find(c => url.includes(c));
    return {
      id: fileName,
      category: cat.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      image: `/product-gallery/${fileName}`,
      title: `${cat.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} Part`
    };
  });
  
  fs.writeFileSync('C:/Users/sgsqa4/.gemini/antigravity/scratch/gallery-data.json', JSON.stringify(galleryData, null, 2));
  console.log('All downloads finished.');
}

run();
