const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

a = a.replace(/isabella clarke/g, "Nancy Jain");
a = a.replace(/senior manager/g, "Creative Head & Co-Founder");

let t2Idx = a.indexOf('Nancy Jain');
if (t2Idx !== -1) {
    let pStart = a.lastIndexOf('<p>', t2Idx);
    let pEnd = a.lastIndexOf('</p>', t2Idx);
    if (pStart !== -1 && pEnd !== -1 && pEnd > pStart) {
        a = a.substring(0, pStart + 3) + "Digital marketing relies on creativity, which is essential in our industry. Balancing creativity with professionalism, our expert team aims to deliver high-quality products while honoring our commitments." + a.substring(pEnd);
        console.log("Replaced Nancy's text");
    }
}

fs.writeFileSync('src/app/page.tsx', a);
console.log("Nancy update done!");
