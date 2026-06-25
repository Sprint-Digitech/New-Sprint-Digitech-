const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

let adSpentIdx = a.indexOf('Ad Spent');
if (adSpentIdx !== -1) {
    let spanIdx = a.lastIndexOf('<span class=\\"number-percentage\\"', adSpentIdx);
    if (spanIdx !== -1) {
        a = a.substring(0, spanIdx) + '$' + a.substring(spanIdx);
    }
}

let revIdx = a.indexOf('M+ Revenue');
if (revIdx !== -1) {
    let spanIdx2 = a.lastIndexOf('<span class=\\"number-percentage\\"', revIdx);
    if (spanIdx2 !== -1) {
        a = a.substring(0, spanIdx2) + '$' + a.substring(spanIdx2);
    }
}

fs.writeFileSync('src/app/page.tsx', a);
console.log("Added dollar signs accurately!");
