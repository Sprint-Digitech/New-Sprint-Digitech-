const fs = require('fs');
const execSync = require('child_process').execSync;
const content = execSync('git show HEAD:src/app/page.tsx', {encoding: 'utf8'});
const nancyIdx = content.indexOf('Nancy Jain');
console.log(content.substring(nancyIdx, nancyIdx + 2000));
