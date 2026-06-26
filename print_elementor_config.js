const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const targetStr = 'elementorFrontendConfig';
const pos = content.indexOf(targetStr);

if (pos !== -1) {
  console.log("Found elementorFrontendConfig in page.tsx:");
  console.log(content.substring(pos - 100, pos + 800));
} else {
  console.log("Could not find elementorFrontendConfig");
}
