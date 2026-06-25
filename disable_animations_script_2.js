const fs = require('fs');

const filePaths = [
  'src/app/page.tsx',
  'src/app/home-video/page.tsx',
  'src/app/home-image/page.tsx'
];

filePaths.forEach(filePath => {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  
  const startTerm = 'Our proven SEO approach';
  
  const startIdx = content.indexOf(startTerm);
  if (startIdx === -1) return;
  
  // Let's just do a blanket replacement in the ~30000 characters after the start of "What We Do"
  // Actually, let's find the section that starts with "what-we-do" or similar.
  // The What We Do section is huge, about 23000 characters as I found earlier.
  
  const searchStart = Math.max(0, startIdx - 5000);
  const searchEnd = Math.min(content.length, startIdx + 25000);
  
  let section = content.substring(searchStart, searchEnd);
  let modifiedSection = section;
  
  // Remove elementor-invisible class
  modifiedSection = modifiedSection.replace(/elementor-invisible\s*/g, '');
  
  // Remove animation attributes in data-settings
  modifiedSection = modifiedSection.replace(/"animation":"[^"]+"/g, '"animation":""');
  modifiedSection = modifiedSection.replace(/"_animation":"[^"]+"/g, '"_animation":""');
  
  if (section !== modifiedSection) {
      content = content.substring(0, searchStart) + modifiedSection + content.substring(searchEnd);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Modified animations around What We Do section of ${filePath}`);
  } else {
      console.log(`No changes needed in ${filePath}`);
  }
});
