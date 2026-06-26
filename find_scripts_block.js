const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find the index of the first script tag at the end of the file
const startIdx = content.indexOf('<script type="text/plain" data-managed="true"');
const endIdx = content.lastIndexOf('<RunScripts />');

if (startIdx !== -1 && endIdx !== -1) {
  console.log("Found scripts block:");
  console.log(`Start index: ${startIdx}, End index: ${endIdx}`);
  console.log(content.substring(startIdx, endIdx));
} else {
  console.log(`Could not find scripts block. startIdx: ${startIdx}, endIdx: ${endIdx}`);
}
