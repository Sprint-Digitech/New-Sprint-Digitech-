const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const pagePath = path.join(__dirname, 'src', 'app', 'about-us', 'page.tsx');
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let startIndex = content.indexOf(searchStr);

const bodyContentStr = '{/* Body content */}';
const bodyIndex = content.indexOf(bodyContentStr);
startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;

let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

// Unescape
html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false); // false = don't wrap in html/body

// 1. Delete Our Team section
const teamParent = $('h3').filter((i, el) => $(el).text().includes('Our Team')).closest('.e-parent');
if (teamParent.length) {
    teamParent.remove();
    console.log('Removed Our Team section.');
} else {
    console.log('Could not find Our Team section.');
}

// 2. Update Why Choose Us
const whyChooseH3 = $('h3').filter((i, el) => $(el).text().includes('Why Choose Us'));
if (whyChooseH3.length) {
    const textWidget = whyChooseH3.closest('.e-con').find('.elementor-widget-text-editor').first();
    textWidget.html('<p>Our connection didn\'t start in a boardroom; it developed out of an enthusiasm for the revolutionary potential of digital marketing. Regardless of size, we began as a small group of experienced creatives who felt that all businesses should have the chance to succeed online. We have developed throughout the years thanks to our extensive experience and dedication to quality in being the best social media marketing agency in Noida. We create trends rather than follow them and make sure our strategies work.</p>');
    console.log('Updated Why Choose Us section.');
} else {
    console.log('Could not find Why Choose Us section.');
}

// 3. Update FAQs
const faqSectionParent = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-parent');
const cards = faqSectionParent.find('.elementskit-card');
if (cards.length) {
    const faqs = [
      { q: "What is Sprint Digitech's mission?", a: "At Sprint Digitech, we're passionate about empowering businesses to be the best in the digital age. We achieve this by creating innovative and results-driven digital marketing strategies planned especially for the kind of audience and brands." },
      { q: "Who is the team behind Sprint Digitech?", a: "Our team is a collective of passionate digital marketing experts who are certified by Google, HubSpot, and Meta with a wide range of skills and experience. We combine creativity with data analysis to deliver results that speak beyond your expectations." },
      { q: "What industries does Sprint Digitech specialise in?", a: "We have a proven track record of success across various industries. Whether you're in e-commerce, healthcare, or professional services, we can research, plan and execute a strategy to meet your unique needs." },
      { q: "How does Sprint Digitech stay up-to-date on the latest digital marketing trends?", a: "We are committed to continuous learning. Our team actively pursues ongoing education, attends industry conferences, and stays ahead of the curve to ensure your campaigns match and stay with the latest advancements." },
      { q: "What can I expect from working with Sprint Digitech?", a: "You can expect a collaborative partnership built on transparency and communication. We'll work closely with you to understand your goals, develop a customised strategy, and deliver measurable results." },
    ];
    
    cards.each((i, el) => {
      if (faqs[i]) {
        const card = $(el);
        const titleEl = card.find('.elementskit-card-header .elementskit-accordion-title').first();
        if(titleEl.length) titleEl.text(faqs[i].q);
        
        const bodyEl = card.find('.elementskit-card-body').find('p').first();
        if(bodyEl.length) bodyEl.text(faqs[i].a);
      }
    });
    console.log('Updated FAQ section.');
} else {
    console.log('Could not find FAQ cards.');
}

// Re-escape and save
let newHtml = $.html();
newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');

const newContent = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
fs.writeFileSync(pagePath, newContent, 'utf8');
console.log('Successfully updated about-us/page.tsx');
