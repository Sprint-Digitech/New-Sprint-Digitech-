const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'about-us', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Find the start of the __html string
const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
if (startIndex !== -1) {
  startIndex += searchStr.length;
  // Find the end of the string. It's closed by " }}
  // But wait, there are multiple dangerouslySetInnerHTML in the file (for CSS styles etc).
  // We want the one after {/* Body content */}
  const bodyContentStr = '{/* Body content */}';
  const bodyIndex = content.indexOf(bodyContentStr);
  startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
  
  let endIndex = content.indexOf('" }}', startIndex);
  // Unescape the string
  let html = content.substring(startIndex, endIndex);
  html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
  
  fs.writeFileSync(path.join(__dirname, 'about_body.html'), html, 'utf8');
  console.log('Extracted about_body.html successfully.');
} else {
  console.log('Could not find dangerouslySetInnerHTML');
}
