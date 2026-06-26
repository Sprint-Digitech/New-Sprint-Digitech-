const fs = require('fs');
const path = 'C:\\Users\\akkik\\.gemini\\antigravity-ide\\brain\\61bf7a9d-dd7f-4110-9bd0-a592024f60bd\\.system_generated\\logs\\transcript_full.jsonl';
if (fs.existsSync(path)) {
  const content = fs.readFileSync(path, 'utf8');
  const lines = content.trim().split('\n');
  
  // Find step 985
  for (let i = 0; i < lines.length; i++) {
    const obj = JSON.parse(lines[i]);
    if (obj.step_index === 985) {
      console.log(`Step 985 Content:`);
      console.log(obj.content);
      break;
    }
  }
} else {
  console.log("transcript_full.jsonl not found");
}
