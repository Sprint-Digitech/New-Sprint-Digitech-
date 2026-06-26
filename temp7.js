const fs = require('fs');
const content = fs.readFileSync('src/app/about-us/page.tsx', 'utf8');
const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);
const bodyContentStr = '{/* Body content */}';
const bodyIndex = content.indexOf(bodyContentStr);
startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

// Check if any typical footer words are in HTML
console.log('HTML length:', html.length);
console.log('Contains Address:', html.toLowerCase().includes('address'));
console.log('Contains location:', html.toLowerCase().includes('location'));
console.log('Contains New York:', html.toLowerCase().includes('new york')); // Elementor default?
console.log('Contains California:', html.toLowerCase().includes('california'));
console.log('Contains Footer:', html.toLowerCase().includes('footer'));

// Let's find elements with class that might contain footer info
const cheerio = require('cheerio');
const $ = cheerio.load(html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t'));
console.log('Footer related classes:');
$('[class*="footer"]').each((i, el) => console.log($(el).attr('class')));

// Let's print the text of the last few sections
const sections = $('.e-con-full');
console.log('Last section text:', sections.last().text().substring(0, 300).replace(/\s+/g, ' '));
console.log('Second to last section text:', sections.eq(-2).text().substring(0, 300).replace(/\s+/g, ' '));

// Check for the footer from the layout.tsx if it exists
try {
  const layout = fs.readFileSync('src/app/layout.tsx', 'utf8');
  console.log('layout.tsx contains footer:', layout.toLowerCase().includes('footer'));
  console.log('layout.tsx contains address:', layout.toLowerCase().includes('address'));
} catch (e) {}
