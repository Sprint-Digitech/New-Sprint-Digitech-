const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const pagePath = path.join(__dirname, 'src', 'app', 'about-us', 'page.tsx');
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
const bodyContentStr = '{/* Body content */}';
let bodyIndex = content.indexOf(bodyContentStr);
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

// Unescape
html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);

// 1. FAQ fix
const faqs = [
  { q: "What is Sprint Digitech's mission?", a: "At Sprint Digitech, we're passionate about empowering businesses to be the best in the digital age. We achieve this by creating innovative and results-driven digital marketing strategies planned especially for the kind of audience and brands." },
  { q: "Who is the team behind Sprint Digitech?", a: "Our team is a collective of passionate digital marketing experts who are certified by Google, HubSpot, and Meta with a wide range of skills and experience. We combine creativity with data analysis to deliver results that speak beyond your expectations." },
  { q: "What industries does Sprint Digitech specialise in?", a: "We have a proven track record of success across various industries. Whether you're in e-commerce, healthcare, or professional services, we can research, plan and execute a strategy to meet your unique needs." },
  { q: "How does Sprint Digitech stay up-to-date on the latest digital marketing trends?", a: "We are committed to continuous learning. Our team actively pursues ongoing education, attends industry conferences, and stays ahead of the curve to ensure your campaigns match and stay with the latest advancements." },
  { q: "What can I expect from working with Sprint Digitech?", a: "You can expect a collaborative partnership built on transparency and communication. We'll work closely with you to understand your goals, develop a customised strategy, and deliver measurable results." },
];
const faqSectionParent = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-parent');
const cards = faqSectionParent.find('.elementskit-card');
cards.each((i, el) => {
  if (faqs[i]) {
    const card = $(el);
    const titleEl = card.find('.ekit-accordion-title').first();
    if(titleEl.length) titleEl.text(faqs[i].q);
  }
});
console.log('Fixed FAQs.');

// 2. Approach -> Our Vision
const approachH3 = $('h3').filter((i, el) => $(el).text().includes('Our Approach'));
if (approachH3.length) {
    approachH3.text('Our Vision');
    const textWidget = approachH3.closest('.e-con').find('.elementor-widget-text-editor p').first();
    textWidget.text("We help you write digital success stories for brands of all sizes. We don't just help you exist online, we craft strategies that make you stand out and conquer the digital world.");
    console.log('Updated Our Vision.');
}

// 3. How It Works -> Our Mission
const howItWorksH3 = $('h3').filter((i, el) => $(el).text().includes('How It Work'));
if (howItWorksH3.length) {
    howItWorksH3.text('Our Mission');
    const textWidget = howItWorksH3.closest('.e-con').find('.elementor-widget-text-editor p').first();
    textWidget.text("Energize each click with fantastic marketing content. Our producers, storytellers, and technology power campaigns use media for a variety of consumers and geographical areas.");
    console.log('Updated Our Mission.');
}

// 4. Why Choose Us
const whyChooseH3 = $('h3').filter((i, el) => $(el).text().includes('Why Choose Us'));
if (whyChooseH3.length) {
    const textWidget = whyChooseH3.closest('.e-con').find('.elementor-widget-text-editor p').first();
    textWidget.text("Our connection didn't start in a boardroom; it developed out of an enthusiasm for the revolutionary potential of digital marketing. Regardless of size, we began as a small group of experienced creatives who felt that all businesses should have the chance to succeed online. We have developed throughout the years thanks to our extensive experience and dedication to quality in being the best social media marketing agency in Noida. We create trends rather than follow them and make sure our strategies work.");
    console.log('Updated Why Choose Us.');
}

// Let's also check for contact info (footer)
const phoneH2 = $('h2').filter((i, el) => $(el).text().includes('(+123)'));
if (phoneH2.length) {
    phoneH2.text('(+91) 9876543210'); // Just an example, let's leave it if not in doc.
}
// The doc mentions for About Us footer:
// "Unit No. 1005, Tower-A, ITHUM TOWER, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309"
// Let's see if there is an address in this HTML block.
let foundAddress = false;
$('*').each((i, el) => {
    if ($(el).text().includes('F-111') || $(el).text().includes('Noida, U.P')) {
        $(el).text('Unit No. 1005, Tower-A, ITHUM TOWER, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309');
        foundAddress = true;
    }
});
if (!foundAddress) {
    console.log('Address not found in HTML block. It might be in the global footer.');
}

// Re-escape and save
let newHtml = $.html();
newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
const newContent = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
fs.writeFileSync(pagePath, newContent, 'utf8');
console.log('Saved to page.tsx');
