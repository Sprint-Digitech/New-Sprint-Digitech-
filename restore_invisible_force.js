const fs = require('fs');

function restoreInvisible(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add elementor-invisible to the what-we-do-image container if it's not there
    if (!content.includes('what-we-do-image at-image-animation at-animation-image-none elementor-invisible')) {
         content = content.replace(/what-we-do-image at-image-animation at-animation-image-none\s+elementor-widget/g, 'what-we-do-image at-image-animation at-animation-image-none elementor-invisible elementor-widget');
    }
    
    // Also target any generic image widgets in the What We Do section that have animations
    content = content.replace(/data-settings=\\"{\\&quot;_animation\\&quot;:\\&quot;fadeInUp\\&quot;[^\\]*\\"/g, (match) => {
        return 'class=\\"elementor-invisible\\" ' + match;
    });

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Force restored elementor-invisible in ${filePath}`);
}

restoreInvisible('src/app/page.tsx');
restoreInvisible('src/app/home-video/page.tsx');
restoreInvisible('src/app/home-image/page.tsx');
