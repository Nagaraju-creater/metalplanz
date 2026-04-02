const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\sgsqa4\\.gemini\\antigravity\\brain\\611cc63d-2e78-4b64-8177-091d2ca6b404';
const publicDir = 'C:\\Users\\sgsqa4\\.gemini\\antigravity\\scratch\\public';

function findPngs(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            results = results.concat(findPngs(fullPath));
        } else if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
            results.push({ path: fullPath, createTime: stat.mtimeMs });
        }
    });
    return results;
}

const allImages = findPngs(brainDir);
allImages.sort((a, b) => b.createTime - a.createTime);

if (allImages.length > 0) {
    const latestImage = allImages[0].path;
    console.log('Latest uploaded image:', latestImage);
    const destPath = path.join(publicDir, 'logo.png');
    // Overwrite existing logo.png
    fs.copyFileSync(latestImage, destPath);
    console.log('Successfully copied to:', destPath);
} else {
    console.log('No uploaded images found.');
}
