const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const targetClass = 'elementor-element-8abfbd3 e-flex e-con-boxed e-con e-parent';
const startIndex = content.indexOf('<div class=\\"elementor-element elementor-element-8abfbd3 e-flex e-con-boxed e-con e-parent\\"');

if (startIndex === -1) {
    console.log("Section not found");
    process.exit();
}

console.log("Start index:", startIndex);

// We need to find the matching closing </div>
let currentIndex = startIndex;
let depth = 0;
while (currentIndex < content.length) {
    let nextDivOpen = content.indexOf('<div', currentIndex);
    let nextDivClose = content.indexOf('</div>', currentIndex);

    if (nextDivOpen === -1 && nextDivClose === -1) break;

    if (nextDivOpen !== -1 && nextDivOpen < nextDivClose) {
        depth++;
        currentIndex = nextDivOpen + 4;
    } else if (nextDivClose !== -1) {
        depth--;
        currentIndex = nextDivClose + 6;
        if (depth === 0) {
            break;
        }
    } else {
        break;
    }
}

console.log("End index:", currentIndex);

if (depth === 0) {
    console.log("Found closing div! Length of section:", currentIndex - startIndex);
    
    // Perform replacement
    const before = content.substring(0, startIndex);
    const after = content.substring(currentIndex);
    const newContent = before + after;
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log("Deleted section successfully!");
} else {
    console.log("Could not find matching div, depth:", depth);
}
