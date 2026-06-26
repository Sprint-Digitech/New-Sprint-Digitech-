const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/contact-us/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
// Find text resembling contact info
$('p, h3, a, span').each((i, el) => {
    const text = $(el).text().trim();
    if (text.includes('@') || text.includes('123') || text.toLowerCase().includes('noida') || text.toLowerCase().includes('street')) {
        console.log(`Element ${el.tagName}:`, text);
    }
});
