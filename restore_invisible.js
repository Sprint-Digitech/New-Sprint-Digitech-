const fs = require('fs');

function restoreInvisible(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Restore elementor-invisible where I deleted it
    content = content.replace(/at-animation-image-none  elementor-widget/g, 'at-animation-image-none elementor-invisible elementor-widget');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Restored elementor-invisible in ${filePath}`);
}

restoreInvisible('src/app/page.tsx');
restoreInvisible('src/app/home-video/page.tsx');
restoreInvisible('src/app/home-image/page.tsx');
