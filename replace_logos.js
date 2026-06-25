const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Normal version
    const search1 = '/wp-content/uploads/2025/08/logo.svg';
    const replace1 = '/sprintdigitech-logo.png';

    // Escaped version
    const search2 = '\\/wp-content\\/uploads\\/2025\\/08\\/logo.svg';
    const replace2 = '\\/sprintdigitech-logo.png';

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
            if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.js') || file.endsWith('.jsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'src', 'app'));
files.push(path.join(__dirname, 'src', 'components', 'RunScripts.tsx'));
// you may want to add other directories if needed.

for (const file of files) {
    if (fs.existsSync(file)) {
        processFile(file);
    }
}
console.log("Done updating logos");
