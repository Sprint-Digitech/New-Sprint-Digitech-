const fs = require('fs');

const targets = [
  { file: 'src/app/page.tsx', search: 'd0811e4' },
  { file: 'src/app/home-video/page.tsx', search: 'd0811e4' },
  { file: 'src/app/home-image/page.tsx', search: 'd0811e4' },
  { file: 'src/app/services/page.tsx', search: 'da03aa1' }
];

targets.forEach(t => {
  if (!fs.existsSync(t.file)) return;
  const content = fs.readFileSync(t.file, 'utf8');
  console.log(`\n=== VERIFYING ${t.file} ===`);
  const idx = content.indexOf(t.search);
  if (idx !== -1) {
    console.log(content.substring(idx - 60, idx + 350).replace(/\n/g, ' '));
  } else {
    console.log(`Could not find ${t.search} in ${t.file}`);
  }
});
