const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/blog/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
console.log('post-item-content length:', $('.post-item-content').length);
console.log('Parent of post-item-content:', $('.post-item-content').first().parent().attr('class'));
console.log('Grandparent:', $('.post-item-content').first().parent().parent().attr('class'));
console.log('HTML of one blog item:', $('.post-item-content').first().parent().parent().parent().html().substring(0, 500));
