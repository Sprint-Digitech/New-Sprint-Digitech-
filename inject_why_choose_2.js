const fs = require('fs');

const pageFile = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(pageFile, 'utf8');

const htmlFile = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/why_choose_raw.html';
let rawHTML = fs.readFileSync(htmlFile, 'utf8');

const startStr = '<div class=\\"elementor-element elementor-element-1116254 why-choose-us e-flex e-con-boxed e-con e-child\\"';
const endStr = '<div class=\\"elementor-element elementor-element-322b719 e-flex e-con-boxed e-con e-parent\\"';

let startIndex = content.indexOf(startStr);
let endIndex = content.indexOf(endStr, startIndex);

if (startIndex === -1 || endIndex === -1) {
    console.log('Bounds not found');
    process.exit(1);
}

// Escape for JSON-like string injection since page.tsx contains dangerouslySetInnerHTML={{ __html: "..." }}
// In a JS double-quoted string, " becomes \", and newline becomes \n
let escapedHTML = rawHTML.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '');

let newContent = content.substring(0, startIndex) + escapedHTML + content.substring(endIndex);
fs.writeFileSync(pageFile, newContent);
console.log('Injection successful.');
