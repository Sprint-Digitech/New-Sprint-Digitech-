const fs = require('fs');

function addSuppressWarning(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add suppressHydrationWarning to the main div
    content = content.replace(/<div dangerouslySetInnerHTML/g, '<div suppressHydrationWarning={true} dangerouslySetInnerHTML');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Added suppressHydrationWarning to ${filePath}`);
}

addSuppressWarning('src/app/page.tsx');
addSuppressWarning('src/app/home-video/page.tsx');
addSuppressWarning('src/app/home-image/page.tsx');
