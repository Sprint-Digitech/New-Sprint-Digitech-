const fs = require('fs');

function processPage(filePath) {
  let p = fs.readFileSync(filePath, 'utf8');

  // Change all scripts at the bottom to type="text/plain" so React doesn't execute them
  p = p.replace(/<script\s+([^>]*)>/g, (match, attrs) => {
    // If it's already managed or we don't want to touch it, skip. But we want all scripts in the file.
    // Actually, we only want to change the scripts in the JSX.
    if (attrs.includes('data-managed')) return match;
    
    let newAttrs = attrs.replace(/type="[^"]*"/, ''); // Remove existing type
    return `<script type="text/plain" data-managed="true" ${newAttrs}>`;
  });

  fs.writeFileSync(filePath, p);
  console.log('Fixed scripts in ' + filePath);
}

processPage('src/app/home-video/page.tsx');
