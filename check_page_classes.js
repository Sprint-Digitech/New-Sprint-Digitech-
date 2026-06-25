const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`=== ${filePath} ===`);
  ['elementor-7309', 'elementor-7308', 'elementor-1621', 'elementor-14'].forEach(cls => {
    console.log(`Contains "${cls}":`, content.includes(cls));
  });
});
