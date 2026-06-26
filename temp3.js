const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('d:/Downloads/3DDigitech123 (2)/3DDigitech123/about_body.html', 'utf8'));

const faqSection = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-con-full');
console.log('FAQ Section classes:', faqSection.attr('class'));

// Print classes of child elements to find the accordion
console.log('FAQ Section children classes:', faqSection.find('*').map((i, el) => $(el).attr('class')).get().slice(0, 10));

// For Team section, let's find the section that contains "Our Team"
const teamSection = $('h3').filter((i, el) => $(el).text().includes('Our Team'));
let current = teamSection;
while(current.length && !current.hasClass('e-parent')) {
    current = current.parent();
}
console.log('Team e-parent id:', current.attr('data-id'));

// Let's also find the "Why Choose Us" section
const whyChooseSection = $('h3').filter((i, el) => $(el).text().includes('Why Choose Us'));
console.log('Why Choose Us sibling text:', whyChooseSection.parent().next().text());
