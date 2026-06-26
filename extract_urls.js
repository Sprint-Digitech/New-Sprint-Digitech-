const fs = require('fs');
const txt = fs.readFileSync('C:/Users/akkik/.gemini/antigravity-ide/brain/61bf7a9d-dd7f-4110-9bd0-a592024f60bd/.system_generated/tasks/task-2488.log', 'utf8');
const m = txt.match(/https:\/\/sprintdigitech\.com\/[^\s\\"']+/gi);
console.log(m ? [...new Set(m)].join('\n') : 'none');
