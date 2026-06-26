const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('src/app/about-us/page.tsx', 'utf8'));

console.log("Why Choose Us text:", $('h3:contains("Why Choose Us")').closest('.e-con').find('.elementor-widget-text-editor').text().trim());
console.log("FAQ First Title:", $('.elementskit-card-header .elementskit-accordion-title').first().text().trim());
