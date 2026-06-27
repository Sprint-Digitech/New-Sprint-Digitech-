const fs = require('fs');
const cheerio = require('cheerio');
const html = fs.readFileSync('features_full.html', 'utf8');
const $ = cheerio.load(html, null, false);

console.log('H2s:', $('h2').map((i, el) => $(el).text().trim()).get());
console.log('Paragraphs:', $('p').map((i, el) => $(el).text().trim()).get());
