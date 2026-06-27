const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

if (content.includes('data-id="35e454d"')) {
    console.log("Footer heading ID 35e454d exists on home page.");
} else {
    console.log("Not found.");
}
