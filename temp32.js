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
const targetText = $('p, span, div').filter((i, el) => $(el).text().includes('Our partners rating and customer experiences'));
if (targetText.length > 0) {
    let el = targetText.first();
    for (let i = 0; i < 5; i++) {
        el = el.parent();
        console.log(`Parent ${i} classes:`, el.attr('class'));
    }
}
