const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/services/content-marketing/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
console.log('Matches count:', matches.length);

let startIndex = matches[matches.length - 1].index + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);

const readyToTalkH2 = $('h2').filter((i, el) => $(el).text().includes('Ready to talk?'));
console.log('Ready to talk h2 count:', readyToTalkH2.length);

const smartText = $('p').filter((i, el) => $(el).text().includes('Smart, scalable SEO solutions'));
console.log('Smart text count:', smartText.length);
