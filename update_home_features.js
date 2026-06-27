const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);
let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(unescapedHtml, null, false);

let changed = false;

// 1. Update Main Feature Heading
const mainHeading = $('h2').filter((i, el) => $(el).text().includes('Comprehensive features for complete'));
if (mainHeading.length) {
    mainHeading.html('Comprehensive digital solutions for complete <span>brand growth</span>');
    changed = true;
}

// 2. Update Feature 1 (H2 and Desc)
const feature1H2 = $('h2').filter((i, el) => $(el).text().includes('Custom SEO reports'));
if (feature1H2.length) {
    feature1H2.text('Data-driven strategies with measurable ROI and insights');
    const feature1Desc = feature1H2.closest('.elementor-widget-heading').nextAll('.elementor-widget-text-editor').first();
    if (feature1Desc.length) {
        feature1Desc.find('p').text('Get clear, actionable insights with our tailored performance reports. We track conversions, traffic sources, and user behavior to guarantee growth.');
    }
    changed = true;
}

// 3. Update Feature 2
const feature2H2 = $('h2').filter((i, el) => $(el).text().includes('AI-powered tools for smarter'));
if (feature2H2.length) {
    feature2H2.text('Creative UI/UX & Website Design that converts visitors');
    changed = true;
}

// 4. Update Feature 3
const feature3H2 = $('h2').filter((i, el) => $(el).text().includes('SEO content creation engage'));
if (feature3H2.length) {
    feature3H2.text('Advanced Social Media & Content Marketing campaigns');
    changed = true;
}

if (changed) {
    let newHtml = $.html();
    newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
    content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
    fs.writeFileSync(pagePath, content, 'utf8');
    console.log('Successfully updated features section on the Home page.');
} else {
    console.log('Could not find the target elements to replace.');
}
