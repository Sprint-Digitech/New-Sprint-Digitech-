const fs = require('fs');
const content = fs.readFileSync('src/app/layout.tsx', 'utf8');
const pageContent = fs.readFileSync('src/app/page.tsx', 'utf8');

console.log("In layout:");
const links = content.match(/<link[^>]*href="[^"]*css[^>]*>/g);
if(links) console.log(links.slice(0,5));

console.log("In page:");
const pageLinks = pageContent.match(/<link[^>]*href="[^"]*css[^>]*>/g);
if(pageLinks) console.log(pageLinks.slice(0,5));
