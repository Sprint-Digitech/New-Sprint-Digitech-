const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

let idx = content.indexOf('ekit-menu-dropdown-toggle">Home<i');
console.log("Index of Home dropdown text:", idx);

let startLi = content.lastIndexOf('<li ', idx);
let startLi2 = content.lastIndexOf('<li\n', idx);
let startLi3 = content.lastIndexOf('<li\t', idx);
let startLi4 = content.lastIndexOf('<li\r', idx);
let startLi5 = content.lastIndexOf('<li', idx);
console.log("lastIndexOf '<li ': ", startLi);
console.log("lastIndexOf '<li\\n': ", startLi2);
console.log("lastIndexOf '<li\\t': ", startLi3);
console.log("lastIndexOf '<li\\r': ", startLi4);
console.log("lastIndexOf '<li': ", startLi5);

if (startLi5 !== -1) {
    console.log("The opening tag is:", content.substring(startLi5, startLi5 + 20));
}

let footerIdx = content.indexOf('class="ekit-menu-nav-link active">Home<');
console.log("Footer Home active text index:", footerIdx);
if (footerIdx === -1) {
    footerIdx = content.indexOf('>Home</a>');
    console.log("Footer >Home</a> text index:", footerIdx);
}
