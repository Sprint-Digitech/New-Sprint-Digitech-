const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const match = content.match(/<img[^>]*project-1[^>]*>/);
if (match) {
    console.log(match[0]);
} else {
    console.log("No match found for project-1");
}

const matchCarousel = content.match(/<img[^>]*unacademy[^>]*>/);
if (matchCarousel) {
    console.log(matchCarousel[0]);
} else {
    console.log("No match found for unacademy carousel logo");
}

