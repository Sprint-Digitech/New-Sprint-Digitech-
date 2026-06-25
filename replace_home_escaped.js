const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // The whole page is a string literal, so double quotes are escaped as \\"
    
    // Header Home
    let idx = 0;
    while(true) {
        // ekit-menu-dropdown-toggle\">Home
        idx = content.indexOf('ekit-menu-dropdown-toggle\\">Home<i');
        if (idx === -1) break;

        let startLi = content.lastIndexOf('<li ', idx);
        let ulEnd = content.indexOf('</ul>', idx);
        if (ulEnd !== -1) {
            let endLi = content.indexOf('</li>', ulEnd);
            if (startLi !== -1 && endLi !== -1) {
                // We need to keep the escaped quotes in the replacement!
                const newLi = '<li class=\\"menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content\\" data-vertical-menu=\\"750px\\"><a href=\\"/home-video\\" class=\\"ekit-menu-nav-link\\">Home Video</a></li>';
                content = content.substring(0, startLi) + newLi + content.substring(endLi + 5);
                modified = true;
                idx = startLi + newLi.length; 
            } else {
                idx += 30; 
            }
        } else {
            idx += 30;
        }
    }

    // Footer Home
    let footerIdx = 0;
    while(true) {
        footerIdx = content.indexOf('>Home</a>', footerIdx);
        if (footerIdx === -1) break;

        let startLi = content.lastIndexOf('<li ', footerIdx);
        let endLi = content.indexOf('</li>', footerIdx);
        if (startLi !== -1 && endLi !== -1 && footerIdx > startLi && footerIdx < endLi) {
            let chunk = content.substring(startLi, endLi);
            if (chunk.includes('href=\\"/\\"')) {
                const newLi = '<li class=\\"menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content\\" data-vertical-menu=\\"750px\\"><a href=\\"/home-video\\" class=\\"ekit-menu-nav-link\\">Home Video</a></li>';
                content = content.substring(0, startLi) + newLi + content.substring(endLi + 5);
                modified = true;
                footerIdx = startLi + newLi.length;
            } else {
                footerIdx += 9;
            }
        } else {
            footerIdx += 9;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
    }
}

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'src', 'app'));
for (const file of files) {
    processFile(file);
}
console.log("Done fixing Home links with escaped quotes.");
