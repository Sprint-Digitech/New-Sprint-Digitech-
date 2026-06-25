const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

a = a.replace(/data-value=\\"87\\"/g, 'data-value=\\"1\\"');
a = a.replace(/data-value=\\"93\\"/g, 'data-value=\\"1\\"');
a = a.replace(/data-value=\\"25\\"/g, 'data-value=\\"1\\"');

// The original labels:
a = a.replace(/SEO Optimization/g, 'Projects');
a = a.replace(/Business Growing/g, 'Ad Spent');
a = a.replace(/Years Experience/g, 'Revenue');

// For "25", I need to add "M+" to Revenue.
// The string was "+Years Experience". I replaced "Years Experience" with "Revenue", so it is now "+Revenue". Let's change "+Revenue" to "M+ Revenue".
a = a.replace(/\+Revenue/g, 'M+ Revenue');

// For "87", the counter is 87% (0%). We want 1+ (0+).
a = a.replace(/0%<\\\/span>/g, '0<\\\/span>+'); 
// But wait, the previous script MIGHT have already messed up `0%`. Oh wait, the previous script `update_counters.js` failed to find `data-value=\"87\"` with `\"` so it did NOTHING!
// Let me just replace `0%` with `0M+` or `0+`.
// `87` is for Projects, so `1+ Projects`. I need `0+` for Projects, and `0M+` for Ad spent.
// Actually, I can just replace `data-value=\\"1\\" data-animation-duration=\\"3500\\">0%` with `0+` for the first, `0M+` for the second.
// Wait! `data-value=\\"1\\"` was already replaced! Let's just find the exact text and replace it.

let idx87 = a.indexOf('data-value=\\"1\\" data-animation-duration=\\"3500\\">0%');
if (idx87 !== -1) {
    a = a.substring(0, idx87 + 51) + "0<\\/span>+" + a.substring(idx87 + 59);
}

let idx93 = a.indexOf('data-value=\\"1\\" data-animation-duration=\\"3500\\">0%');
if (idx93 !== -1) {
    a = a.substring(0, idx93 + 51) + "0<\\/span>M+" + a.substring(idx93 + 59);
}

fs.writeFileSync('src/app/page.tsx', a);
console.log("All replacements done!");
