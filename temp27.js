const fs = require('fs');
const content = fs.readFileSync('full_audit_doc.txt', 'utf8');

// The home page section might be under "Home Page"
const homeIdx = content.indexOf('Home Page');
if (homeIdx !== -1) {
    const endIdx = content.indexOf('2. About Us Page', homeIdx);
    if (endIdx !== -1) {
        console.log(content.substring(homeIdx, endIdx));
    } else {
        console.log(content.substring(homeIdx, homeIdx + 5000));
    }
}
