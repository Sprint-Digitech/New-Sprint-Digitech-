const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('<script type="text/plain" data-managed="true"');
const endIdx = content.lastIndexOf('<RunScripts />');

if (startIdx === -1 || endIdx === -1) {
  console.error("Bounds not found");
  process.exit(1);
}

const originalScriptsBlock = content.substring(startIdx, endIdx);

const scriptRegex = /<script\s+type="text\/plain"\s+data-managed="true"([\s\S]*?)\/>/g;
let count = 0;
let match;
while ((match = scriptRegex.exec(originalScriptsBlock)) !== null) {
  count++;
  console.log(`Match ${count}:`);
  const attrsStr = match[1];
  const srcMatch = attrsStr.match(/src="([^"]+)"/);
  const idMatch = attrsStr.match(/id="([^"]+)"/);
  console.log(`  id: ${idMatch ? idMatch[1] : 'none'}, src: ${srcMatch ? srcMatch[1] : 'none'}`);
}
console.log(`Total found: ${count}`);
