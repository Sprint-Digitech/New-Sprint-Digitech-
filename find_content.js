const fs = require('fs');
const a = fs.readFileSync('src/app/page.tsx', 'utf8');

console.log('Title match:', a.match(/<title[^>]*>([^<]+)<\/title>/i));

const titleRegex = /title:\s*"([^"]+)"/;
console.log('Metadata title match:', a.match(titleRegex));

const h1Regex = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
let match;
while ((match = h1Regex.exec(a)) !== null) {
  console.log('H1:', match[0]);
}

const btnRegex = /elementor-button-text[^\>]*>([^<]+)<\/span>/gi;
while ((match = btnRegex.exec(a)) !== null) {
  console.log('Btn:', match[1]);
}
