const fs = require('fs');

if (fs.existsSync('src/app/services/page.tsx')) {
    console.log("Services page exists.");
}

// Let's check if the home page still has the "What We Do" section, since it's identical
const homeContent = fs.readFileSync('src/app/page.tsx', 'utf8');
const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = homeContent.indexOf('{/* Body content */}');
let startIndex = homeContent.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = homeContent.indexOf('" }}', startIndex);
let html = homeContent.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const cheerio = require('cheerio');
const $ = cheerio.load(html, null, false);
const whatWeDo = $('h2, h3, h4').filter((i, el) => $(el).text().trim() === 'What We Do').parents('.e-con, .elementor-section').last();

if (whatWeDo.length > 0) {
    fs.writeFileSync('what_we_do_backup.html', whatWeDo.prop('outerHTML'));
    console.log('Saved What We Do section from Home Page to what_we_do_backup.html');
} else {
    // If not found by heading, maybe it's the repairit-services-section
    const servicesSection = $('.repairit-services-section');
    if (servicesSection.length > 0) {
        fs.writeFileSync('what_we_do_backup.html', servicesSection.prop('outerHTML'));
        console.log('Saved repairit-services-section to what_we_do_backup.html');
    } else {
        console.log('Could not find What We Do on Home Page.');
    }
}
