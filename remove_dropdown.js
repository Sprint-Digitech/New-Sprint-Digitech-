const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Remove Home - Main
    while (true) {
        let mainIndex = content.indexOf('Home – Main');
        if (mainIndex === -1) break;
        let start = content.lastIndexOf('<li', mainIndex);
        let end = content.indexOf('</li>', mainIndex) + 5;
        if (start !== -1 && end !== -1) {
            content = content.substring(0, start) + content.substring(end);
            modified = true;
        } else {
            break;
        }
    }

    // Remove Home - Image
    while (true) {
        let imageIndex = content.indexOf('Home – Image');
        if (imageIndex === -1) break;
        let start = content.lastIndexOf('<li', imageIndex);
        let end = content.indexOf('</li>', imageIndex) + 5;
        if (start !== -1 && end !== -1) {
            content = content.substring(0, start) + content.substring(end);
            modified = true;
        } else {
            break;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated', filePath);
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

console.log("Finished updating files.");
