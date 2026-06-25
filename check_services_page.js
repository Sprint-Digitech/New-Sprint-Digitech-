const fs = require('fs');
const content = fs.readFileSync('src/app/services/page.tsx', 'utf8');

const terms = ['d0811e4', 'Our proven SEO approach', 'what-we-do-image', 'elementor-invisible'];
terms.forEach(term => {
  console.log(`services/page.tsx has "${term}":`, content.includes(term));
});
