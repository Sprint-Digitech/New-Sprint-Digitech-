const fs = require('fs');

function fixHomepage(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`${filePath} does not exist`);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find What We Do section
  let startIdx = content.indexOf('Our proven SEO approach');
  if (startIdx === -1) {
    startIdx = content.indexOf('what-we-do-image');
  }
  
  if (startIdx === -1) {
    console.log(`Could not find What We Do section in ${filePath}`);
    return;
  }
  
  // Take the section content
  const start = Math.max(0, startIdx - 5000);
  const end = Math.min(content.length, startIdx + 20000);
  let section = content.substring(start, end);
  
  // 1. Remove elementor-invisible class
  section = section.replace(/(class=\\"[^"]*)elementor-invisible\s*/g, '$1');
  section = section.replace(/(class="[^"]*)elementor-invisible\s*/g, '$1');
  
  // 2. Disable animation in data-settings (escaped quote representation &quot; or \")
  section = section.replace(/&quot;_animation&quot;:&quot;[^&]*&quot;/g, '&quot;_animation&quot;:&quot;none&quot;');
  section = section.replace(/&quot;animation&quot;:&quot;[^&]*&quot;/g, '&quot;animation&quot;:&quot;none&quot;');
  section = section.replace(/\\&quot;_animation\\&quot;:\\&quot;[^\\&]*\\&quot;/g, '\\&quot;_animation\\&quot;:\\&quot;none\\&quot;');
  section = section.replace(/\\&quot;animation\\&quot;:\\&quot;[^\\&]*\\&quot;/g, '\\&quot;animation\\&quot;:\\&quot;none\\&quot;');
  
  // 3. Add inline style for elementor-element-d0811e4 (the middle column background image)
  // Ensure we don't duplicate the style if we run multiple times
  if (!section.includes('style=\\"background-image: url(/wp-content/uploads/2025/08/what-we-do-image-3.jpg)')) {
    section = section.replace(
      /(class=\\"elementor-element elementor-element-d0811e4[^>]*?\\")/g,
      `$1 style=\\"background-image: url(/wp-content/uploads/2025/08/what-we-do-image-3.jpg); background-position: center center; background-repeat: no-repeat; background-size: cover; min-height: 730px;\\"`
    );
  }
  
  content = content.substring(0, start) + section + content.substring(end);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully fixed homepage: ${filePath}`);
}

function fixServicesPage(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`${filePath} does not exist`);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find What We Do section
  let startIdx = content.indexOf('Our proven SEO approach');
  if (startIdx === -1) {
    startIdx = content.indexOf('what-we-do-image');
  }
  
  if (startIdx === -1) {
    console.log(`Could not find What We Do section in ${filePath}`);
    return;
  }
  
  // Take the section content
  const start = Math.max(0, startIdx - 5000);
  const end = Math.min(content.length, startIdx + 20000);
  let section = content.substring(start, end);
  
  // 1. Remove elementor-invisible class
  section = section.replace(/(class=\\"[^"]*)elementor-invisible\s*/g, '$1');
  section = section.replace(/(class="[^"]*)elementor-invisible\s*/g, '$1');
  
  // 2. Disable animation in data-settings
  section = section.replace(/&quot;_animation&quot;:&quot;[^&]*&quot;/g, '&quot;_animation&quot;:&quot;none&quot;');
  section = section.replace(/&quot;animation&quot;:&quot;[^&]*&quot;/g, '&quot;animation&quot;:&quot;none&quot;');
  section = section.replace(/\\&quot;_animation\\&quot;:\\&quot;[^\\&]*\\&quot;/g, '\\&quot;_animation\\&quot;:\\&quot;none\\&quot;');
  section = section.replace(/\\&quot;animation\\&quot;:\\&quot;[^\\&]*\\&quot;/g, '\\&quot;animation\\&quot;:\\&quot;none\\&quot;');
  
  // 3. Add inline style for elementor-element-da03aa1 (the middle column background image in services)
  if (!section.includes('style=\\"background-image: url(/wp-content/uploads/2025/08/what-we-do-image-3.jpg)')) {
    section = section.replace(
      /(class=\\"elementor-element elementor-element-da03aa1[^>]*?\\")/g,
      `$1 style=\\"background-image: url(/wp-content/uploads/2025/08/what-we-do-image-3.jpg); background-position: center center; background-repeat: no-repeat; background-size: cover; min-height: 730px;\\"`
    );
  }
  
  content = content.substring(0, start) + section + content.substring(end);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully fixed services page: ${filePath}`);
}

// Run fixes
fixHomepage('src/app/page.tsx');
fixHomepage('src/app/home-video/page.tsx');
fixHomepage('src/app/home-image/page.tsx');
fixServicesPage('src/app/services/page.tsx');
