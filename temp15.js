const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/blog/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
const bodyContentStr = '{/* Body content */}';
let bodyIndex = content.indexOf(bodyContentStr);
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);

console.log('H2s:', $('h2').map((i, el) => $(el).text().trim()).get());
console.log('H3s:', $('h3').map((i, el) => $(el).text().trim()).get());
console.log('Links:', $('a').map((i, el) => $(el).text().trim()).get().slice(0, 10));

// Let's find blog post titles
const blogTitles = $('h3, h2').filter((i, el) => $(el).text().includes('SEO'));
if (blogTitles.length > 0) {
    console.log('Blog title class:', blogTitles.first().attr('class'));
    console.log('Blog title parent class:', blogTitles.first().parent().attr('class'));
}

const articles = $('article');
console.log('Articles count:', articles.length);
if (articles.length > 0) {
    console.log('First article HTML:', articles.first().html().substring(0, 500));
}
