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

const whatWeDoHtml = fs.readFileSync('what_we_do_backup.html', 'utf8');

// Find the hero section
const heroSections = $('.e-con.e-con-full').filter((i, el) => $(el).text().includes('Our services') && $(el).text().includes('Home'));

if (heroSections.length > 0) {
    const lastHero = heroSections.last();
    // Insert after the hero section
    lastHero.after(whatWeDoHtml);
    
    let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
    content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
    fs.writeFileSync(pagePath, content, 'utf8');
    console.log('Successfully restored What We Do section.');
} else {
    console.log('Could not find hero section to insert after.');
}
