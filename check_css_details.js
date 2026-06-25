const fs = require('fs');

const cssFiles = [
  'public/wp-content/uploads/elementor/css/post-1485ac.css',
  'public/wp-content/uploads/elementor/css/post-7308211e.css',
  'public/wp-content/uploads/elementor/css/post-7309c350.css'
];

cssFiles.forEach(file => {
  if (!fs.existsSync(file)) return;
  const content = fs.readFileSync(file, 'utf8');
  console.log(`=== ${file} ===`);
  
  // Find d0811e4 context
  let idx = 0;
  while ((idx = content.indexOf('d0811e4', idx)) !== -1) {
    console.log(`Match d0811e4: "${content.substring(idx - 50, idx + 350).replace(/\n/g, ' ')}"`);
    idx += 7;
  }
});
