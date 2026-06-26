const fs = require('fs');
const text = fs.readFileSync('full_audit_doc.txt', 'utf8');

const start = text.indexOf('12. Blog Section');
if (start !== -1) {
    const end = text.indexOf('13. ', start) !== -1 ? text.indexOf('13. ', start) : text.length;
    const blogText = text.substring(start, end);
    console.log(blogText.substring(0, 1000));
} else {
    console.log('Blog Section not found');
}
