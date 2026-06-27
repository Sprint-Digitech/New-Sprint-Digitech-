const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const imgs = $('img').filter((i, el) => {
    const src = $(el).attr('src') || '';
    return src.includes('company-logo') || src.includes('logo');
});
console.log(`Found ${imgs.length} images containing 'logo' or 'company-logo' in src.`);
imgs.each((i, el) => console.log($(el).attr('src')));

// Check if they are inline SVGs?
const svgs = $('svg');
console.log(`Found ${svgs.length} SVGs in the page.`);
