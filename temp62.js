const fs = require('fs');
const cssPath = 'src/app/custom-why-choose.css';
let css = fs.readFileSync(cssPath, 'utf8');

// Find the .custom-fnd-section and change background-color: #000 (or whatever it is) to background-color: transparent or inherit
// Let's first log it to be safe.
const sectionIdx = css.indexOf('.custom-fnd-section {');
if (sectionIdx !== -1) {
    const endIdx = css.indexOf('}', sectionIdx);
    const block = css.substring(sectionIdx, endIdx + 1);
    console.log("Original block:", block);
    
    // Replace background-color: #000; or background: #000;
    let newBlock = block.replace(/background-color:\s*#[0-9a-fA-F]+;?/, 'background-color: transparent;');
    newBlock = newBlock.replace(/background:\s*#[0-9a-fA-F]+;?/, 'background-color: transparent;');
    
    css = css.replace(block, newBlock);
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log("New block:", newBlock);
} else {
    console.log("Not found in CSS.");
}
