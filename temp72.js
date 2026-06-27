const fs = require('fs');
const css = fs.readFileSync('src/app/globals.css', 'utf8');

// A very basic check for unclosed braces
let openCount = 0;
for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') openCount++;
    if (css[i] === '}') openCount--;
}

console.log(`Braces balance: ${openCount}`);
if (openCount !== 0) {
    console.log("SYNTAX ERROR: Unbalanced braces in globals.css!");
} else {
    console.log("Braces are balanced.");
}
