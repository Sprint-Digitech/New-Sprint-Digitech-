const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

if (content.includes('Devender Jain')) {
    console.log("Devender Jain found in page.tsx.");
} else {
    console.log("Devender Jain not found in page.tsx.");
}
if (content.includes('Meet Our Founders')) {
    console.log("Meet Our Founders found.");
}
