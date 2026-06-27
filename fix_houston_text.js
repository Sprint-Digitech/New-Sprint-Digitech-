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
            updateTextSize(fullPath);
        }
    }
}

function updateTextSize(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    
    // Find "Houston, We Have a Solution!" and ensure it has a reasonable inline font size
    const searchRegex = /<h2 class=\\"elementor-heading-title elementor-size-default\\">Houston, We Have a Solution!<\/h2>/g;
    
    if (content.match(searchRegex)) {
        const replacement = '<h2 class=\\"elementor-heading-title elementor-size-default\\" style=\\"font-size: clamp(32px, 5vw, 48px) !important; line-height: 1.2 !important; margin-bottom: 15px;\\">Houston, We Have a Solution!</h2>';
        content = content.replace(searchRegex, replacement);
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Fixed Houston text size in: ${pagePath}`);
    }
}

console.log('Starting global fix for Houston text size...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished updating Houston text size.');
