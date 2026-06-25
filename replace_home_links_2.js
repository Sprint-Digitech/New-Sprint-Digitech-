const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Header Home Dropdown
    // Replace: <li ...> ... ekit-menu-dropdown-toggle">Home ... </ul>\n</li>
    // with: <li class="menu-item nav-item elementskit-mobile-builder-content"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>
    
    // We can use a regex to match the outer <li> that contains the "Home" dropdown
    // <li[^>]*>[\s\S]*?ekit-menu-dropdown-toggle">Home[\s\S]*?</ul>[\s\S]*?</li>
    
    const headerRegex = /<li[^>]*id="menu-item-94"[^>]*>[\s\S]*?ekit-menu-dropdown-toggle">Home[\s\S]*?<\/ul>[\s\S]*?<\/li>/g;
    
    if (headerRegex.test(content)) {
        content = content.replace(headerRegex, '<li class="menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>');
        modified = true;
    }

    // Since menu-item-94 might not be the ID for all, let's also try a more generic one if menu-item-94 wasn't found
    const headerRegexGeneric = /<li[^>]*>[\s\S]*?ekit-menu-dropdown-toggle">Home<i[^>]*>[\s\S]*?<\/ul>\s*<\/li>/g;
    // Wait, regex with [\s\S]*? can be dangerous and match too much if not careful.
    // Let's do string manipulation carefully for the generic case
    let idx = 0;
    while(true) {
        idx = content.indexOf('ekit-menu-dropdown-toggle">Home<i');
        if (idx === -1) break;

        let startLi = content.lastIndexOf('<li ', idx);
        let ulEnd = content.indexOf('</ul>', idx);
        if (ulEnd !== -1) {
            let endLi = content.indexOf('</li>', ulEnd);
            if (startLi !== -1 && endLi !== -1) {
                const newLi = '<li class="menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>';
                content = content.substring(0, startLi) + newLi + content.substring(endLi + 5);
                modified = true;
                idx = startLi + newLi.length; // move past the new block
            } else {
                idx += 30; // move past to avoid infinite loop
            }
        } else {
            idx += 30;
        }
    }

    // Footer
    let footerIdx = 0;
    while(true) {
        footerIdx = content.indexOf('>Home</a>', footerIdx);
        if (footerIdx === -1) break;

        let startLi = content.lastIndexOf('<li ', footerIdx);
        let endLi = content.indexOf('</li>', footerIdx);
        if (startLi !== -1 && endLi !== -1 && footerIdx > startLi && footerIdx < endLi) {
            let chunk = content.substring(startLi, endLi);
            if (chunk.includes('href="/"')) {
                const newLi = '<li class="menu-item menu-item-type-post_type menu-item-object-page nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>';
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
console.log("Done fixing Home links 2.");
