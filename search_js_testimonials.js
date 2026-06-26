const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchTerms = ['Devender Jain', 'Simran Kaur', 'Rahul', 'Alexander Bennett'];

searchTerms.forEach(term => {
  let pos = 0;
  while (true) {
    pos = content.indexOf(term, pos);
    if (pos === -1) break;
    console.log(`Found "${term}" at ${pos}`);
    // Check if it's inside a script tag
    const scriptStart = content.lastIndexOf('<script', pos);
    const scriptEnd = content.indexOf('</script>', pos);
    if (scriptStart !== -1 && scriptEnd !== -1 && scriptStart < pos && pos < scriptEnd) {
      console.log(`  -> INSIDE script tag starting at ${scriptStart}`);
      console.log(content.substring(scriptStart, scriptStart + 200) + ' ... [TRUNCATED] ... ' + content.substring(scriptEnd - 100, scriptEnd + 9));
    } else {
      console.log(`  -> NOT inside script tag`);
      console.log(content.substring(pos - 100, pos + 200));
    }
    pos += term.length;
  }
});
