const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

const targetIds = ['6ce1a7b', '500c6b1', 'fddd4fa', '975911f', 'd0811e4', '51b7f2b'];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`\n=== VERIFYING ${filePath} ===`);
  
  targetIds.forEach(id => {
    const index = content.indexOf(id);
    if (index !== -1) {
      const start = Math.max(0, index - 50);
      const end = Math.min(content.length, index + 300);
      console.log(`ID ${id}: "${content.substring(start, end).replace(/\n/g, ' ')}"`);
    } else {
      console.log(`ID ${id} not found`);
    }
  });
});
