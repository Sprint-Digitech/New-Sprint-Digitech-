const fs = require('fs');
const path = require('path');

const file = 'src/app/page.tsx';
const filePath = path.join(__dirname, file);
if (fs.existsSync(filePath)) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace <span class=\"number-percentage\" data-value=\"1\" data-animation-duration=\"3500\">00<\/span>M+
  // with \$<span ... for Ad Spent
  
  // We can just find the Ad Spent section and add $ if it's missing.
  content = content.replace(/<span class=\\"skill-title\\">Ad Spent<\\\/span>[\s\S]*?<span class=\\"number-percentage-wraper\\">\s*<span/g, function(match) {
    return match.replace(/<span$/, '$<span');
  });

  fs.writeFileSync(filePath, content);
  console.log('Updated ' + file + ' Ad Spent prefix');
}
