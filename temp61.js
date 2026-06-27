const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const cheerio = require('cheerio');
const $ = cheerio.load(html, null, false);

const heading = $('*:contains("Meet Our Founders")').last();
let parent = heading;

// Traverse up to the main section (let's say 4 levels up)
for (let i = 0; i < 6; i++) {
    if (parent.parent().length && parent.parent()[0].tagName !== 'body') {
        parent = parent.parent();
    }
}

fs.writeFileSync('temp_html_dump.html', $.html(parent));
console.log("Dumped HTML.");
