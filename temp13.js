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

const cards = $('.elementskit-info-box-title');
cards.each((i, el) => {
    console.log(`Card ${i+1} title: ${$(el).text().trim()}`);
    console.log(`Card ${i+1} desc: ${$(el).closest('.elementskit-infobox').find('p').text().trim()}`);
});
