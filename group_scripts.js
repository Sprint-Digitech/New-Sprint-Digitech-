const fs = require('fs');

const filePath = 'src/app/page.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('<script type="text/plain" data-managed="true"');
const endIdx = content.lastIndexOf('<RunScripts />');

if (startIdx === -1 || endIdx === -1) {
  console.error("Could not find script block bounds.");
  process.exit(1);
}

const originalScriptsBlock = content.substring(startIdx, endIdx);

// We want to extract the scripts and output a single HTML string.
// Let's parse each script tag in JSX.
// We can use a regex to match JSX script tags:
// <script type="text/plain" data-managed="true" ... />
// Note: they might have src or dangerouslySetInnerHTML.

const scriptRegex = /<script\s+type="text\/plain"\s+data-managed="true"([\s\S]*?)\/>/g;
let match;
let htmlScripts = [];

while ((match = scriptRegex.exec(originalScriptsBlock)) !== null) {
  const attrsStr = match[1];
  
  // Extract attributes: id, src, dangerouslySetInnerHTML
  const srcMatch = attrsStr.match(/src="([^"]+)"/);
  const idMatch = attrsStr.match(/id="([^"]+)"/);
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
    let scriptCode = dangerouslyMatch[2];
    
    // Unescape JavaScript string escapes if the regex match contains escaped characters
    // Since it's inside JSX, it might have escaped double quotes or newlines.
    // However, since we matched it, let's keep it as is or do basic unescaping.
    // Actually, in the JSX, we have things like:
    // var elementskit_module_parallax_url = "/wp-content/plugins/elementskit/modules/parallax/index.html";
    // Let's just output the script code.
    // If there are backslashes, we need to make sure they are preserved.
    rawScript += scriptCode;
    rawScript += '</script>';
  } else {
    // Empty script tag?
    rawScript += '></script>';
  }
  
  htmlScripts.push(rawScript);
}

console.log(`Extracted ${htmlScripts.length} script tags.`);

// Now we need to join them and construct the replacement JSX.
// In the replacement, we must escape any backticks ` in the template literal,
// and we must make sure backslashes are properly escaped.
const combinedHtml = htmlScripts.join('\n');

// Escape backticks and backslashes for the JSX template literal:
const escapedHtml = combinedHtml
  .replace(/\\/g, '\\\\')
  .replace(/`/g, '\\`')
  .replace(/\${/g, '\\${'); // Escape interpolation

const replacementJSX = `
      <div style={{ display: 'none' }} dangerouslySetInnerHTML={{ __html: \`
${escapedHtml}
      \` }} />
      `;

const newContent = content.substring(0, startIdx) + replacementJSX + content.substring(endIdx);
fs.writeFileSync(filePath, newContent);
console.log("Successfully converted JSX script tags to a single dangerouslySetInnerHTML container!");
