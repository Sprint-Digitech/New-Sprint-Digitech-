const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // The block we are looking for
    const searchString1 = '<li id="menu-item-94" class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-94 nav-item elementskit-dropdown-has relative_position elementskit-dropdown-menu-default_width elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="#" class="ekit-menu-nav-link ekit-menu-dropdown-toggle">Home<i aria-hidden="true" class="icon icon-down-arrow1 elementskit-submenu-indicator"></i></a>\n<ul class="elementskit-dropdown elementskit-submenu-panel">\n\t<li id="menu-item-7379" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-7379 nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class=" dropdown-item">Home – Video</a></li></ul>\n</li>';
    
    // There might be slight variations in spacing
    // Let's use a regex or string manipulation
    const startIdx = content.indexOf('<li id="menu-item-94"');
    if (startIdx !== -1) {
        // Ensure it is the Home menu item
        const endIdx = content.indexOf('</li>\n<li id="menu-item-6049"', startIdx); // Until About Us
        if (endIdx !== -1) {
            const block = content.substring(startIdx, endIdx + 5);
            if (block.includes('Home') && block.includes('home-video')) {
                // Replace with Home Video
                const newBlock = '<li id="menu-item-7379" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-7379 nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>\n';
                content = content.substring(0, startIdx) + newBlock + content.substring(endIdx + 6); // +6 to skip \n
                modified = true;
            }
        }
    }

    // Replace footer link "Home" to "Home Video" pointing to /home-video
    // The footer link usually has href="/" and says "Home"
    const footerHomeStart = content.indexOf('<li id="menu-item-134"');
    if (footerHomeStart !== -1) {
        const footerHomeEnd = content.indexOf('</li>', footerHomeStart);
        if (footerHomeEnd !== -1) {
            const footerBlock = content.substring(footerHomeStart, footerHomeEnd + 5);
            if (footerBlock.includes('>Home<')) {
                const newFooterBlock = '<li id="menu-item-134" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-134 nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/home-video" class="ekit-menu-nav-link">Home Video</a></li>';
                content = content.substring(0, footerHomeStart) + newFooterBlock + content.substring(footerHomeEnd + 5);
                modified = true;
            }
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
console.log("Done updating menu links.");
