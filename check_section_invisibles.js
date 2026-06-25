const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const term = 'Our proven SEO approach';
const idx = content.indexOf(term);
if (idx !== -1) {
  // Let's get the entire What We Do section (say 25000 characters)
  const section = content.substring(idx - 2000, idx + 23000);
  
  // Find all elements with class containing elementor-invisible
  // e.g. <div class="... elementor-invisible ..."
  const classRegex = /<[^>]+class=\\"[^"]*elementor-invisible[^"]*\\"[^>]*>/gi;
  let match;
  console.log("Elements with elementor-invisible in What We Do section:");
  while ((match = classRegex.exec(section)) !== null) {
    console.log("------------------------");
    console.log(match[0]);
  }
} else {
  console.log("Section not found");
}
