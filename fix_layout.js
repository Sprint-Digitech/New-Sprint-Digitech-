const fs = require('fs');
let layout = fs.readFileSync('src/app/layout.tsx', 'utf8');

layout = layout.replace(/\`} \/>}/g, '\`} }} />');
fs.writeFileSync('src/app/layout.tsx', layout, 'utf8');
console.log('Fixed syntax error in layout.tsx');
