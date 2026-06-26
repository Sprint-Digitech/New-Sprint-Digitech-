const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

let pos = 0;
let count = 0;
while (true) {
  pos = content.indexOf('<script', pos);
  if (pos === -1) break;
  count++;
  console.log(`Script ${count} at ${pos}:`);
  console.log(content.substring(pos, content.indexOf('>', pos) + 1));
  pos += 7;
}
