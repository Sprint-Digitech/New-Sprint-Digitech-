const fs = require('fs');

const pageContent = fs.readFileSync('src/app/page.tsx', 'utf8');
console.log("ClientScripts in page.tsx:");
console.log(pageContent.includes('ClientScripts'));
console.log("dangerouslySetInnerHTML in page.tsx:");
console.log(pageContent.includes('dangerouslySetInnerHTML'));

if (fs.existsSync('src/components/ClientScripts.tsx')) {
  const componentContent = fs.readFileSync('src/components/ClientScripts.tsx', 'utf8');
  console.log("ClientScripts.tsx size:", componentContent.length);
  console.log(componentContent.substring(0, 500));
} else {
  console.log("ClientScripts.tsx does NOT exist!");
}
