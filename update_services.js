const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const data = JSON.parse(fs.readFileSync('services_data_fixed.json', 'utf8'));

for (const service of data) {
    const pagePath = path.join(__dirname, 'src', 'app', 'services', service.slug, 'page.tsx');
    if (!fs.existsSync(pagePath)) {
        console.log(`Page not found: ${pagePath}`);
        continue;
    }
    
    let content = fs.readFileSync(pagePath, 'utf8');
    
    // Update metadata title
    const formattedTitle = service.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    content = content.replace(/title: ".*?"/, `title: "${formattedTitle} - Sprint Digitech"`);
    
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    const bodyContentStr = '{/* Body content */}';
    let bodyIndex = content.indexOf(bodyContentStr);
    let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
    let endIndex = content.indexOf('" }}', startIndex);
    
    if (startIndex === -1 || endIndex === -1) {
        console.log(`Failed to parse HTML in ${pagePath}`);
        continue;
    }
    
    let html = content.substring(startIndex, endIndex);
    html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
    const $ = cheerio.load(html, null, false);
    
    // 1. Intro Title (h2)
    // The first h2 is usually the intro title
    const firstH2 = $('h2').first();
    if (firstH2.length && service.tagline) firstH2.text(service.tagline);
    
    // 2. Intro Text (p)
    // It's the first p tag after the first h2's container, or we can just find the first text editor p
    const firstP = $('.elementor-widget-text-editor p').first();
    if (firstP.length && service.intro) firstP.text(service.intro);
    
    // 3. Why Choose Us Title (h2)
    // The second h2
    const secondH2 = $('h2').eq(1);
    if (secondH2.length) secondH2.text('Why Choose Us');
    
    // 4. Why Choose Us Text (p)
    const secondP = $('.elementor-widget-text-editor p').eq(1);
    if (secondP.length && service.whyChooseUs) secondP.text(service.whyChooseUs);
    
    // 5. Offerings / Process Cards
    // Find all info boxes
    const infoBoxes = $('.elementskit-infobox');
    const numCardsNeeded = service.offerings.length;
    
    if (infoBoxes.length > 0 && numCardsNeeded > 0) {
        const parent = infoBoxes.first().closest('.e-con');
        const cardTemplate = infoBoxes.first().closest('.elementor-widget-wrap').children().first().clone();
        
        // Let's modify existing cards or clone if needed
        const currentCardWrappers = infoBoxes.closest('.elementor-widget-elementskit-info-box').parent();
        
        let existingCardsCount = currentCardWrappers.children('.elementor-widget-elementskit-info-box').length;
        
        if (existingCardsCount === 0) {
           // Fallback if structure is slightly different
           infoBoxes.each((i, el) => {
               if (i < numCardsNeeded) {
                   const title = service.offerings[i].split(/[A-Z][a-z]/)[0] || "Offering " + (i+1);
                   const desc = service.offerings[i].substring(title.length);
                   $(el).find('.elementskit-info-box-title').text(title.trim() ? title : "Offering");
                   $(el).find('p').text(desc.trim() ? desc : service.offerings[i]);
               }
           });
        } else {
           // We have the wrappers, let's just manipulate the infoBoxes directly for simplicity
           infoBoxes.each((i, el) => {
               if (i < numCardsNeeded) {
                   // A simple heuristic to split title and description:
                   // Usually the first few words are the title, or if it's one long sentence, just split at first period.
                   let title = "Feature";
                   let desc = service.offerings[i];
                   
                   // Try to split on uppercase words glued to lowercase, e.g. "Artful WebsitesWe create"
                   const match = service.offerings[i].match(/^([A-Za-z ]+[a-z])([A-Z].*)$/);
                   if (match) {
                       title = match[1];
                       desc = match[2];
                   } else {
                       const parts = service.offerings[i].split('.');
                       if (parts.length > 1) {
                           title = parts[0] + '.';
                           desc = parts.slice(1).join('.').trim() || title;
                       }
                   }
                   
                   $(el).find('.elementskit-info-box-title').text(title.trim());
                   $(el).find('p').text(desc.trim() || desc);
               } else {
                   // Remove excess cards
                   $(el).closest('.elementor-widget-elementskit-info-box').remove();
               }
           });
        }
    }
    
    // 6. FAQs
    const faqContainer = $('.elementskit-accordion');
    if (faqContainer.length > 0 && service.faqs.length > 0) {
        const faqCards = faqContainer.find('.elementskit-card');
        faqCards.each((i, el) => {
            if (i < service.faqs.length) {
                $(el).find('.ekit-accordion-title').text(service.faqs[i].q);
                $(el).find('.elementskit-card-body p').text(service.faqs[i].a);
            } else {
                $(el).remove();
            }
        });
        
        // If we need more FAQ cards than what exists, clone the last one
        const lastCard = faqContainer.find('.elementskit-card').last();
        for (let i = faqCards.length; i < service.faqs.length; i++) {
            const clone = lastCard.clone();
            clone.find('.ekit-accordion-title').text(service.faqs[i].q);
            clone.find('.elementskit-card-body p').text(service.faqs[i].a);
            faqContainer.append(clone);
        }
    }
    
    let newHtml = $.html();
    newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
    const newContent = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
    fs.writeFileSync(pagePath, newContent, 'utf8');
    console.log(`Updated ${pagePath}`);
}
