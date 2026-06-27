const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/services/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);

function removeOuterSection(headingText) {
    const heading = $('h2, h3, h4').filter((i, el) => $(el).text().trim() === headingText);
    if (heading.length > 0) {
        // Find the outermost e-con or elementor-section
        const outerSection = heading.first().parents('.e-con, .elementor-section').last();
        if (outerSection.length > 0) {
            console.log(`Removing section for "${headingText}"...`);
            outerSection.remove();
        } else {
            console.log(`Could not find outer section for "${headingText}"`);
        }
    } else {
        console.log(`Could not find heading for "${headingText}"`);
    }
}

// Remove the two sections they still don't want
removeOuterSection('Why Choose Us');
removeOuterSection('Testimonials');

let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
fs.writeFileSync(pagePath, content, 'utf8');
console.log('Successfully removed Why Choose Us and Testimonials.');
