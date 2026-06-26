const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/services/website-design/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
const bodyContentStr = '{/* Body content */}';
let bodyIndex = content.indexOf(bodyContentStr);
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);

console.log("H2 Headers:");
$('h2').each((i, el) => console.log($(el).text().trim()));
console.log("\nH3 Headers:");
$('h3').each((i, el) => console.log($(el).text().trim()));

console.log("\nProcess cards / Offerings titles:");
$('.elementskit-info-box-title').each((i, el) => console.log($(el).text().trim()));

console.log("\nFAQs:");
$('.ekit-accordion-title').each((i, el) => console.log($(el).text().trim()));
