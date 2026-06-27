const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const cheerio = require('cheerio');
const $ = cheerio.load(html, null, false);

const foundersElement = $('*:contains("Meet Our Founders")').last();
// let's just get the nearest parent with a class
let current = foundersElement;
while (current.length && current[0].tagName !== 'body') {
    if (current.attr('class') && current.attr('class').includes('elementor-section')) {
        console.log("Found elementor-section:", current.attr('class'));
        console.log("Styles:", current.attr('style'));
        break;
    }
    if (current.attr('class') && current.attr('class').includes('e-con')) {
        console.log("Found e-con:", current.attr('class'));
        console.log("Styles:", current.attr('style'));
        // Don't break, maybe there is an outer section with a background
    }
    if (current.attr('style') && current.attr('style').includes('background')) {
        console.log("Found background style on:", current[0].tagName, current.attr('class'));
        console.log("Styles:", current.attr('style'));
    }
    current = current.parent();
}

