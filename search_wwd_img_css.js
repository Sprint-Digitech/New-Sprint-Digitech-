const fs = require('fs');
const path = require('path');

function searchCSS(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            searchCSS(fullPath);
        } else if (fullPath.endsWith('.css') || fullPath.endsWith('.scss')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('what-we-do-image')) {
                console.log(`Found in ${fullPath}`);
                const idx = content.indexOf('what-we-do-image');
                console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 200)));
            }
        }
    }
}

searchCSS('public');
searchCSS('src');
