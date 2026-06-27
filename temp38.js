const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const styleTags = $('style');
console.log(`Found ${styleTags.length} style tags.`);
styleTags.each((i, el) => {
    const css = $(el).html();
    // look for padding > 80px or min-height > 600px
    const matches = css.match(/(padding(-top|-bottom)?\s*:\s*\d{3,}px|min-height\s*:\s*\d{3,}px)/g);
    if (matches && matches.length > 0) {
        console.log(`Style ${i} has large values:`, [...new Set(matches)].slice(0, 5));
    }
});
