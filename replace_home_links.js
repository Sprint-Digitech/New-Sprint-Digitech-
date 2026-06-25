const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Header Home Dropdown
    while(true) {
        let idx = content.indexOf('ekit-menu-nav-link ekit-menu-dropdown-toggle">Home');
        if (idx === -1) break;

        let startLi = content.lastIndexOf('<li ', idx);
        let ulEnd = content.indexOf('</ul>', idx);
        let endLi = content.indexOf('</li>', ulEnd) + 5;

        if (startLi !== -1 && endLi !== -1) {
            // Replace with a simple Home Video link
            const newLi = '<li class="menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>';
            content = content.substring(0, startLi) + newLi + content.substring(endLi);
            modified = true;
        } else {
            break;
        }
    }

    // Footer Home Link
    while(true) {
        // Look for footer link
        let footerIdx = content.indexOf('class="ekit-menu-nav-link">Home<');
        if (footerIdx === -1) {
            footerIdx = content.indexOf('class="ekit-menu-nav-link active">Home<');
        }
        
        if (footerIdx === -1) break;

        let startLi = content.lastIndexOf('<li ', footerIdx);
        let endLi = content.indexOf('</li>', footerIdx) + 5;

        // Check if it's the right one
        let chunk = content.substring(startLi, endLi);
        if (chunk.includes('href="/"')) {
            const newLi = '<li class="menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>';
            content = content.substring(0, startLi) + newLi + content.substring(endLi);
            modified = true;
        } else {
            // Force loop to break if we find a match but it doesn't have href="/"
            // Wait, this could infinite loop if we don't replace.
            content = content.substring(0, footerIdx) + 'class="ekit-menu-nav-link">Home_TEMP<' + content.substring(footerIdx + 32);
        }
    }

    // Restore TEMP
    content = content.replace(/Home_TEMP/g, 'Home');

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
console.log("Done fixing Home links.");
