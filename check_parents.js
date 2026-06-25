const fs = require('fs');

let a = fs.readFileSync('src/app/services/page.tsx', 'utf8');

// I will find the start of the services grid:
let marker = '<div suppressHydrationWarning={true} dangerouslySetInnerHTML={{ __html: "';
let htmlStart = a.indexOf(marker);
if (htmlStart === -1) {
    // maybe it is without suppressHydrationWarning
    marker = '<div dangerouslySetInnerHTML={{ __html: "';
    htmlStart = a.indexOf(marker);
}

if (htmlStart === -1) {
    console.error("Could not find start marker");
    process.exit(1);
}
htmlStart += marker.length;

let htmlEnd = a.indexOf('" }} />', htmlStart);
let innerHtml = a.substring(htmlStart, htmlEnd);

// Unescape innerHtml to work with it normally
innerHtml = innerHtml.replace(/\\"/g, '"');

let parents = innerHtml.match(/<div class="elementor-element elementor-element-([a-z0-9]+) e-flex e-con-boxed e-con e-parent/g);
console.log("Parents found:");
console.log(parents);

