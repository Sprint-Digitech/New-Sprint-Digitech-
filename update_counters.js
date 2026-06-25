const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace counter 1
a = a.replace(/data-value=\\"87\\" data-animation-duration=\\"3500\\">0%<\\\/span>/g, 'data-value=\\"1\\" data-animation-duration=\\"3500\\">0<\\\/span>+');
a = a.replace(/SEO Optimization/g, 'Projects');

// Replace counter 2
a = a.replace(/data-value=\\"93\\" data-animation-duration=\\"3500\\">0%<\\\/span>/g, 'data-value=\\"1\\" data-animation-duration=\\"3500\\">0<\\\/span>M+');
a = a.replace(/Business Growing/g, 'Ad Spent');

// Replace counter 3
a = a.replace(/data-value=\\"25\\" data-animation-duration=\\"3500\\" data-style=\\"static\\">0<\\\/span>\\n\\t\\t\\t\\t\\t\\t\+Years Experience/g, 'data-value=\\"1\\" data-animation-duration=\\"3500\\" data-style=\\"static\\">0<\\\/span>M+\\n\\t\\t\\t\\t\\t\\tRevenue');

fs.writeFileSync('src/app/page.tsx', a);
console.log("Updated counters!");
