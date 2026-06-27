const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const facebookLinks = $('a').filter((i, el) => {
    const href = $(el).attr('href') || '';
    return href.includes('facebook.com') || href.includes('twitter.com') || href.includes('linkedin.com') || href.includes('instagram.com') || href.includes('youtube.com') || $(el).html().includes('fa-facebook');
});

if (facebookLinks.length > 0) {
    const container = facebookLinks.first().closest('.elementor-widget-container, ul');
    fs.writeFileSync('social_icons.html', container.html());
    console.log('Saved to social_icons.html');
} else {
    console.log('No social links found.');
}
