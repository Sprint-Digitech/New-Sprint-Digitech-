const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/services/page.tsx";
let content = fs.readFileSync(file, "utf8");

// Fix Heading
content = content.replace("Our proven SEO approach that <span>delivers results</span>", "Our expert Digital Marketing services that <span>drive growth</span>");

// Fix Middle Image
content = content.replace("/wp-content/uploads/2025/08/what-we-do-image-3.jpg", "/middle-card-image.png");

// Left card replace - using simple substring replacing
const m1 = content.indexOf("what-we-do-image-1.png");
if (m1 > -1) {
    const start1 = content.lastIndexOf("<div class=\\\"elementor-element elementor-element-fddd4fa", m1);
    const end1 = content.indexOf("</div>", m1) + 6;
    if (start1 > -1 && end1 > start1) {
        const leftHtml = `<div class=\\\"custom-wwd-card custom-wwd-left\\\">\\n  <h3>Performance Marketing</h3>\\n  <p>Data-driven ROI Tracking</p>\\n  <div class=\\\"custom-wwd-stats\\\">\\n    <div class=\\\"wwd-stat\\\">\\n       <span class=\\\"wwd-label\\\">Target ROAS</span>\\n       <span class=\\\"wwd-value\\\" style=\\\"color: #e59a44;\\\">4.5x</span>\\n       <div class=\\\"wwd-bar\\\"><div class=\\\"wwd-fill\\\" style=\\\"width: 85%; background: #e59a44;\\\"></div></div>\\n    </div>\\n    <div class=\\\"wwd-stat\\\">\\n       <span class=\\\"wwd-label\\\">Conversion Rate</span>\\n       <span class=\\\"wwd-value\\\" style=\\\"color: #725DA7;\\\">+24%</span>\\n       <div class=\\\"wwd-bar\\\"><div class=\\\"wwd-fill\\\" style=\\\"width: 65%; background: #725DA7;\\\"></div></div>\\n    </div>\\n  </div>\\n</div>`;
        content = content.substring(0, start1) + leftHtml + content.substring(end1);
        console.log("Replaced left card in services");
    }
}

// Right card replace
const m2 = content.indexOf("what-we-do-image-2.png");
if (m2 > -1) {
    // Wait, the right card might have a different elementor ID on the Services page!
    // Let me find the actual ID first.
    const start2 = content.lastIndexOf("<div class=\\\"elementor-element", m2);
    // Find the enclosing widget div
    const widgetStart = content.lastIndexOf("<div class=\\\"elementor-element", m2);
    const end2 = content.indexOf("</div>", m2) + 6;
    if (widgetStart > -1 && end2 > widgetStart) {
        const rightHtml = `<div class=\\\"custom-wwd-card custom-wwd-right\\\">\\n  <h2 style=\\\"color: #fff; font-size: 48px; margin: 0 0 16px 0;\\\">300+</h2>\\n  <p style=\\\"font-size: 18px; line-height: 1.5; margin: 0 0 30px 0; opacity: 0.9;\\\">Successful Digital Campaigns Delivered across various industries</p>\\n  <a href=\\\"/contact\\\" class=\\\"custom-wwd-btn\\\">Grow Your Business &rarr;</a>\\n</div>`;
        content = content.substring(0, widgetStart) + rightHtml + content.substring(end2);
        console.log("Replaced right card in services");
    }
}

fs.writeFileSync(file, content);
console.log("Done");
