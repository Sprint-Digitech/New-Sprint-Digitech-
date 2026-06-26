const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/about-us/page.tsx', 'utf8');
const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
const bodyContentStr = '{/* Body content */}';
const bodyIndex = content.indexOf(bodyContentStr);
startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const footer = $('.ekit-template-content-footer');
console.log('Footer text:', footer.text().replace(/\s+/g, ' '));
