const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('<script type="text/plain" data-managed="true"');
const endIdx = content.lastIndexOf('<RunScripts />');

if (startIdx === -1 || endIdx === -1) {
  console.error("Could not find script block bounds. Please run git checkout first.");
  process.exit(1);
}

const originalScriptsBlock = content.substring(startIdx, endIdx);

// Match all JSX script tags
const scriptRegex = /<script\s+type="text\/plain"\s+data-managed="true"([\s\S]*?)\/>/g;
let match;
let htmlScripts = [];

while ((match = scriptRegex.exec(originalScriptsBlock)) !== null) {
  const attrsStr = match[1];
  
  // Extract attributes: id, src, dangerouslySetInnerHTML
  const srcMatch = attrsStr.match(/src="([^"]+)"/);
  const idMatch = attrsStr.match(/id="([^"]+)"/);
  
  // Match dangerouslySetInnerHTML={{ __html: <quote><content><quote> }}
  const dangerouslyMatch = attrsStr.match(/dangerouslySetInnerHTML=\{\{\s*__html:\s*(["'`])([\s\S]*?)\1\s*\}\}/);

  let rawScript = '<script type="text/plain" data-managed="true"';
  
  if (idMatch) {
    rawScript += ` id="${idMatch[1]}"`;
  }
  
  if (srcMatch) {
    rawScript += ` src="${srcMatch[1]}"`;
    rawScript += '></script>';
  } else if (dangerouslyMatch) {
    rawScript += '>';
    
    // Evaluate the JSX string literal to get its actual string value
    const quote = dangerouslyMatch[1];
    const stringBody = dangerouslyMatch[2];
    const literal = quote + stringBody.replace(/\n/g, '\\n').replace(/\r/g, '\\r') + quote;
    
    let evaluatedCode = '';
    try {
      evaluatedCode = new Function('return ' + literal)();
    } catch (e) {
      console.error(`Failed to evaluate string literal: ${literal}`);
      console.error(e);
      // Fallback
      evaluatedCode = stringBody;
    }
    
    rawScript += evaluatedCode;
    rawScript += '</script>';
  } else {
    rawScript += '></script>';
  }
  
  htmlScripts.push(rawScript);
}

console.log(`Extracted ${htmlScripts.length} script tags.`);

const combinedHtml = htmlScripts.join('\n');

// Escape characters for JSX template literal
const escapedHtml = combinedHtml
  .replace(/\\/g, '\\\\')
  .replace(/`/g, '\\`')
  .replace(/\${/g, '\\${');

const replacementJSX = `
      <div style={{ display: 'none' }} dangerouslySetInnerHTML={{ __html: \`
${escapedHtml}
      \` }} />
      `;

const newContent = content.substring(0, startIdx) + replacementJSX + content.substring(endIdx);
fs.writeFileSync(filePath, newContent);
console.log("Successfully converted JSX script tags using evaluated values!");
