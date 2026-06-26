const fs = require('fs');
const path = require('path');

const files = [
  'src/app/page.tsx',
  'src/app/about-us/page.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.log(file + ' not found');
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/Projects/g, 'Happy Clients');
  content = content.replace(/Ad Spent/g, 'Revenue Driven');

  fs.writeFileSync(filePath, content);
  console.log('Fixed labels in ' + file);
});
