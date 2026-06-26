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

  // Text replacements
  content = content.replace(/Experts in results-driven <span([^>]*)>SEO marketing<\/span>/g, 'Experts in results-driven <span>Digital Marketing</span>');
  content = content.replace(/Technical SEO Insights/g, 'Digital Marketing Excellence');
  content = content.replace(/Our expert SEO team/g, 'Our expert marketing team');
  content = content.replace(/Results-Driven SEO Expert/g, 'Comprehensive Digital Solutions');
  content = content.replace(/We drive rankings, traffic, conversions SEO solutions\./g, 'We drive rankings, traffic, and revenue with tailored marketing solutions.');
  content = content.replace(/With a deep understanding of search engine algorithms and user behavior, we create tailored SEO strategies that drive real results\./g, 'We are a passionate team of digital experts based in Noida. From SEO and Social Media to Website Design, we craft data-driven strategies that help your business conquer the digital world.');

  // Fix the counter issues: Projects + -> Projects 100+
  // We need to replace the dollar sign before the span for Projects
  // Because it's hard to target exactly, let's just replace $<span class=\\"number-percentage\\" data-value=\\"1\\" with <span class=\\"number-percentage\\" data-value=\\"100\\" 
  // Wait, let's just change data-value=\\"1\\" to data-value=\\"100\\" for projects if we can.
  // The html might have $<span class=\"number-percentage\" data-value=\"1\"
  content = content.replace(/\$<span class=\\"number-percentage\\" data-value=\\"1\\"/g, '<span class=\\"number-percentage\\" data-value=\\"100\\"');
  
  // Just in case it's unescaped quotes:
  content = content.replace(/\$<span class="number-percentage" data-value="1"/g, '<span class="number-percentage" data-value="100"');

  fs.writeFileSync(filePath, content);
  console.log('Updated ' + file);
});
