const fs = require('fs');
const cheerio = require('cheerio');
const content = fs.readFileSync('src/app/blog/page.tsx', 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
const bodyContentStr = '{/* Body content */}';
let bodyIndex = content.indexOf(bodyContentStr);
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex);

html = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
const $ = cheerio.load(html, null, false);

// Find blog cards
const cards = $('.elementskit-post-image-card');
console.log('Number of cards found:', cards.length);

if (cards.length > 0) {
    console.log('First card HTML structure:');
    console.log(cards.first().parent().html()); // The wrapper
} else {
    // Maybe they use a different class?
    console.log('Trying other classes for blog cards...');
    const posts = $('.elementor-post');
    console.log('Number of elementor-posts found:', posts.length);
    if(posts.length > 0) {
        console.log('First elementor-post HTML structure:');
        console.log(posts.first().parent().html());
    }
}
