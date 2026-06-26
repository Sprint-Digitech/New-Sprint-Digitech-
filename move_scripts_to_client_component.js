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

// Extract scripts list
let pos = 0;
let scriptsList = [];

while (true) {
  pos = originalScriptsBlock.indexOf('<script', pos);
  if (pos === -1) break;
  
  const closingIdx = originalScriptsBlock.indexOf('/>', pos);
  if (closingIdx === -1) break;
  
  const scriptTagContent = originalScriptsBlock.substring(pos, closingIdx + 2);
  
  const srcMatch = scriptTagContent.match(/src="([^"]+)"/);
  const idMatch = scriptTagContent.match(/id="([^"]+)"/);
  
  let scriptObj = {};
  if (idMatch) scriptObj.id = idMatch[1];
  
  if (srcMatch) {
    scriptObj.src = srcMatch[1];
  } else {
    // Find dangerouslySetInnerHTML
    const htmlKey = '__html:';
    const htmlKeyIdx = scriptTagContent.indexOf(htmlKey);
    if (htmlKeyIdx !== -1) {
      let quoteIdx = htmlKeyIdx + htmlKey.length;
      while (quoteIdx < scriptTagContent.length && !['"', "'", '`'].includes(scriptTagContent[quoteIdx])) {
        quoteIdx++;
      }
      
      if (quoteIdx < scriptTagContent.length) {
        const parsedStr = extractJSString(scriptTagContent, quoteIdx);
        if (parsedStr) {
          const literal = parsedStr.quote + parsedStr.body.replace(/\n/g, '\\n').replace(/\r/g, '\\r') + parsedStr.quote;
          let evaluatedCode = '';
          try {
            evaluatedCode = new Function('return ' + literal)();
          } catch (e) {
            evaluatedCode = parsedStr.body;
          }
          scriptObj.inline = evaluatedCode;
        }
      }
    }
  }
  
  scriptsList.push(scriptObj);
  pos = closingIdx + 2;
}

console.log(`Extracted ${scriptsList.length} scripts.`);

// Now let's generate the code for ClientScripts.tsx
const clientScriptsCode = `"use client";
import { useEffect } from "react";

interface ScriptDef {
  id?: string;
  src?: string;
  inline?: string;
}

const scriptsToLoad: ScriptDef[] = ${JSON.stringify(scriptsList, null, 2)};

export default function ClientScripts() {
  useEffect(() => {
    if ((window as any).__scriptsRun) return;
    (window as any).__scriptsRun = true;

    let promise = Promise.resolve();

    scriptsToLoad.forEach((script) => {
      promise = promise.then(() => new Promise<void>((resolve) => {
        // Double check if script with same ID already exists to avoid duplication
        if (script.id && document.getElementById(script.id)) {
          resolve();
          return;
        }

        const s = document.createElement('script');
        if (script.id) s.id = script.id;

        if (script.src) {
          s.src = script.src;
          s.async = false;
          s.onload = () => resolve();
          s.onerror = () => resolve();
          document.body.appendChild(s);
        } else if (script.inline) {
          s.innerHTML = script.inline;
          if (script.id === 'wp-emoji-settings') {
            s.type = 'application/json';
          } else if (script.inline.includes('/*! This file is auto-generated */')) {
            s.type = 'module';
          } else if (script.inline.includes('{"prefetch"')) {
            s.type = 'speculationrules';
          } else {
            s.type = 'text/javascript';
          }
          document.body.appendChild(s);
          resolve();
        } else {
          resolve();
        }
      }));
    });

    promise.then(() => {
      setTimeout(() => {
        // Trigger window load event
        window.dispatchEvent(new Event('load'));
        if ((window as any).jQuery) {
          (window as any).jQuery(window).trigger('load');
        }

        // Failsafe preloader hider
        const preloader = document.querySelector('.theme-preloader') as HTMLElement;
        if (preloader) {
          preloader.style.transition = 'opacity 0.5s ease';
          preloader.style.opacity = '0';
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 500);
        }
      }, 500);
    });
  }, []);

  return null;
}
`;

fs.writeFileSync('src/components/ClientScripts.tsx', clientScriptsCode);
console.log("Wrote src/components/ClientScripts.tsx");

// Replace the scripts block and RunScripts in src/app/page.tsx
const replacementJSX = `\n      <ClientScripts />\n`;
let newContent = content.substring(0, startIdx) + replacementJSX + content.substring(endIdx + '<RunScripts />'.length);

// Also need to import ClientScripts instead of RunScripts in page.tsx
newContent = newContent.replace(
  'import RunScripts from "@/components/RunScripts";',
  'import ClientScripts from "@/components/ClientScripts";'
);
// In case of multiple/duplicate imports
newContent = newContent.replace(
  'import RunScripts from "@/components/RunScripts";',
  ''
);

fs.writeFileSync(filePath, newContent);
console.log("Successfully updated src/app/page.tsx to use ClientScripts!");
