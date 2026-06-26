const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('d:/Downloads/3DDigitech123 (2)/3DDigitech123/about_body.html', 'utf8'));

// Find "Why Choose Us" text
const whyChooseUs = $('h3').filter((i, el) => $(el).text().includes('Why Choose Us')).parent().parent().parent();
console.log('Why Choose Us section text:', whyChooseUs.text().replace(/\s+/g, ' ').substring(0, 500));

// Let's also check if there is an H2 near it
console.log('Why Choose Us H2:', $('h2').filter((i, el) => $(el).text().includes('Why Choose Us')).text());
