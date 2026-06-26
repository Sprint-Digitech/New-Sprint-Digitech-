const fs = require('fs');
const cheerio = require('cheerio');
const $ = cheerio.load(fs.readFileSync('d:/Downloads/3DDigitech123 (2)/3DDigitech123/about_body.html', 'utf8'));

const whyChooseH3 = $('h3').filter((i, el) => $(el).text().includes('Why Choose Us'));
console.log('Why Choose Us paragraph text:', whyChooseH3.closest('.e-con').find('.elementor-widget-text-editor').first().text());

const faqSectionParent = $('h3').filter((i, el) => $(el).text().includes("FAQ's")).closest('.e-parent');
const accordionItems = faqSectionParent.find('.elementskit-card');
console.log('Number of elementskit-card in FAQ:', accordionItems.length);
if (accordionItems.length > 0) {
    console.log('First question:', accordionItems.first().find('.elementskit-card-header .elementskit-card-title').text().trim());
} else {
    // try rankio accordion
    const altAccordionItems = faqSectionParent.find('.elementor-tab-title');
    console.log('Number of elementor-tab-title in FAQ:', altAccordionItems.length);
    if(altAccordionItems.length > 0) {
        console.log('First question:', altAccordionItems.first().text().trim());
    }
}
