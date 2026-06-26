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

// 1. Update CTA / Ready to talk
const readyToTalkH2 = $('h2').filter((i, el) => $(el).text().includes('Ready to talk?'));
if (readyToTalkH2.length) {
    readyToTalkH2.text('Houston, We Have a Solution!');
    // Add the description paragraph right after it
    if (!readyToTalkH2.next().is('p.cta-desc')) {
        readyToTalkH2.after('<p class="cta-desc" style="color: white; margin-top: 15px;">At Sprint Digitech, we\'re here to help brand your digital presence. Whether you have a question, need a consultation, or want to discuss your project, our team is ready to assist. Reach out to us through the contact form, email, or phone. We flex ourselves on quick responses and personalized service.</p>');
    }
}

// 2. Update Footer Text (Address)
const smartText = $('p').filter((i, el) => $(el).text().includes('Smart, scalable SEO solutions'));
if (smartText.length) {
    smartText.text('Unit No. 1005, Tower-A, ITHUM TOWER, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309');
}

// Re-escape and save
let newHtml = $.html();
newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
const newContent = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
fs.writeFileSync(pagePath, newContent, 'utf8');
console.log('Final updates saved successfully.');
