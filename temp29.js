const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const featureH3 = $('h3').filter((i, el) => $(el).text().includes('Our Features'));
if (featureH3.length > 0) {
    // The section with the heading
    const headerSection = featureH3.closest('.e-con');
    
    // The actual features are usually siblings or inside a parent container
    const parentContainer = headerSection.parent();
    fs.writeFileSync('features_full.html', parentContainer.html());
    console.log('Saved parent container to features_full.html');
}
