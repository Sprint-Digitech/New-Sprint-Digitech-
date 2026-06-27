const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/services/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
// Find all top-level e-con sections to see the structure
const topLevel = $('.e-con.e-con-full');
console.log(`Found ${topLevel.length} top-level e-con-full sections.`);
topLevel.each((i, el) => {
    console.log(`Section ${i}: ${$(el).text().substring(0, 100).replace(/\s+/g, ' ')}`);
});
