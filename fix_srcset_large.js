const fs = require('fs');

function processFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    let startIdx = content.indexOf('Our proven SEO approach');
    if (startIdx === -1) {
        startIdx = content.indexOf('what-we-do-image');
        if (startIdx !== -1) {
            startIdx -= 500; 
        }
    }
    
    if (startIdx !== -1) {
        let endIdx = startIdx + 25000; 
        if (endIdx > content.length) endIdx = content.length;
        
        let sectionStr = content.substring(startIdx, endIdx);
        
        // Remove elementor-invisible again just in case
        sectionStr = sectionStr.replace(/elementor-invisible/g, '');
        
        // Remove srcset and sizes attribute (handling escaped quotes)
        sectionStr = sectionStr.replace(/srcset=\\"[^"]*?\\"/g, '');
        sectionStr = sectionStr.replace(/srcset="[^"]*?"/g, '');
        sectionStr = sectionStr.replace(/sizes=\\"[^"]*?\\"/g, '');
        sectionStr = sectionStr.replace(/sizes="[^"]*?"/g, '');

        content = content.substring(0, startIdx) + sectionStr + content.substring(endIdx);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Fixed escaped srcset in What We Do section (25000 bytes) in ${filePath}`);
    }
}

processFile('src/app/page.tsx');
processFile('src/app/home-video/page.tsx');
processFile('src/app/home-image/page.tsx');
