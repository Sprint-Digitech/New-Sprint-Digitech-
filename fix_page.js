const fs = require('fs');

let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find the main body dangerouslySetInnerHTML
let marker = '<div suppressHydrationWarning={true} dangerouslySetInnerHTML={{ __html: "';
let htmlStart = a.indexOf(marker);
if (htmlStart === -1) {
    console.error("Could not find start marker");
    process.exit(1);
}
htmlStart += marker.length;

let htmlEnd = a.indexOf('" }} />', htmlStart);
if (htmlEnd === -1) {
    console.error("Could not find end marker");
    process.exit(1);
}

let innerHtml = a.substring(htmlStart, htmlEnd);

// Fix the string!
// 1. Remove real newlines that break the string literal
innerHtml = innerHtml.replace(/\n/g, '').replace(/\r/g, '');

// 2. Fix unescaped quotes! We need to make sure every " is preceded by a \
// But we must NOT double-escape if it's already \".
innerHtml = innerHtml.replace(/(?<!\\)"/g, '\\"');

// Reconstruct
a = a.substring(0, htmlStart) + innerHtml + a.substring(htmlEnd);
fs.writeFileSync('src/app/page.tsx', a);
console.log("Fixed page.tsx main HTML block! Length of inner block was:", innerHtml.length);
