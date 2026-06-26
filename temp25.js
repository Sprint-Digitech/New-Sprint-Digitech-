const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/contact-us/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const emailBox = $('h2, h3').filter((i, el) => $(el).text().includes('Email')).parent();
console.log('Email Box HTML:', emailBox.html());

const addressBox = $('h2, h3').filter((i, el) => $(el).text().includes('Location') || $(el).text().includes('Office')).parent();
console.log('Address Box HTML:', addressBox.html());
