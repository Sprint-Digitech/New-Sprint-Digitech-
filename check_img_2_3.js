const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const imageTerm2 = 'what-we-do-image-2.png';
const i2 = content.indexOf(imageTerm2);
if (i2 !== -1) {
    console.log("Image 2:");
    console.log(content.substring(Math.max(0, i2 - 300), Math.min(content.length, i2 + 300)));
} else {
    console.log("Image 2 not found");
}

const imageTerm3 = 'what-we-do-image-3';
const i3 = content.indexOf(imageTerm3);
if (i3 !== -1) {
    console.log("Image 3:");
    console.log(content.substring(Math.max(0, i3 - 300), Math.min(content.length, i3 + 300)));
} else {
    console.log("Image 3 not found");
}

