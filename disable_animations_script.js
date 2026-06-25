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
  const endTerm = 'why-choose-us'; // Approximate start of next section
  
  const startIdx = content.indexOf(startTerm);
  if (startIdx === -1) return;
  
  const endIdx = content.indexOf(endTerm, startIdx);
  if (endIdx === -1) return;
  
  // Extract the section
  // Let's expand a bit to make sure we get the whole section
  const sectionStartIdx = content.lastIndexOf('<section', startIdx);
  let sectionEndIdx = endIdx > -1 ? content.lastIndexOf('<section', endIdx) : -1;
  
  if (sectionStartIdx === -1 || sectionEndIdx === -1) {
      console.log("Could not find section bounds accurately for", filePath);
      return;
  }
  
  let section = content.substring(sectionStartIdx, sectionEndIdx);
  let modifiedSection = section;
  
  // Remove elementor-invisible class
  modifiedSection = modifiedSection.replace(/elementor-invisible\s*/g, '');
  
  // Remove animation attributes in data-settings
  modifiedSection = modifiedSection.replace(/"animation":"[^"]+"/g, '"animation":""');
  modifiedSection = modifiedSection.replace(/"_animation":"[^"]+"/g, '"_animation":""');
  
  // We can also remove "at-image-animation" if it's causing issues, but elementor-invisible is the main culprit.
  
  if (section !== modifiedSection) {
      content = content.substring(0, sectionStartIdx) + modifiedSection + content.substring(sectionEndIdx);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Modified animations in What We Do section of ${filePath}`);
  } else {
      console.log(`No changes needed in ${filePath}`);
  }
});
