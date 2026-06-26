const fs = require('fs');
const txt = fs.readFileSync('C:/Users/akkik/.gemini/antigravity-ide/brain/61bf7a9d-dd7f-4110-9bd0-a592024f60bd/.system_generated/tasks/task-2488.log', 'utf8');

const s1 = txt.indexOf('4. Service Pages');
const s2 = txt.indexOf('5. About Us Page');
console.log('--- SERVICES LENGTH ---', s2 - s1);
fs.writeFileSync('services_raw.txt', txt.substring(s1, s2));

const b1 = txt.indexOf('9. Blog List Page');
if (b1 === -1) console.log('9. Blog List Page not found');
const b2 = txt.indexOf('10. Privacy Policy');
if (b1 !== -1 && b2 !== -1) {
  console.log('--- BLOGS LENGTH ---', b2 - b1);
  fs.writeFileSync('blogs_raw.txt', txt.substring(b1, b2));
}

// Check if 8 is Contact Us or Blog
const eight = txt.indexOf('8. ');
if(eight !== -1) {
    console.log('8 section:', txt.substring(eight, eight+50));
}
