const fs = require('fs');
const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const targetClass = 'elementor-element-5828680';
let idx = content.indexOf(targetClass);

if (idx === -1) {
  console.log("Could not find the target class");
  process.exit(1);
}

// Walk back to find the starting <div
let startIdx = content.lastIndexOf('<div', idx);

if (startIdx === -1) {
  console.log("Could not find start div");
  process.exit(1);
}

// Now find the closing div
let openDivs = 0;
let i = startIdx;
let endIdx = -1;

while (i < content.length) {
    if (content.startsWith('<div', i)) {
        openDivs++;
        i += 4;
    } else if (content.startsWith('</div', i)) {
        openDivs--;
        if (openDivs === 0) {
            endIdx = i + 6;
            break;
        }
        i += 5;
    } else {
        i++;
    }
}

if (endIdx !== -1) {
    const sectionContent = content.substring(startIdx, endIdx);
    console.log('Found container, length:', sectionContent.length);
    console.log('Starts with:', sectionContent.substring(0, 100));
    console.log('Ends with:', sectionContent.substring(sectionContent.length - 100));
    
    if (sectionContent.includes('Our Services')) {
        const newContent = content.substring(0, startIdx) + content.substring(endIdx);
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log('Successfully removed the Our Services section!');
    } else {
        console.log('This container does not contain Our Services. aborting.');
    }
} else {
    console.log('Could not find closing div');
}
