const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const cheerio = require('cheerio');
const $ = cheerio.load(html, null, false);

const heading = $('*:contains("Meet Our Founders")').last();
let parent = heading.parents('.e-con, .elementor-section').last();

if (parent.length > 0) {
    console.log('Outer Section Classes:', parent.attr('class'));
    console.log('Outer Section Styles:', parent.attr('style'));
    console.log('Outer Section data-id:', parent.attr('data-id'));
    
    // Check if it has a background-color setting in data-settings
    console.log('Data Settings:', parent.attr('data-settings'));
} else {
    console.log('Could not find outer section.');
}
