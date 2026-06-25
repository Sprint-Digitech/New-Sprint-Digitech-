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
        let endIdx = startIdx + 10000; 
        if (endIdx > content.length) endIdx = content.length;
        
        let sectionStr = content.substring(startIdx, endIdx);
        
        // Remove srcset attribute (handling escaped quotes)
        let newSectionStr = sectionStr.replace(/srcset=\\"[^"]*?\\"/g, '');
        newSectionStr = newSectionStr.replace(/srcset="[^"]*?"/g, ''); // just in case
        
        // Remove sizes attribute
        newSectionStr = newSectionStr.replace(/sizes=\\"[^"]*?\\"/g, '');
        newSectionStr = newSectionStr.replace(/sizes="[^"]*?"/g, '');

        content = content.substring(0, startIdx) + newSectionStr + content.substring(endIdx);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Fixed escaped srcset in What We Do section in ${filePath}`);
    }
}

processFile('src/app/page.tsx');
processFile('src/app/home-video/page.tsx');
processFile('src/app/home-image/page.tsx');
