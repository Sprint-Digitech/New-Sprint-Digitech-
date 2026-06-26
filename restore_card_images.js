const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace the portfolio images back to the previously generated AI images (/projects/project-1.png)
// We match the img tag specifically for the portfolio cards by looking at the class
content = content.replace(/src=\\"\/clients\/unacademy\.png\\" class=\\"attachment-post-thumbnail/g, 'src=\\"/projects/project-1.png\\" class=\\"attachment-post-thumbnail');
content = content.replace(/src=\\"\/clients\/chauhan\.png\\" class=\\"attachment-post-thumbnail/g, 'src=\\"/projects/project-2.png\\" class=\\"attachment-post-thumbnail');
content = content.replace(/src=\\"\/clients\/limitless\.png\\" class=\\"attachment-post-thumbnail/g, 'src=\\"/projects/project-3.png\\" class=\\"attachment-post-thumbnail');
content = content.replace(/src=\\"\/clients\/kalaakriti\.png\\" class=\\"attachment-post-thumbnail/g, 'src=\\"/projects/project-4.png\\" class=\\"attachment-post-thumbnail');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Restored portfolio images to the AI generated projects images');
