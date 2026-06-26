const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const hasImport = content.includes('RunScripts');
console.log(`Does page.tsx import/use RunScripts? ${hasImport}`);
if (hasImport) {
  // Find where it's used
  let pos = 0;
  while (true) {
    pos = content.indexOf('RunScripts', pos);
    if (pos === -1) break;
    console.log(`Found RunScripts at ${pos}:`);
    console.log(content.substring(pos - 100, pos + 100));
    pos += 10;
  }
}
