const fs = require('fs');
const cheerio = require('cheerio');
const html = fs.readFileSync('features_full.html', 'utf8');
const $ = cheerio.load(html, null, false);

$('h2').each((i, el) => {
    const text = $(el).text().trim();
    if (text !== 'Comprehensive features for complete SEO success') {
        console.log('Feature:', text);
        const nextContent = $(el).closest('.elementor-widget-heading').nextAll('.elementor-widget-text-editor').first();
        if (nextContent.length) {
            console.log('Desc:', nextContent.text().trim());
        } else {
            console.log('Desc not found via nextAll');
            // Try to find the nearest text-editor in the same parent column
            const col = $(el).closest('.e-con, .elementor-column');
            const p = col.find('.elementor-widget-text-editor');
            console.log('Desc in col:', p.text().trim().replace(/\s+/g, ' '));
        }
        console.log('---');
    }
});
