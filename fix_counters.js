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

  // We want to find the span for Happy Clients (Projects) and Revenue Driven (Ad Spent)
  // They look like: <span class=\"number-percentage\" data-value=\"100\" data-animation-duration=\"3500\">00<\/span>
  
  // Replace the '00' inside the Happy Clients (Projects) block
  // We can just replace data-value=\"100\"... >00< with >100<
  content = content.replace(/data-value=\\"100\\" data-animation-duration=\\"3500\\">00<\\\/span>/g, 'data-value=\\"100\\" data-animation-duration=\\"3500\\">100<\\/span>');
  content = content.replace(/data-value="100" data-animation-duration="3500">00<\/span>/g, 'data-value="100" data-animation-duration="3500">100<\/span>');

  // Replace the '00' inside the Revenue Driven (Ad Spent) block
  // Wait, I might not have changed the data-value of Ad Spent earlier, it might still be data-value="1"
  content = content.replace(/data-value=\\"1\\" data-animation-duration=\\"3500\\">00<\\\/span>/g, 'data-value=\\"1\\" data-animation-duration=\\"3500\\">1<\\/span>');
  content = content.replace(/data-value="1" data-animation-duration="3500">00<\/span>/g, 'data-value="1" data-animation-duration="3500">1<\/span>');

  // Just in case it's just '00' without those specific values
  // Let's do a more generic replacement for the Revenue Driven section:
  // Find 'Revenue Driven' and replace the next '>00<' with '>1<'
  let parts = content.split('Revenue Driven');
  if (parts.length > 1) {
    parts[1] = parts[1].replace(/>00<\//, '>1</');
    content = parts.join('Revenue Driven');
  }

  let parts2 = content.split('Happy Clients');
  if (parts2.length > 1) {
    parts2[1] = parts2[1].replace(/>00<\//, '>100</');
    content = parts2.join('Happy Clients');
  }

  fs.writeFileSync(filePath, content);
  console.log('Fixed counters in ' + file);
});
