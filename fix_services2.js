const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/services/page.tsx";
let content = fs.readFileSync(file, "utf8");

const m1 = content.indexOf("what-we-do-image-1.png");
if (m1 > -1) {
    const start1 = content.lastIndexOf("<div class=\\\"elementor-element", m1);
    const end1 = content.indexOf("</div>", m1) + 6;
    if (start1 > -1 && end1 > start1) {
        const leftHtml = `<div class=\\\"custom-wwd-card custom-wwd-left\\\">\\n  <h3>Performance Marketing</h3>\\n  <p>Data-driven ROI Tracking</p>\\n  <div class=\\\"custom-wwd-stats\\\">\\n    <div class=\\\"wwd-stat\\\">\\n       <span class=\\\"wwd-label\\\">Target ROAS</span>\\n       <span class=\\\"wwd-value\\\" style=\\\"color: #e59a44;\\\">4.5x</span>\\n       <div class=\\\"wwd-bar\\\"><div class=\\\"wwd-fill\\\" style=\\\"width: 85%; background: #e59a44;\\\"></div></div>\\n    </div>\\n    <div class=\\\"wwd-stat\\\">\\n       <span class=\\\"wwd-label\\\">Conversion Rate</span>\\n       <span class=\\\"wwd-value\\\" style=\\\"color: #725DA7;\\\">+24%</span>\\n       <div class=\\\"wwd-bar\\\"><div class=\\\"wwd-fill\\\" style=\\\"width: 65%; background: #725DA7;\\\"></div></div>\\n    </div>\\n  </div>\\n</div>`;
        content = content.substring(0, start1) + leftHtml + content.substring(end1);
        console.log("Replaced left card in services");
    }
}

fs.writeFileSync(file, content);
console.log("Done");
