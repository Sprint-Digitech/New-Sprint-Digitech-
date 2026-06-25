const fs = require('fs');

function restoreInvisible(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Clean up any double spaces that might exist
    content = content.replace(/at-animation-image-none\s+elementor-widget/g, 'at-animation-image-none elementor-invisible elementor-widget');
    
    // Just in case, match the other elements that might need it
    content = content.replace(/data-settings=\\"{\\&quot;_animation\\&quot;:\\&quot;fadeInUp\\&quot;/g, 'class=\\"elementor-invisible\\" data-settings=\\"{\\&quot;_animation\\&quot;:\\&quot;fadeInUp\\&quot;');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Restored elementor-invisible in ${filePath}`);
}

restoreInvisible('src/app/page.tsx');
restoreInvisible('src/app/home-video/page.tsx');
restoreInvisible('src/app/home-image/page.tsx');
