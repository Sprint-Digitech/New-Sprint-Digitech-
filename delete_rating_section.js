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
let sectionToDelete = null;

// Find the section containing "Our partners rating"
const targetText = $('p, span, div').filter((i, el) => $(el).text().includes('Our partners rating and customer experiences'));
if (targetText.length > 0) {
    sectionToDelete = targetText.closest('.e-con-full, .elementor-section');
    if (sectionToDelete.length > 0) {
        console.log('Found section to delete. HTML snippet:', sectionToDelete.html().substring(0, 200));
        sectionToDelete.remove();
        
        let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
        content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log('Successfully deleted the rating section from Home page.');
    } else {
        console.log('Could not find the parent section (.e-con-full or .elementor-section).');
    }
} else {
    console.log('Could not find the target text.');
}
