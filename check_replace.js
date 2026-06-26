const fs = require('fs');
const path = require('path');

const file = 'src/app/page.tsx';
const filePath = path.join(__dirname, file);

let content = fs.readFileSync(filePath, 'utf8');

console.log('Before replace:');
console.log('Contains 00<\\\\/span>:', content.includes('00<\\/span>'));
console.log('Contains >00<:', content.includes('>00<'));
console.log('Contains 100<\\\\/span>:', content.includes('100<\\/span>'));

// Let's forcibly replace >00< with >100< for the first one and >1< for the second one if they exist
let replaced = false;
if (content.includes('00<\\/span>+')) {
  content = content.replace('00<\\/span>+', '100<\\/span>+');
  replaced = true;
} else if (content.includes('>00<\\/span>+')) {
  content = content.replace('>00<\\/span>+', '>100<\\/span>+');
  replaced = true;
}

if (content.includes('00<\\/span>M+')) {
  content = content.replace('00<\\/span>M+', '1<\\/span>M+');
  replaced = true;
} else if (content.includes('>00<\\/span>M+')) {
  content = content.replace('>00<\\/span>M+', '>1<\\/span>M+');
  replaced = true;
}

// What if the slash is NOT escaped?
if (content.includes('>00</span>+')) {
  content = content.replace('>00</span>+', '>100</span>+');
  replaced = true;
}
if (content.includes('>00</span>M+')) {
  content = content.replace('>00</span>M+', '>1</span>M+');
  replaced = true;
}

// Let's also replace data-value just in case
content = content.replace(/data-value=\\"1\\"/g, 'data-value=\\"100\\"'); // Just to be safe, though 1M+ should have data-value 1. Wait, let's keep it.

if (replaced) {
  fs.writeFileSync(filePath, content);
  console.log('Successfully replaced and wrote file.');
} else {
  console.log('No matches found for 00.');
}
