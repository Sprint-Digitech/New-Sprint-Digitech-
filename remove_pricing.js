const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx";
let content = fs.readFileSync(file, "utf8");

// We search for data-id=\"322b719\" taking escaping into account
const startIdx = content.indexOf("data-id=\\\"322b719\\\"");
if (startIdx === -1) {
    console.log("data-id not found");
    process.exit(1);
}

// Go backwards to find the <div
const startIndex = content.lastIndexOf("<div", startIdx);

if (startIndex !== -1) {
    const searchString = content.substring(startIndex + 100);
    // e-parent might have escaped quotes
    const regex = /<div class=\\\"elementor-element elementor-element-[a-z0-9]+ e-[a-z\-]+ e-con-(boxed|full) e-con e-parent\\\"/g;
    
    let match;
    let nextIndex = -1;
    if ((match = regex.exec(searchString)) !== null) {
        nextIndex = startIndex + 100 + match.index;
    }
    
    if (nextIndex !== -1) {
        console.log("Removing from", startIndex, "to", nextIndex);
        const removed = content.substring(startIndex, nextIndex);
        console.log("Extracted snippet length:", removed.length);
        
        if (removed.includes("Pricing")) {
            content = content.substring(0, startIndex) + content.substring(nextIndex);
            fs.writeFileSync(file, content);
            console.log("Pricing section removed successfully!");
        } else {
            console.log("The extracted section does not contain Pricing. Aborting.");
        }
    } else {
        console.log("Next section not found");
    }
} else {
    console.log("Start div not found");
}
