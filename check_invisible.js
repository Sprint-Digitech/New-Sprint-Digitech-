const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Count how many times elementor-invisible appears
  const count = (content.match(/elementor-invisible/g) || []).length;
  console.log(`${filePath}: elementor-invisible appears ${count} times`);
  
  // Find lines around these occurrences to see what they are
  let index = 0;
  while ((index = content.indexOf('elementor-invisible', index)) !== -1) {
    const start = Math.max(0, index - 50);
    const end = Math.min(content.length, index + 150);
    console.log(`- Match at ${index}: "${content.substring(start, end).replace(/\n/g, ' ')}"`);
    index += 'elementor-invisible'.length;
  }
});
