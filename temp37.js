const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const aboutUs = $('h3').filter((i, el) => $(el).text().includes('About Us')).closest('.e-con');
if (aboutUs.length > 0) {
    const parentContainer = aboutUs.parent();
    console.log('Parent container classes:', parentContainer.attr('class'));
    console.log('About Us container classes:', aboutUs.attr('class'));
    console.log('Previous sibling classes:', aboutUs.prev().attr('class'));
}

const features = $('h3').filter((i, el) => $(el).text().includes('Our Features')).closest('.e-con');
if (features.length > 0) {
    console.log('Features container classes:', features.attr('class'));
    console.log('Previous sibling classes:', features.prev().attr('class'));
}
