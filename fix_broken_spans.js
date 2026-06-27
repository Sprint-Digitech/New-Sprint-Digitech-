const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace all those crazy backslashes and encoded tags with a simple </span>
content = content.replace(/1100&lt;\\+\/span&gt;\+/g, '1100</span>+');
content = content.replace(/1&lt;\\+\/span&gt;M\+/g, '1</span>M+');

// Also check for the exact literal in case &lt; isn't used
content = content.replace(/1100<\\+\/span>\+/g, '1100</span>+');
content = content.replace(/1<\\+\/span>M\+/g, '1</span>M+');

// Check for literal `<\/span>` string that might be showing up on the page
content = content.replace(/1100<\\\/span>\+/g, '1100</span>+');
content = content.replace(/1<\\\/span>M\+/g, '1</span>M+');

// Let's also do a generic replace for any crazy backslashes in spans that shouldn't be there
content = content.replace(/&lt;\\+\/span&gt;/g, '</span>');

fs.writeFileSync('src/app/page.tsx', content, 'utf8');
console.log("Fixed broken spans in page.tsx.");
