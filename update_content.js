const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// Title Tag
a = a.replace(/title:\s*"[^"]+"/, 'title: "Digital Marketing Agency in Noida: Grow Your Online Presence"');

// Hero Section
a = a.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '<h1 class="elementor-heading-title elementor-size-default">Digital Marketing Agency <span>in Noida</span></h1>');
a = a.replace(/<p>Our SEO strategies are built to perform\. From increasing your search engine rankings to driving qualified traffic and boosting conversions<\/p>/i, '<p>With Sprint Digitech</p>');

// Hero Button
// Let's find the first button text right after the hero sub-heading
let subIdx = a.indexOf('<p>With Sprint Digitech</p>');
if (subIdx !== -1) {
    let nextBtnIdx = a.indexOf('elementor-button-text', subIdx);
    if (nextBtnIdx !== -1) {
        let spanEnd = a.indexOf('>', nextBtnIdx);
        let textEnd = a.indexOf('</span>', spanEnd);
        let btnText = a.substring(spanEnd + 1, textEnd);
        a = a.substring(0, spanEnd + 1) + "Get Free Consultation" + a.substring(textEnd);
        console.log("Replaced Hero button:", btnText, "with Get Free Consultation");
    }
}

// Founders Perspective
a = a.replace(/Brooklyn Simmons/g, "Devender Jain");
a = a.replace(/co\.Founder/g, "Founder & CEO");
a = a.replace(/Guy Hawkins/g, "Nancy Jain");
a = a.replace(/Digital Marketer/g, "Creative Head & Co-Founder");

// Replace testimonials text (Brooklyn/Devender)
let t1Idx = a.indexOf('Devender Jain');
if (t1Idx !== -1) {
    let pStart = a.lastIndexOf('<p>', t1Idx);
    let pEnd = a.lastIndexOf('</p>', t1Idx);
    if (pStart !== -1 && pEnd !== -1 && pEnd > pStart) {
        a = a.substring(0, pStart + 3) + "Digital marketing has transformed marketing with technology, but we prioritize quality over quantity with our motto Delivering Digital Dreams. Our professionalism ensures excellence in every aspect of our efforts, staying true to our vision." + a.substring(pEnd);
        console.log("Replaced Devender's text");
    }
}

// Replace testimonials text (Guy/Nancy)
let t2Idx = a.indexOf('Nancy Jain');
if (t2Idx !== -1) {
    let pStart = a.lastIndexOf('<p>', t2Idx);
    let pEnd = a.lastIndexOf('</p>', t2Idx);
    if (pStart !== -1 && pEnd !== -1 && pEnd > pStart) {
        a = a.substring(0, pStart + 3) + "Digital marketing relies on creativity, which is essential in our industry. Balancing creativity with professionalism, our expert team aims to deliver high-quality products while honoring our commitments." + a.substring(pEnd);
        console.log("Replaced Nancy's text");
    }
}

// Counters
// First counter
a = a.replace(/<span class="number-percentage" data-value="87" data-animation-duration="3500">0%<\/span>/, '<span class="number-percentage" data-value="1" data-animation-duration="3500">0</span>+');
a = a.replace(/SEO Optimization/i, 'Projects');

// Second counter
a = a.replace(/<span class="number-percentage" data-value="93" data-animation-duration="3500">0%<\/span>/, '<span class="number-percentage" data-value="1" data-animation-duration="3500">0</span>M+');
a = a.replace(/Business Growing/i, 'Ad Spent');

// Third counter
a = a.replace(/<span class="number-percentage" data-value="25" data-animation-duration="3500" data-style="static">0<\/span>\s*\+Years Experience/i, '<span class="number-percentage" data-value="1" data-animation-duration="3500" data-style="static">0</span>M+\nRevenue');

fs.writeFileSync('src/app/page.tsx', a);
console.log("File updated!");
