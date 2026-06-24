const fs = require('fs');
let p = fs.readFileSync('src/app/page.tsx', 'utf8');

// Join 7000+
p = p.replace(/<strong>7000<\/strong><\/span>\+ Brands/g, '<strong>7000+<\/strong><\/span> Brands');
// Join 87%
p = p.replace(/>87<\/span>%/g, '>87%<\/span>');
// Join 0%
p = p.replace(/>0<\/span>%/g, '>0%<\/span>');
// Join 25+
p = p.replace(/>25<\/span>\+Years Experience/g, '>25+<\/span> Years Experience');

// Remove truncated 'Learn More About' and fix it?
p = p.replace(/>Learn More About<\/span>/g, '>Learn More About Us<\/span>');

fs.writeFileSync('src/app/page.tsx', p);
console.log('Fixed text divisions!');
