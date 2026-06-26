const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/layout.tsx';
let content = fs.readFileSync(file, 'utf8');
if (!content.includes('custom-why-choose.css')) {
    content = 'import "./custom-why-choose.css";\n' + content;
    fs.writeFileSync(file, content);
    console.log('Import added.');
} else {
    console.log('Import already exists.');
}
