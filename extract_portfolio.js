const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const match = content.indexOf('Our Happy Clients');
if (match !== -1) {
  console.log(content.substring(match, match + 5000));
} else {
  console.log('Not found');
}
