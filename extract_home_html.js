const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
if (startIndex !== -1) {
  const bodyContentStr = '{/* Body content */}';
  const bodyIndex = content.indexOf(bodyContentStr);
  if(bodyIndex !== -1) {
    startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
  } else {
    // If no body content marker, just take the last dangerouslySetInnerHTML which is usually the main body
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    if(matches.length > 0) {
      startIndex = matches[matches.length - 1].index + searchStr.length;
    }
  }
  
  let endIndex = content.indexOf('" }}', startIndex);
  let html = content.substring(startIndex, endIndex);
  html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
  
  fs.writeFileSync(path.join(__dirname, 'home_body.html'), html, 'utf8');
  console.log('Extracted home_body.html successfully.');
} else {
  console.log('Could not find dangerouslySetInnerHTML');
}
