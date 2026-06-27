const fs = require('fs');

// Check the HTML files in public/wp-content/plugins/elementor/assets/css/
// specifically frontend.minfb3d.css and post-*.css
const cssFiles = [
    'public/wp-content/plugins/elementor/assets/css/frontend.minfb3d.css',
    'public/wp-content/uploads/elementor/css/post-111d3a3.css',
    'public/wp-content/uploads/elementor/css/post-127d3a3.css',
    'public/wp-content/uploads/elementor/css/post-7308d3a3.css'
];

for (const file of cssFiles) {
    if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        if (content.includes('0b0b0f') || content.includes('11, 11, 15') || content.includes('#000')) {
            console.log(`Found dark background in ${file}`);
            // Let's print the part containing it
            const idx = content.indexOf('background-color:#0b0b0f');
            if (idx > -1) {
                console.log(content.substring(Math.max(0, idx - 50), idx + 50));
            }
        }
    }
}
