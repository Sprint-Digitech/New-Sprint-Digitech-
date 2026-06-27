const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            updatePage(fullPath);
        }
    }
}

function updatePage(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    let changed = false;

    // 1. Remove ratings section globally
    const startTag = '<div class=\\"custom-tst-ratings-section\\">';
    // Since it's inside dangerouslySetInnerHTML, the quotes might be escaped as \\"
    
    if (content.includes(startTag) || content.includes('<div class="custom-tst-ratings-section">')) {
        // We'll use regex to remove the whole block.
        // It's easier to unescape, remove it, then escape again, but doing it purely on the string works if we're careful.
        // Let's parse with cheerio for safety on the dangerouslySetInnerHTML content.
        
        const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
        const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
        for (let m = matches.length - 1; m >= 0; m--) {
            let startIndex = matches[m].index + searchStr.length;
            let endIndex = content.indexOf('" }}', startIndex);
            if (endIndex === -1) continue;
            
            let html = content.substring(startIndex, endIndex);
            let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
            
            if (unescapedHtml.includes('custom-tst-ratings-section')) {
                const cheerio = require('cheerio');
                const $ = cheerio.load(unescapedHtml, null, false);
                $('.custom-tst-ratings-section').remove();
                
                let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
                content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
                changed = true;
            }
        }
    }

    // 2. Reduce excessive padding globally in the raw string
    // Replace padding: 100px 20px; with padding: 40px 20px;
    if (content.includes('padding: 100px 20px;')) {
        content = content.replace(/padding:\s*100px\s+20px;/g, 'padding: 40px 20px;');
        changed = true;
    }
    if (content.includes('padding: 80px 20px;')) {
        content = content.replace(/padding:\s*80px\s+20px;/g, 'padding: 40px 20px;');
        changed = true;
    }
    if (content.includes('padding: 120px 20px;')) {
        content = content.replace(/padding:\s*120px\s+20px;/g, 'padding: 40px 20px;');
        changed = true;
    }
    if (content.includes('padding: 100px 0')) {
        content = content.replace(/padding:\s*100px\s+0/g, 'padding: 40px 0');
        changed = true;
    }
    
    // Also inject a global CSS rule to clamp Elementor's default huge paddings.
    // Elementor uses classes like .elementor-section and sets padding via dynamic CSS (usually in external stylesheets)
    // To ensure ALL pages have reduced gap, we can inject a style block at the end of dangerouslySetInnerHTML or in globals.css.
    
    if (changed) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Updated: ${pagePath}`);
    }
}

console.log('Starting global update...');
processDir(path.join(__dirname, 'src', 'app'));

// Append global spacing fix to globals.css
const globalsCssPath = path.join(__dirname, 'src', 'app', 'globals.css');
if (fs.existsSync(globalsCssPath)) {
    let cssContent = fs.readFileSync(globalsCssPath, 'utf8');
    if (!cssContent.includes('.global-spacing-fix')) {
        cssContent += `\n
/* Reduce excessive spacing globally */
.global-spacing-fix,
.elementor-section {
    padding-top: clamp(20px, 4vh, 50px) !important;
    padding-bottom: clamp(20px, 4vh, 50px) !important;
}
.e-con {
    padding-top: clamp(20px, 3vh, 40px) !important;
    padding-bottom: clamp(20px, 3vh, 40px) !important;
    --e-con-gap: 15px !important;
}
.elementor-widget-wrap {
    gap: 15px !important;
}
`;
        fs.writeFileSync(globalsCssPath, cssContent, 'utf8');
        console.log('Appended global spacing fix to globals.css');
    }
}

console.log('Finished global update.');
