const fs = require('fs');
const path = 'C:\\Users\\akkik\\.gemini\\antigravity-ide\\brain\\61bf7a9d-dd7f-4110-9bd0-a592024f60bd\\.system_generated\\logs\\transcript_full.jsonl';
if (fs.existsSync(path)) {
  const content = fs.readFileSync(path, 'utf8');
  const lines = content.trim().split('\n');
  
  // Find step_index: 1205 or the BROWSER_SUBAGENT response
  for (let i = lines.length - 1; i >= 0; i--) {
    const obj = JSON.parse(lines[i]);
    if (obj.step_index === 1205 || obj.type === 'BROWSER_SUBAGENT') {
      console.log(`Step ${obj.step_index} (${obj.type}) Status: ${obj.status}`);
      console.log(obj.content ? obj.content.substring(0, 3000) : "No content");
      break;
    }
  }
} else {
  console.log("transcript_full.jsonl not found");
}
