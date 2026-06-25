const fs = require('fs');
const path = require('path');

const itemsToDeleteSimple = [
    '>Projects</a>',
    '>Project Details</a>',
    '>Our Team</a>',
    '>Team Details</a>',
    '>Pricing Plan</a>',
    '>Image  Gallery</a>',
    '>Video  Gallery</a>',
    '>FAQs</a>'
];

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Delete simple items
    for (const item of itemsToDeleteSimple) {
        while (true) {
            let index = content.indexOf(item);
            if (index === -1) break;
            let start = content.lastIndexOf('<li', index);
            let end = content.indexOf('</li>', index) + 5;
            if (start !== -1 && end !== -1) {
                content = content.substring(0, start) + content.substring(end);
                modified = true;
            } else {
                break;
            }
        }
    }

    // Delete Header Layouts (menu-item-6482)
    // It looks like: <li id=\"menu-item-6482\" ...> ... </ul>\n\t</li>
    while (true) {
        let start = content.indexOf('<li id=\\"menu-item-6482\\"');
        if (start === -1) {
            start = content.indexOf('<li id="menu-item-6482"');
        }
        if (start !== -1) {
            let ulEnd = content.indexOf('</ul>', start);
            if (ulEnd !== -1) {
                let liEnd = content.indexOf('</li>', ulEnd) + 5;
                if (liEnd !== -1) {
                    content = content.substring(0, start) + content.substring(liEnd);
                    modified = true;
                } else {
                    break;
                }
            } else {
                break;
            }
        } else {
            break;
        }
    }

    // Delete Footer Layouts (menu-item-6674)
    while (true) {
        let start = content.indexOf('<li id=\\"menu-item-6674\\"');
        if (start === -1) {
            start = content.indexOf('<li id="menu-item-6674"');
        }
        if (start !== -1) {
            let ulEnd = content.indexOf('</ul>', start);
            if (ulEnd !== -1) {
                let liEnd = content.indexOf('</li>', ulEnd) + 5;
                if (liEnd !== -1) {
                    content = content.substring(0, start) + content.substring(liEnd);
                    modified = true;
                } else {
                    break;
                }
            } else {
                break;
            }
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
