const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('d:/Downloads/3DDigitech123 (2)/3DDigitech123/about_body.html', 'utf8'));

const faqSectionParent = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-parent');
const accordionItems = faqSectionParent.find('.elementskit-card');
console.log('FAQ 1 HTML:', accordionItems.first().html());
