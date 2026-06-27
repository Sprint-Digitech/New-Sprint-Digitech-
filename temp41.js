const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
// Look for social icons container
const socialIcons = $('.elementor-social-icons-wrapper, .elementor-widget-social-icons');
if (socialIcons.length > 0) {
    console.log(socialIcons.first().html());
} else {
    // If we can't find it easily, let's search for SVG or typical social classes
    const faIcons = $('.fa-facebook, .fa-twitter, .elementor-icon');
    if (faIcons.length > 0) {
        console.log(faIcons.first().closest('ul, div.elementor-widget-container').html());
    } else {
        console.log('Could not find social icons directly.');
    }
}
