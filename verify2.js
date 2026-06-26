const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const titles = content.match(/<h4[^>]*>.*?<\/h4>/g);
if (titles) {
    console.log("Titles:");
    console.log(titles.slice(0, 4));
}
