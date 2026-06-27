const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// match inline styles with padding
const matches = content.match(/padding[^;]*?;/g) || [];
const uniquePadding = [...new Set(matches)];
console.log('Unique padding styles in page.tsx:');
console.log(uniquePadding);

// also match my injected <style> tags
const styleMatches = content.match(/padding:\s*\d+px/g) || [];
const uniqueStylePadding = [...new Set(styleMatches)];
console.log('Unique injected padding styles:');
console.log(uniqueStylePadding);
