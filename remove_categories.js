const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// The category block looks like this:
// <div class="awaiken-portfolio-grid-item__categories">\n\t\t\t\t\t\t\t\t<a href="/project-category/enterprise"><span class="awaiken-portfolio-grid-item__categories__category">Marketing</span></a>\t\t\t\t\t\t\t</div>

content = content.replace(/<div class=\\"awaiken-portfolio-grid-item__categories\\">[\s\S]*?<\/div>/g, '');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Removed categories from portfolio cards');
