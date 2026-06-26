const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const startWord = 'ekit-main-swiper swiper';
const endWord = 'swiper-pagination';

const startIdx = content.indexOf(startWord);
const endIdx = content.indexOf(endWord, startIdx);

if (startIdx !== -1 && endIdx !== -1) {
  console.log("BLOCK CONTENT:");
  console.log(content.substring(startIdx - 100, endIdx + 200));
} else {
  console.log(`Could not find block. startIdx: ${startIdx}, endIdx: ${endIdx}`);
}
