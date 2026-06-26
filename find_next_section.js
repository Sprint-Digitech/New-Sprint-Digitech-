const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

let startIndex = content.indexOf('<div class=\\"elementor-element elementor-element-1116254 why-choose-us');

// Let's print out the sections after it by matching '<section' or '<div class=\\"elementor-element' with top-level traits
let snippet = content.substring(startIndex, startIndex + 15000);

let nextMatches = snippet.match(/<section class=\\"elementor-section elementor-top-section[^>]+>/g);
if (nextMatches) {
    console.log("Next sections:", nextMatches.slice(0, 3));
}

let nextDivs = snippet.match(/<div class=\\"elementor-element [^>]+ e-con-boxed e-con e-parent\\"/g) || 
               snippet.match(/<div class=\\"elementor-element [^>]+ e-con-full e-flex e-con e-parent\\"/g) ||
               snippet.match(/<div class=\\"elementor-element [^>]+ e-con-boxed e-con e-child\\"/g);
console.log("Next divs:", nextDivs ? nextDivs.slice(0, 3) : "none");
