const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find the string inside dangerouslySetInnerHTML
const match = content.match(/dangerouslySetInnerHTML=\{\{\s*__html:\s*(["'`])([\s\S]*?)\1\s*\}\}/);

if (match) {
    let htmlContent = match[2];
    
    // Replace JS string escapes
    htmlContent = htmlContent.replace(/\\n/g, '\n');
    htmlContent = htmlContent.replace(/\\t/g, '\t');
    htmlContent = htmlContent.replace(/\\"/g, '"');
    htmlContent = htmlContent.replace(/\\\\/g, '\\');
    
    fs.writeFileSync('page_html.html', htmlContent);
    console.log("HTML extracted to page_html.html");
} else {
    console.log("No dangerouslySetInnerHTML found");
}
