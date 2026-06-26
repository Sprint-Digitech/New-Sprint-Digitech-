const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
console.log('H2s:', $('h2').map((i, el) => $(el).text().trim()).get());

const blogH2 = $('h2').filter((i, el) => $(el).text().includes('Blogs And News'));
if (blogH2.length > 0) {
    const parent = blogH2.closest('.e-con');
    console.log('Classes inside Blogs section:', parent.find('div').map((i,el)=>$(el).attr('class')).get().slice(0,20));
}
