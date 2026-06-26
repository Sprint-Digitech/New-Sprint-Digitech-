const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace the carousel logos back to original WordPress theme paths
content = content.replace(/src=\\"\/clients\/unacademy\.png\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-1.svg\\"');
content = content.replace(/src=\\"\/clients\/chauhan\.png\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-2.svg\\"');
content = content.replace(/src=\\"\/clients\/limitless\.png\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-3.svg\\"');
content = content.replace(/src=\\"\/clients\/javitri\.png\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-4.svg\\"');
content = content.replace(/src=\\"\/clients\/kalaakriti\.png\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-5.svg\\"');

// Also catch any .svg references if they still exist from earlier
content = content.replace(/src=\\"\/clients\/unacademy\.svg\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-1.svg\\"');
content = content.replace(/src=\\"\/clients\/chauhan\.svg\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-2.svg\\"');
content = content.replace(/src=\\"\/clients\/limitless\.svg\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-3.svg\\"');
content = content.replace(/src=\\"\/clients\/javitri\.svg\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-4.svg\\"');
content = content.replace(/src=\\"\/clients\/kalaakriti\.svg\\"/g, 'src=\\"/wp-content/uploads/2025/08/company-logo-5.svg\\"');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Restored carousel to original company-logo files.');
