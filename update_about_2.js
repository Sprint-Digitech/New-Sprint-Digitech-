const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/about-us/page.tsx');
if (fs.existsSync(filePath)) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/Crawl Errors/g, 'Client Satisfaction');
  content = content.replace(/Indexing Status/g, 'Project Success');
  
  // Make the percentages 99% and 95%
  content = content.replace(/data-value=\\"87\\"/g, 'data-value=\\"99\\"');
  content = content.replace(/data-value=\\"93\\"/g, 'data-value=\\"95\\"');
  
  fs.writeFileSync(filePath, content);
  console.log('Updated about-us/page.tsx for counters');
}
