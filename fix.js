const fs = require('fs');

function processPage(filePath) {
  let p = fs.readFileSync(filePath, 'utf8');

  // Join 7000+
  p = p.replace(/<strong>7000<\/strong><\/span>\+ Brands/g, '<strong>7000+<\/strong><\/span> Brands');
  // Join 87%
  p = p.replace(/>87<\/span>%/g, '>87%<\/span>');
  // Join 0%
  p = p.replace(/>0<\/span>%/g, '>0%<\/span>');
  // Join 25+
  p = p.replace(/>25<\/span>\+Years Experience/g, '>25+<\/span> Years Experience');
  // Remove truncated 'Learn More About'
  p = p.replace(/>Learn More About<\/span>/g, '>Learn More About Us<\/span>');

  // Insert RunScripts import if not present
  if (!p.includes('import RunScripts')) {
    p = p.replace('import BodyClassSetter', 'import BodyClassSetter from "@/components/BodyClassSetter";\nimport RunScripts from "@/components/RunScripts";');
  }

  // Insert <RunScripts /> at the very end before </>
  if (!p.includes('<RunScripts />')) {
    p = p.replace(/<\/>\s*\);\s*}\s*$/g, '  <RunScripts />\n    </>\n  );\n}');
  }

  fs.writeFileSync(filePath, p);
  console.log('Fixed ' + filePath);
}

processPage('src/app/home-video/page.tsx');
