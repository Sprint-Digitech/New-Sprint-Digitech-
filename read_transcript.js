const fs = require('fs');
const path = 'C:\\Users\\akkik\\.gemini\\antigravity-ide\\brain\\61bf7a9d-dd7f-4110-9bd0-a592024f60bd\\.system_generated\\logs\\transcript.jsonl';
if (fs.existsSync(path)) {
  const content = fs.readFileSync(path, 'utf8');
  const lines = content.trim().split('\n');
  
  // Find lines containing browser_subagent
  console.log("Searching for browser_subagent step outputs:");
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (line.includes('browser_subagent') || line.includes('inspect_testimonial')) {
      console.log(`Line ${i} (step_index: ${JSON.parse(line).step_index}):`);
      console.log(line.substring(0, 1000));
      console.log("---");
    }
  }
} else {
  console.log("Transcript not found");
}
