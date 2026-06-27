const fs = require('fs');
fs.copyFileSync('src/app/services/page.tsx', 'src/app/services/page.tsx.bak');
const child_process = require('child_process');
child_process.execSync('git show HEAD:src/app/services/page.tsx > src/app/services/page_head.tsx');
