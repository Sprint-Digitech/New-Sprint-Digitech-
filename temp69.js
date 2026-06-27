const fs = require('fs');
const css = fs.readFileSync('src/app/custom-why-choose.css', 'utf8');

const lines = css.split('\n');
for (let i = 555; i <= 570; i++) {
    if (lines[i]) console.log(`${i}: ${lines[i]}`);
}
