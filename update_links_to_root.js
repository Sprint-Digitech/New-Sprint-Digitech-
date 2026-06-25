const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Both normal and escaped versions
    const search1 = '<a href="/home-video" class="ekit-menu-nav-link">Home Video</a>';
    const replace1 = '<a href="/" class="ekit-menu-nav-link">Home Video</a>';

    const search2 = '<a href=\\"/home-video\\" class=\\"ekit-menu-nav-link\\">Home Video</a>';
    const replace2 = '<a href=\\"/\\" class=\\"ekit-menu-nav-link\\">Home Video</a>';

    if (content.includes(search1)) {
        content = content.split(search1).join(replace1);
        modified = true;
    }
    
    if (content.includes(search2)) {
        content = content.split(search2).join(replace2);
        modified = true;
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
console.log("Done updating links to point to /");
