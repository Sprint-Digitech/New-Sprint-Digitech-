const fs = require('fs');
const path = require('path');

const file = 'src/app/about-us/page.tsx';
const filePath = path.join(__dirname, file);

if (fs.existsSync(filePath)) {
  let content = fs.readFileSync(filePath, 'utf8');

  let replaced = false;
  if (content.includes('00<\\/span>+')) {
    content = content.replace('00<\\/span>+', '100<\\/span>+');
    replaced = true;
  }
  if (content.includes('00<\\/span>M+')) {
    content = content.replace('00<\\/span>M+', '1<\\/span>M+');
    replaced = true;
  }

  if (replaced) {
    fs.writeFileSync(filePath, content);
    console.log('Successfully replaced and wrote ' + file);
  }
}
