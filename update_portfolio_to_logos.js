const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace titles
content = content.replace(/>Dead Sour</g, '>Unacademy<');
content = content.replace(/>Black Scale Media</g, '>Chauhan Auto<');
content = content.replace(/>Scoreplus</g, '>The Limitless Coach<');
// Kalaakriti is already the 4th card, so we can leave it or replace it to be sure
content = content.replace(/>Kalaakriti</g, '>Kalaakriti<'); 

// Replace images for the portfolio cards
// Currently they point to /projects/project-1.png, /projects/project-2.png, /projects/project-3.png, /projects/project-4.png
content = content.replace(/\/projects\/project-1\.png/g, '/clients/unacademy.png');
content = content.replace(/\/projects\/project-2\.png/g, '/clients/chauhan.png');
content = content.replace(/\/projects\/project-3\.png/g, '/clients/limitless.png');
content = content.replace(/\/projects\/project-4\.png/g, '/clients/kalaakriti.png');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Updated portfolio cards with logos and new names');
