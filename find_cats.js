const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// The categories might be in <li> or <span> or <a> elements, usually inside the portfolio grid item
// Let's print out the content between <figure> and </h4> for the first card to see the HTML
const match = content.match(/<figure[^>]*>([\s\S]*?)<\/h4>/);
if (match) {
    console.log("Card 1 HTML structure:");
    console.log(match[0]);
}
