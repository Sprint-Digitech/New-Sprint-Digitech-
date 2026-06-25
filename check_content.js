const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) {
    console.log(`${filePath} does not exist`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`--- ${filePath} ---`);
  
  // Search for different possible strings
  const terms = [
    'Our proven SEO approach',
    'what-we-do-image',
    'what-we-do',
    'uploads/2025/08',
    'fadeInUp'
  ];
  
  terms.forEach(term => {
    const idx = content.indexOf(term);
    console.log(`Term "${term}" found at index: ${idx}`);
  });
});
