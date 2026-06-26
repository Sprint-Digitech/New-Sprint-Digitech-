const fs = require('fs');
const path = require('path');

const files = [
  'src/app/page.tsx',
  'src/app/about-us/page.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.log(file + ' not found');
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace "Projects" -> "Happy Clients"
  content = content.replace(/<span class=\\"skill-title\\">Projects<\\\/span>/g, '<span class=\\"skill-title\\">Happy Clients<\\/span>');
  content = content.replace(/<span class="skill-title">Projects<\/span>/g, '<span class="skill-title">Happy Clients<\/span>');
  
  // Replace "Ad Spent" -> "Revenue Driven"
  content = content.replace(/<span class=\\"skill-title\\">Ad Spent<\\\/span>/g, '<span class=\\"skill-title\\">Revenue Driven<\\/span>');
  content = content.replace(/<span class="skill-title">Ad Spent<\/span>/g, '<span class="skill-title">Revenue Driven<\/span>');

  // Replace "Our expert marketing team" -> "Delivering Digital Dreams"
  content = content.replace(/Our expert marketing team/g, 'Delivering Digital Dreams');

  fs.writeFileSync(filePath, content);
  console.log('Updated ' + file);
});
