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

function extractJSString(str, startPos) {
  const quote = str[startPos];
  let currentPos = startPos + 1;
  while (currentPos < str.length) {
    const char = str[currentPos];
    if (char === '\\') {
      currentPos += 2;
    } else if (char === quote) {
      return {
        quote: quote,
        body: str.substring(startPos + 1, currentPos),
        endPos: currentPos
      };
    } else {
      currentPos++;
    }
  }
  return null;
}

// Find all script tags in JSX
// We can find them by looking for "<script " and matching up to "/>"
let pos = 0;
let htmlScripts = [];

while (true) {
  pos = originalScriptsBlock.indexOf('<script', pos);
  if (pos === -1) break;
  
  const closingIdx = originalScriptsBlock.indexOf('/>', pos);
  if (closingIdx === -1) break;
  
  const scriptTagContent = originalScriptsBlock.substring(pos, closingIdx + 2);
  
  // Extract attributes using simple match
  const srcMatch = scriptTagContent.match(/src="([^"]+)"/);
  const idMatch = scriptTagContent.match(/id="([^"]+)"/);
  
  let rawScript = '<script type="text/plain" data-managed="true"';
  if (idMatch) {
    rawScript += ` id="${idMatch[1]}"`;
  }
  
  if (srcMatch) {
    rawScript += ` src="${srcMatch[1]}"`;
    rawScript += '></script>';
  } else {
    // Find dangerouslySetInnerHTML
    const htmlKey = '__html:';
    const htmlKeyIdx = scriptTagContent.indexOf(htmlKey);
    if (htmlKeyIdx !== -1) {
      // Find the quote character after __html:
      let quoteIdx = htmlKeyIdx + htmlKey.length;
      while (quoteIdx < scriptTagContent.length && !['"', "'", '`'].includes(scriptTagContent[quoteIdx])) {
        quoteIdx++;
      }
      
      if (quoteIdx < scriptTagContent.length) {
        const parsedStr = extractJSString(scriptTagContent, quoteIdx);
        if (parsedStr) {
          rawScript += '>';
          
          // Evaluate the JSX string literal
          const literal = parsedStr.quote + parsedStr.body.replace(/\n/g, '\\n').replace(/\r/g, '\\r') + parsedStr.quote;
          let evaluatedCode = '';
          try {
            evaluatedCode = new Function('return ' + literal)();
          } catch (e) {
            console.error("Failed to evaluate string literal:", literal);
            console.error(e);
            evaluatedCode = parsedStr.body;
          }
          
          rawScript += evaluatedCode;
          rawScript += '</script>';
        } else {
          console.error("Failed to parse string literal after __html:");
          rawScript += '></script>';
        }
      } else {
        rawScript += '></script>';
      }
    } else {
      rawScript += '></script>';
    }
  }
  
  htmlScripts.push(rawScript);
  pos = closingIdx + 2;
}

console.log(`Extracted ${htmlScripts.length} script tags.`);

const combinedHtml = htmlScripts.join('\n');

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
console.log("Successfully converted JSX script tags using scanner!");
