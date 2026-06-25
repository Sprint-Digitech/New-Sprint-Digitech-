const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const term = 'Our proven SEO approach';
const idx = content.indexOf(term);
if (idx !== -1) {
  // Let's get the entire What We Do section (say 20000 characters after the heading)
  const section = content.substring(idx - 1000, idx + 25000);
  
  // Find all img tags in this section
  const imgRegex = /<img[^>]*>/gi;
  let match;
  console.log("Images found in What We Do section:");
  while ((match = imgRegex.exec(section)) !== null) {
    console.log("------------------------");
    console.log(match[0]);
    
    // Also find parent container classes for each img
    const imgIndex = match.index;
    // Look backward up to 800 characters to find the parent div
    const prevText = section.substring(Math.max(0, imgIndex - 800), imgIndex);
    const lastDivIndex = prevText.lastIndexOf('<div');
    if (lastDivIndex !== -1) {
      console.log("Parent DIV snippet:", prevText.substring(lastDivIndex));
    }
  }
} else {
  console.log("Section not found");
}
