const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
console.log('Number of elementskit-post-list:', $('.elementor-widget-elementskit-post-list').length);
console.log('Post list parent class:', $('.elementor-widget-elementskit-post-list').first().parent().parent().attr('class'));

// Find blog titles in the home page
const blogTitles = $('h2').filter((i, el) => $(el).text().includes('Why Your Business Needs Local SEO'));
if (blogTitles.length > 0) {
    const card = blogTitles.first().closest('.elementor-widget-elementskit-post-list').parent(); // or similar
    console.log('Card container classes:', card.attr('class'));
    
    // Find the immediate parent of the loop
    const postItems = blogTitles.closest('.elementor-widget-elementskit-post-list').find('.post-item');
    if (postItems.length > 0) {
        console.log('post-item count:', postItems.length);
    } else {
        // Find what the wrapper is
        const items = blogTitles.parent().parent().parent();
        console.log('Item classes:', items.attr('class'));
        
        // Find the actual grid container
        const grid = items.parent();
        console.log('Grid classes:', grid.attr('class'));
        console.log('Grid children count:', grid.children().length);
    }
}
