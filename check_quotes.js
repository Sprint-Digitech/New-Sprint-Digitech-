const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const searchWord = 'swiper';
let pos = 0;
while (true) {
  pos = content.indexOf(searchWord, pos);
  if (pos === -1) break;
  console.log(`Found "${searchWord}" at position ${pos}: "${content.substring(pos - 50, pos + 100)}"`);
  pos += searchWord.length;
}
