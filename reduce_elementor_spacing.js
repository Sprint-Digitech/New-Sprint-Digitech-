const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, 'public', 'wp-content', 'uploads', 'elementor', 'css');
const files = fs.readdirSync(cssDir);

const MAX_PADDING = 50;

for (const file of files) {
    if (file.endsWith('.css')) {
        const filePath = path.join(cssDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let changed = false;

        // Replace padding-top: XXXpx
        content = content.replace(/padding-top:\s*(\d+)px/g, (match, p1) => {
            const val = parseInt(p1);
            if (val > MAX_PADDING) {
                changed = true;
                return `padding-top:${MAX_PADDING}px`;
            }
            return match;
        });

        // Replace padding-bottom: XXXpx
        content = content.replace(/padding-bottom:\s*(\d+)px/g, (match, p1) => {
            const val = parseInt(p1);
            if (val > MAX_PADDING) {
                changed = true;
                return `padding-bottom:${MAX_PADDING}px`;
            }
            return match;
        });

        // Replace padding: XXXpx XXXpx XXXpx XXXpx
        // There could be 1, 2, 3, or 4 values
        // To be safe, we replace any individual padding value > MAX_PADDING with MAX_PADDING
        // A simple regex approach for the shorthand padding:
        content = content.replace(/padding:\s*([^;}]+)/g, (match, p1) => {
            const parts = p1.trim().split(/\s+/);
            let modified = false;
            const newParts = parts.map(part => {
                if (part.endsWith('px')) {
                    const val = parseInt(part);
                    if (val > MAX_PADDING) {
                        modified = true;
                        return `${MAX_PADDING}px`;
                    }
                }
                return part;
            });
            if (modified) {
                changed = true;
                return `padding:${newParts.join(' ')}`;
            }
            return match;
        });
        
        // Let's also check margin-top and margin-bottom just in case
        content = content.replace(/margin-top:\s*(\d+)px/g, (match, p1) => {
            const val = parseInt(p1);
            if (val > MAX_PADDING) {
                changed = true;
                return `margin-top:${MAX_PADDING}px`;
            }
            return match;
        });
        
        content = content.replace(/margin-bottom:\s*(\d+)px/g, (match, p1) => {
            const val = parseInt(p1);
            if (val > MAX_PADDING) {
                changed = true;
                return `margin-bottom:${MAX_PADDING}px`;
            }
            return match;
        });

        if (changed) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated spacings in: ${file}`);
        }
    }
}
console.log('Finished updating Elementor CSS files.');
