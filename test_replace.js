const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// The file contains literal \ and " characters because it's source code for a JS string.
// We can just match the literal `Home – Main` and work backwards to `<li` and forwards to `</li>`.
const regexMain = /<li[^>]*?Home – Main<\/a>.*?<\/li>/g;
const regexImage = /<li[^>]*?Home – Image<\/a>.*?<\/li>/g;

const matchMain = content.match(regexMain);
const matchImage = content.match(regexImage);

console.log("Match Main:", matchMain);
console.log("Match Image:", matchImage);

let newContent = content.replace(regexMain, '');
newContent = newContent.replace(regexImage, '');

fs.writeFileSync('test_output.txt', newContent);
console.log("Done.");
