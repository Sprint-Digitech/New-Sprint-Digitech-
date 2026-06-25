const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');
let htmlStart = a.indexOf('dangerouslySetInnerHTML={{ __html: "') + 'dangerouslySetInnerHTML={{ __html: "'.length;
let htmlEnd = a.lastIndexOf('" }}');
let inner = a.substring(htmlStart, htmlEnd);

// find unescaped double quotes!
let matches = [];
for (let i = 0; i < inner.length; i++) {
    if (inner[i] === '"') {
        if (i === 0 || inner[i-1] !== '\\') {
            matches.push(inner.substring(Math.max(0, i-20), Math.min(inner.length, i+20)));
        }
    }
}
console.log("Unescaped double quotes found:", matches.length);
if (matches.length > 0) {
    console.log(matches.slice(0, 5));
}
