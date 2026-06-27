const fs = require('fs');
const cheerio = require('cheerio');
const pagePath = 'src/app/services/page.tsx';
let content = fs.readFileSync(pagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
const wcu = $('*:contains("Why Choose Us")');
console.log('Why Choose Us elements:', wcu.length);
if (wcu.length > 0) {
    let el = wcu.last();
    console.log('Class:', el.attr('class'));
    for (let i = 0; i < 5; i++) {
        el = el.parent();
        console.log(`Parent ${i+1} class:`, el.attr('class'));
    }
}

const tst = $('*:contains("What Our Clients Say")');
console.log('Testimonials elements:', tst.length);
if (tst.length > 0) {
    let el = tst.last();
    console.log('Class:', el.attr('class'));
    for (let i = 0; i < 5; i++) {
        el = el.parent();
        console.log(`Parent ${i+1} class:`, el.attr('class'));
    }
}

const customwcu = $('.why-choose-section');
console.log('.why-choose-section length:', customwcu.length);
const customtst = $('.custom-tst-section');
console.log('.custom-tst-section length:', customtst.length);
