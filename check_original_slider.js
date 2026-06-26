const fs = require('fs');
const execSync = require('child_process').execSync;
const content = execSync('git show HEAD:src/app/page.tsx', {encoding: 'utf8'});
const simranIdx = content.indexOf('Devender Jain');
console.log(content.substring(Math.max(0, simranIdx - 3000), simranIdx + 3000));
