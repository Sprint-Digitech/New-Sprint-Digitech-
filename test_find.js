const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const mainIndex = content.indexOf('Home – Main');
console.log("Main Index:", mainIndex);
if (mainIndex !== -1) {
    const start = content.lastIndexOf('<li', mainIndex);
    const end = content.indexOf('</li>', mainIndex) + 5;
    console.log("Start:", start, "End:", end);
    console.log("Substring:", content.substring(start, end));
}

const imageIndex = content.indexOf('Home – Image');
console.log("Image Index:", imageIndex);
if (imageIndex !== -1) {
    const start = content.lastIndexOf('<li', imageIndex);
    const end = content.indexOf('</li>', imageIndex) + 5;
    console.log("Start:", start, "End:", end);
    console.log("Substring:", content.substring(start, end));
}

