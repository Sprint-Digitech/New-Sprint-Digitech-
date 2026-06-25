const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`=== CSS links in ${filePath} ===`);
  
  const regex = /href="([^"]+\.css(?:\?[^"]*)?)"/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const link = match[1];
    const cleanLink = 'public/' + link.split('?')[0].replace(/^\//, '');
    const exists = fs.existsSync(cleanLink);
    console.log(`Link: ${link} | Local path: ${cleanLink} | Exists: ${exists}`);
  }
});
