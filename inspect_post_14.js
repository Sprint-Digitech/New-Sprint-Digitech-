const fs = require('fs');
const content = fs.readFileSync('public/wp-content/uploads/elementor/css/post-1485ac.css', 'utf8');

let idx = 0;
while ((idx = content.indexOf('d0811e4', idx)) !== -1) {
  const context = content.substring(idx - 50, idx + 450);
  if (context.includes('background-image')) {
    console.log("Found background-image for d0811e4 in post-14:");
    console.log(context.replace(/\n/g, ' '));
  }
  idx += 7;
}
