const fs = require('fs');
const path = 'C:\\Users\\akkik\\.gemini\\antigravity-ide\\brain\\61bf7a9d-dd7f-4110-9bd0-a592024f60bd\\.system_generated\\logs\\transcript_full.jsonl';
if (fs.existsSync(path)) {
  const content = fs.readFileSync(path, 'utf8');
  const lines = content.trim().split('\n');
  
  for (let i = 0; i < lines.length; i++) {
    const obj = JSON.parse(lines[i]);
    if (obj.tool_calls && JSON.stringify(obj.tool_calls).includes('capture_browser_console_logs')) {
      console.log(`Found capture_browser_console_logs call at line ${i} (step_index: ${obj.step_index}):`);
      // Print this line and the next line (which should be the system output)
      console.log(JSON.stringify(obj, null, 2));
      if (i + 1 < lines.length) {
        console.log("NEXT LINE (SYSTEM RESPONSE):");
        console.log(JSON.stringify(JSON.parse(lines[i + 1]), null, 2));
      }
      console.log("=========================================");
    }
  }
} else {
  console.log("transcript_full.jsonl not found");
}
