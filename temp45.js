const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const ul = $('.ekit_social_media');
if (ul.length > 0) {
    fs.writeFileSync('social_icons.html', ul.first().html());
    console.log('Saved to social_icons.html');
} else {
    console.log('Could not find ekit_social_media');
}
