const fs = require('fs');
const content = fs.readFileSync('src/app/services/page_head.tsx', 'utf8');

// See if it has "What We Do"
const idx = content.indexOf('What We Do');
if (idx !== -1) {
    console.log('Found What We Do in HEAD.');
    
    // Check if it has different services
    const services = ['Search Optimization', 'Keyword Research', 'Technical SEO Audits', 'SEO Analytics', 'Content Marketing', 'Graphic Design', 'Social Media Marketing', 'Website Design'];
    for (let s of services) {
        if (content.includes(s)) {
            console.log(`Contains service: ${s}`);
        }
    }
} else {
    console.log('What We Do not found in HEAD.');
}
