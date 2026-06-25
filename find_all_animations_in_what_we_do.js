const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const term = 'Our proven SEO approach';
const idx = content.indexOf(term);
if (idx !== -1) {
  const section = content.substring(idx - 2000, idx + 23000);
  
  // Find tags that match animation or invisible
  const tagRegex = /<[^>]+(animation|invisible)[^>]*>/gi;
  let match;
  console.log("Animation/Invisible tags in What We Do section:");
  while ((match = tagRegex.exec(section)) !== null) {
    console.log("------------------------");
    console.log(match[0].substring(0, 300));
  }
} else {
  console.log("Section not found");
}
