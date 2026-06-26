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

const readyToTalkH2 = $('h2').filter((i, el) => $(el).text().includes('Ready to talk?'));
console.log('Ready to talk sibling texts:', readyToTalkH2.parent().parent().text().replace(/\s+/g, ' ').substring(0, 500));

// Also let's check for the "Smart, scalable SEO solutions" text in footer
const smartText = $('p').filter((i, el) => $(el).text().includes('Smart, scalable SEO solutions'));
console.log('Smart text parent:', smartText.parent().html());
