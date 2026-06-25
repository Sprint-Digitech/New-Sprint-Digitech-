const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// For the Ad Spent counter (the second data-value="1")
// Originally: <span class=\"number-percentage\" data-value=\"1\" data-animation-duration=\"3500\">0<\/span>M+
a = a.replace(/<span class=\\"number-percentage\\" data-value=\\"1\\" data-animation-duration=\\"3500\\">0<\\\/span>M\+/g, '$<span class=\\"number-percentage\\" data-value=\\"1\\" data-animation-duration=\\"3500\\">0<\\\/span>M+');

// For Revenue counter (the third one, data-style="static")
// Originally: <span class=\"number-percentage\" data-value=\"1\" data-animation-duration=\"3500\" data-style=\"static\">0<\/span>M+
a = a.replace(/<span class=\\"number-percentage\\" data-value=\\"1\\" data-animation-duration=\\"3500\\" data-style=\\"static\\">0<\\\/span>M\+/g, '$<span class=\\"number-percentage\\" data-value=\\"1\\" data-animation-duration=\\"3500\\" data-style=\\"static\\">0<\\\/span>M+');

fs.writeFileSync('src/app/page.tsx', a);
console.log("Added dollar signs!");
