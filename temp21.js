const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const section = $('h2').filter((i, el) => $(el).text().includes('Insights & strategies')).closest('.e-con-full');
console.log('Number of articles:', section.find('article').length);
console.log('Classes of articles:', section.find('article').first().attr('class'));
console.log('Article links:', section.find('article').first().find('a').length);
