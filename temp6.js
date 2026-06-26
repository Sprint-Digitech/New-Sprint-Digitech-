const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/about-us/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
const bodyContentStr = '{/* Body content */}';
const bodyIndex = content.indexOf(bodyContentStr);
startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);
html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html);
const faqSectionParent = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-parent');
const cards = faqSectionParent.find('.elementskit-card');
console.log('FAQ HTML:', cards.first().html());
console.log('Why Choose Us HTML:', $('h3:contains("Why Choose Us")').closest('.e-con').html().substring(0, 500));
