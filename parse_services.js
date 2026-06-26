const fs = require('fs');

const raw = fs.readFileSync('services_raw.txt', 'utf8');

// The format is roughly:
// \d+\.\s+[A-Za-z /]+Source URL: https://sprintdigitech.com/[slug]/Tagline: [tagline]Intro / Main Body[Intro text]Why Choose Us Section[Why choose us text]Service Offerings / Process Cards01. [offering]02. [offering]...FAQ Accordion ("Ask us that one Question before you hire us")[FAQs]

// Split by Source URL to find blocks
const blocks = raw.split(/Source URL:/);
const services = [];

for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i];
    
    const urlEnd = block.indexOf('Tagline:');
    if(urlEnd === -1) continue;
    let url = block.substring(0, urlEnd).trim();
    // get slug from url
    const parts = url.split('/').filter(p => p);
    let slug = parts[parts.length - 1];
    
    // Map slug to local directories
    if(slug === 'ppc-company-in-noida') slug = 'paid-advertising';
    if(slug === 'content-marketing-agency-in-noida') slug = 'content-marketing';
    if(slug === 'social-media-marketing-company-in-noida') slug = 'social-media-marketing';
    if(slug === 'seo-company-in-noida') slug = 'search-optimization';
    if(slug === 'website-design-company-in-noida') slug = 'website-design';
    if(slug === 'ui-ux-design-company-in-noida') slug = 'ui-ux-design';
    if(slug === 'graphic-design-company-in-noida') slug = 'graphic-design';
    if(slug === 'performance-marketing-company-in-noida') slug = 'performance-marketing';

    const taglineEnd = block.indexOf('Intro / Main Body');
    let tagline = taglineEnd !== -1 ? block.substring(urlEnd + 8, taglineEnd).trim() : '';

    const introEnd = block.indexOf('Why Choose Us Section');
    let intro = introEnd !== -1 ? block.substring(taglineEnd + 17, introEnd).trim() : '';

    const whyEnd = block.indexOf('Service Offerings / Process Cards');
    let whyChooseUs = whyEnd !== -1 ? block.substring(introEnd + 21, whyEnd).trim() : '';

    const faqIdx = block.indexOf('FAQ Accordion');
    let offeringsText = '';
    if (whyEnd !== -1) {
        let nextSection = block.indexOf('"Our Latest Projects"');
        if (nextSection === -1) nextSection = block.indexOf('Tools of the Trade');
        if (nextSection === -1) nextSection = faqIdx;
        if (nextSection !== -1) {
            offeringsText = block.substring(whyEnd + 33, nextSection).trim();
        } else {
            offeringsText = block.substring(whyEnd + 33).trim();
        }
    }
    
    // Parse offerings: 01. ... 02. ...
    const offerings = [];
    const offSplits = offeringsText.split(/0\d\.\s*/).filter(x => x);
    for(let off of offSplits) {
        // The first few uppercase words form the title usually
        // But the text has no space between title and description!
        // "Artful WebsitesWe create websites..."
        // Let's just use regex to split before capital letter followed by lowercase? It's hard.
        offerings.push(off.trim());
    }

    let faqs = [];
    if(faqIdx !== -1) {
        const faqText = block.substring(faqIdx);
        const qSplits = faqText.split(/Q:\s*/).filter(x => x.trim().length > 5);
        for(let q of qSplits) {
            const aSplit = q.split(/A:\s*/);
            if(aSplit.length >= 2) {
                faqs.push({
                    q: aSplit[0].trim(),
                    a: aSplit[1].trim().split(/Q:\s*/)[0] // avoid leaking next Q
                });
            }
        }
    }

    services.push({ slug, tagline, intro, whyChooseUs, offerings, faqs });
}

fs.writeFileSync('services_data.json', JSON.stringify(services, null, 2));
console.log('Parsed services data into services_data.json');
