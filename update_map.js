const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const newMapUrl = 'https://maps.google.com/maps?q=F-111,%20Sector%208,%20Noida,%20Uttar%20Pradesh&t=m&z=14&output=embed&iwloc=near';

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            updateMapInfo(fullPath);
        }
    }
}

function updateMapInfo(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    
    if (!content.includes(searchStr)) return;
    
    let changed = false;
    
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    for (let m = matches.length - 1; m >= 0; m--) {
        let startIndex = matches[m].index + searchStr.length;
        let endIndex = content.indexOf('" }}', startIndex);
        if (endIndex === -1) continue;
        
        let html = content.substring(startIndex, endIndex);
        
        if (!html.includes('maps.google.com/maps')) continue;

        let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        const $ = cheerio.load(unescapedHtml, null, false);
        
        let chunkChanged = false;

        $('iframe').each((i, el) => {
            const src = $(el).attr('src');
            if (src && src.includes('maps.google.com/maps')) {
                $(el).attr('src', newMapUrl);
                chunkChanged = true;
            }
        });
        
        if (chunkChanged) {
            let newHtml = $.html();
            newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
            content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
            changed = true;
        }
    }
    
    if (changed) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Updated map in: ${pagePath}`);
    }
}

console.log('Starting global map update...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished updating maps.');
