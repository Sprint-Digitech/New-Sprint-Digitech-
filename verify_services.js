const fs = require('fs');
const crypto = require('crypto');
const dirs = ['website-design', 'ui-ux-design', 'graphic-design', 'performance-marketing', 'paid-advertising', 'content-marketing', 'social-media-marketing', 'search-optimization'];

const hashes = {};
for (const dir of dirs) {
    const path = `src/app/services/${dir}/page.tsx`;
    if (fs.existsSync(path)) {
        const content = fs.readFileSync(path, 'utf8');
        const hash = crypto.createHash('md5').update(content).digest('hex');
        hashes[dir] = hash;
    } else {
        hashes[dir] = 'MISSING';
    }
}
console.log(hashes);
