const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// I need to find where the other counters are.
let count1 = a.indexOf('data-value="87"');
let count2 = a.indexOf('data-value="93"');

if(count1 !== -1) {
    let divEnd = a.indexOf('</div>', count1);
    console.log("C1 Context:", a.substring(count1 - 50, divEnd + 100));
}

if(count2 !== -1) {
    let divEnd = a.indexOf('</div>', count2);
    console.log("C2 Context:", a.substring(count2 - 50, divEnd + 100));
}
