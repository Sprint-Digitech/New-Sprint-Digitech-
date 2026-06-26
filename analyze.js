const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'about_body.html'), 'utf8');
const $ = cheerio.load(html);
$('h1').each((i, el) => console.log('H1:', $(el).text().replace(/\s+/g, ' ')));
$('h2').each((i, el) => console.log('H2:', $(el).text().replace(/\s+/g, ' ')));
$('h3').each((i, el) => console.log('H3:', $(el).text().replace(/\s+/g, ' ')));
console.log('--- Images ---');
$('img').each((i, el) => console.log('IMG:', $(el).attr('src')));
console.log('--- Client Testimonials ---');
$('.elementor-testimonial-name').each((i, el) => console.log('Testimonial Name:', $(el).text()));
console.log('--- Team Members ---');
$('.expert-team-box img').each((i, el) => console.log('Team image:', $(el).attr('src')));
