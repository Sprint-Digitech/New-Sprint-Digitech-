const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, 'public', 'wp-content', 'uploads', 'elementor', 'css');
const files = fs.readdirSync(cssDir);

let largePaddings = new Set();

for (const file of files) {
    if (file.endsWith('.css')) {
        const content = fs.readFileSync(path.join(cssDir, file), 'utf8');
        // Match padding properties that have values >= 80px
        // e.g. padding: 120px 0px 120px 0px; or padding-top: 100px; or padding: 100px 20px;
        const matches = content.match(/padding(-top|-bottom)?\s*:\s*([^;}]*)/g);
        if (matches) {
            for (const match of matches) {
                // Check if any px value in the match is >= 80
                const pxValues = match.match(/\d+px/g);
                if (pxValues) {
                    for (const px of pxValues) {
                        const val = parseInt(px.replace('px', ''));
                        if (val >= 80) {
                            largePaddings.add(match);
                            break;
                        }
                    }
                }
            }
        }
    }
}

console.log(`Found ${largePaddings.size} distinct large padding rules.`);
console.log(Array.from(largePaddings).slice(0, 20));
