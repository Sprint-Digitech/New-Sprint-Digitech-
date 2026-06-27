const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);

// Find spacers
const spacers = $('.elementor-widget-spacer');
console.log(`Found ${spacers.length} spacer widgets.`);

// Check inline styles for large padding/margins
const elementsWithStyles = $('[style]');
let largeSpacings = [];
elementsWithStyles.each((i, el) => {
    const style = $(el).attr('style');
    if (style.match(/(padding|margin)[^:]*:\s*\d{2,}px/)) {
        largeSpacings.push($(el).attr('class') + ' -> ' + style);
    }
});
console.log('Elements with large inline spacing:', largeSpacings.length);
if (largeSpacings.length > 0) console.log(largeSpacings.slice(0, 10));

// Check e-con gap inline style
const econs = $('.e-con, .e-con-full');
let econGaps = [];
econs.each((i, el) => {
    const style = $(el).attr('style');
    if (style && style.includes('--gap')) {
        econGaps.push($(el).attr('class') + ' -> ' + style);
    }
});
console.log('e-con elements with inline gap:', econGaps.length);
if (econGaps.length > 0) console.log(econGaps.slice(0, 5));
