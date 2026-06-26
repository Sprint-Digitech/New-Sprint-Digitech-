const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/akkik/.gemini/antigravity-ide/brain/61bf7a9d-dd7f-4110-9bd0-a592024f60bd';
const destDir = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/public/projects';
if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
}

// Read directory to find the generated images
const files = fs.readdirSync(srcDir);
const img1 = files.find(f => f.startsWith('project_1_marketing_') && f.endsWith('.png'));
const img2 = files.find(f => f.startsWith('project_2_paidads_') && f.endsWith('.png'));
const img3 = files.find(f => f.startsWith('project_3_seo_') && f.endsWith('.png'));
const img4 = files.find(f => f.startsWith('project_4_website_') && f.endsWith('.png'));

fs.copyFileSync(path.join(srcDir, img1), path.join(destDir, 'project-1.png'));
fs.copyFileSync(path.join(srcDir, img2), path.join(destDir, 'project-2.png'));
fs.copyFileSync(path.join(srcDir, img3), path.join(destDir, 'project-3.png'));
fs.copyFileSync(path.join(srcDir, img4), path.join(destDir, 'project-4.png'));
console.log('Images copied to public/projects');

// Update page.tsx
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace the portfolio image URLs
content = content.replace(/\/wp-content\/uploads\/2025\/08\/project-1\.jpg/g, '/projects/project-1.png');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/project-2\.jpg/g, '/projects/project-2.png');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/project-3\.jpg/g, '/projects/project-3.png');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/project-4\.jpg/g, '/projects/project-4.png');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Updated page.tsx with new portfolio images');
