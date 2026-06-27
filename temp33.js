const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);

const eCon = $('.e-con, .e-con-full').filter((i, el) => $(el).text().includes('Our partners rating and customer experiences'));
console.log('e-con length:', eCon.length);
if (eCon.length > 0) {
    console.log('Found e-con HTML snippet:', eCon.first().html().substring(0, 500));
} else {
    // maybe it's in a different root element
    console.log('No .e-con found with this text. Using regex to see context.');
    const idx = html.indexOf('Our partners rating and customer experiences');
    console.log(html.substring(Math.max(0, idx - 500), idx + 500));
}
