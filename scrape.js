const fs = require('fs');
const https = require('https');

const url = 'https://noventra-orcin.vercel.app/assets/index-D1g6FVUZ.js';
const jsPath = 'C:/Users/sgsqa4/.gemini/antigravity/scratch/temp-bundle.js';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync(jsPath, data);
    
    // Extract strings that look like image paths
    const regex = /\"([A-Za-z0-9_\-\.\/]*?\.(png|jpg|jpeg|webp))\"/g;
    const matches = [...data.matchAll(regex)].map(m => m[1]);
    
    const uniqueMatches = [...new Set(matches)].filter(m => m.includes('/'));
    console.log("Found matches length: ", uniqueMatches.length);
    console.log("First 5 matches: ", uniqueMatches.slice(0, 5));
    fs.writeFileSync('C:/Users/sgsqa4/.gemini/antigravity/scratch/temp-matches.json', JSON.stringify(uniqueMatches, null, 2));
  });
});
