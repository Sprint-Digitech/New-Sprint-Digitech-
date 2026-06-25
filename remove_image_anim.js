const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  
  let modifiedContent = content.replace(/at-image-animation/g, '');
  modifiedContent = modifiedContent.replace(/at-animation-image-none/g, '');
  
  if (content !== modifiedContent) {
      fs.writeFileSync(filePath, modifiedContent, 'utf8');
      console.log(`Removed at-image-animation classes from ${filePath}`);
  } else {
      console.log(`No changes needed in ${filePath}`);
  }
});
