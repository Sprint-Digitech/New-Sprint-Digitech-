const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

let startIndex = content.indexOf('<section class=\\"elementor-section elementor-top-section elementor-element elementor-element-1116254'); // Wait, the output was <div class=\"elementor-element elementor-element-1116254 why-choose-us
startIndex = content.indexOf('<div class=\\"elementor-element elementor-element-1116254 why-choose-us');

if (startIndex === -1) {
    console.log('Start index not found');
    process.exit();
}

// Simple HTML tag balancer to find the end of this div
let i = startIndex;
let depth = 0;
let inTag = false;
let currentTag = '';

// We just want to find where depth reaches 0 again.
// But writing an HTML parser in 10 lines is error-prone.
// Let's just find the next top-level elementor section/container.
let nextSection = content.indexOf('<div class=\\"elementor-element', startIndex + 50);
// Wait, there are many nested elementor-elements.
let nextTopLevel = content.indexOf('<div class=\\"elementor-element elementor-element-05e83ec', startIndex); 
// Let's just print a chunk of the HTML to see what's after it.
let snippet = content.substring(startIndex, startIndex + 5000);
fs.writeFileSync('why_choose_snippet.txt', snippet);
console.log('Snippet saved. Length:', snippet.length);
