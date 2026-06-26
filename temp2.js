const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('d:/Downloads/3DDigitech123 (2)/3DDigitech123/about_body.html', 'utf8'));

// Check FAQ structure
const faqSection = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).parent().parent().parent();
console.log('FAQ Section HTML snippet:', faqSection.html().substring(0, 500));

// Find FAQ items
const faqItems = faqSection.find('.elementor-accordion-item');
console.log('Number of FAQ items:', faqItems.length);
if (faqItems.length > 0) {
    console.log('First FAQ Question:', faqItems.first().find('.elementor-accordion-title').text().trim());
}

// Find Our Team section to delete
const teamSection = $('h3').filter((i, el) => $(el).text().includes('Our Team')).closest('.e-con-full.e-parent');
console.log('Team Section classes:', teamSection.attr('class'));
