const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// The string we are looking for is `data-value=\"1\" data-animation-duration=\"3500\">0<\/span>M+`
let s1 = 'data-value=\\"1\\" data-animation-duration=\\"3500\\">0<\\/span>M+';
let idx1 = a.indexOf(s1);
if (idx1 !== -1) {
    let spanStart = a.lastIndexOf('<span class=\\"number-percentage\\"', idx1);
    if (spanStart !== -1) {
        a = a.substring(0, spanStart) + '$' + a.substring(spanStart);
    }
}

// And the third counter: `data-value=\"1\" data-animation-duration=\"3500\" data-style=\"static\">0<\/span>M+`
let s2 = 'data-value=\\"1\\" data-animation-duration=\\"3500\\" data-style=\\"static\\">0<\\/span>M+';
let idx2 = a.indexOf(s2);
if (idx2 !== -1) {
    let spanStart2 = a.lastIndexOf('<span class=\\"number-percentage\\"', idx2);
    if (spanStart2 !== -1) {
        a = a.substring(0, spanStart2) + '$' + a.substring(spanStart2);
    }
}

fs.writeFileSync('src/app/page.tsx', a);
console.log("Added dollar signs correctly!");
