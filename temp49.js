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

// Helper to remove section by title
function removeSectionByTitle(titleRegex) {
    const heading = $('h2, h3, h4, span, div, h1').filter((i, el) => {
        return $(el).text().match(titleRegex) !== null;
    });
    
    if (heading.length > 0) {
        // Find the outermost elementor container for this section
        const section = heading.first().closest('.e-con-full, .elementor-section');
        if (section.length > 0) {
            console.log(`Found section for ${titleRegex}. Removing...`);
            section.remove();
        } else {
            console.log(`Could not find parent section for ${titleRegex}`);
        }
    } else {
        console.log(`Could not find heading for ${titleRegex}`);
    }
}

// 1. Why Choose Us
removeSectionByTitle(/Why Choose Us/i);
// Wait, my previous script injected a custom "Why Choose Us" block. Let's remove .why-choose-section if it exists
if ($('.why-choose-section').length > 0) {
    console.log('Removing .why-choose-section...');
    $('.why-choose-section').remove();
}

// 2. Testimonial
removeSectionByTitle(/Testimonial|What Our Clients Say/i);
if ($('.custom-tst-section').length > 0) {
    console.log('Removing .custom-tst-section...');
    $('.custom-tst-section').remove();
}

// 3. What We Do
removeSectionByTitle(/What We Do/i);
if ($('.repairit-services-section').length > 0) {
    console.log('Removing .repairit-services-section...');
    $('.repairit-services-section').remove();
}

let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
fs.writeFileSync(pagePath, content, 'utf8');
console.log('Successfully updated services page.');
