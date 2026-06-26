const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// The footer should have an address. Let's find it.
const cheerio = require('cheerio');
const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
const bodyContentStr = '{/* Body content */}';
let bodyIndex = content.indexOf(bodyContentStr);
if (bodyIndex !== -1) {
    startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
} else {
    // try last dangerouslySetInnerHTML
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    if(matches.length > 0) {
      startIndex = matches[matches.length - 1].index + searchStr.length;
    }
}
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);
const footer = $('.ekit-template-content-footer');
console.log('Footer text snippet from home page:', footer.text().substring(0, 500).replace(/\s+/g, ' '));

// Also let's extract the phone number or specific address text to replace
const pTags = footer.find('p');
pTags.each((i, el) => console.log('Footer P:', $(el).text()));
