const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx";
let content = fs.readFileSync(file, "utf8");

// Left card replace
const leftCardRegex = /<div class=\"elementor-element elementor-element-fddd4fa[^>]+>\s*<img[^>]+what-we-do-image-1\.png[^>]+>\s*<\/div>/g;
const leftCardHtml = `
<div class="custom-wwd-card custom-wwd-left">
  <h3>Performance Marketing</h3>
  <p>Data-driven ROI Tracking</p>
  <div class="custom-wwd-stats">
    <div class="wwd-stat">
       <span class="wwd-label">Target ROAS</span>
       <span class="wwd-value" style="color: #e59a44;">4.5x</span>
       <div class="wwd-bar"><div class="wwd-fill" style="width: 85%; background: #e59a44;"></div></div>
    </div>
    <div class="wwd-stat">
       <span class="wwd-label">Conversion Rate</span>
       <span class="wwd-value" style="color: #725DA7;">+24%</span>
       <div class="wwd-bar"><div class="wwd-fill" style="width: 65%; background: #725DA7;"></div></div>
    </div>
  </div>
</div>
`;
content = content.replace(leftCardRegex, leftCardHtml);

// Right card replace
const rightCardRegex = /<div class=\"elementor-element elementor-element-9cc19b9[^>]+>\s*<img[^>]+what-we-do-image-2\.png[^>]+>\s*<\/div>/g;
const rightCardHtml = `
<div class="custom-wwd-card custom-wwd-right">
  <h2>300+</h2>
  <p>Successful Digital Campaigns Delivered across various industries</p>
  <a href="/contact" class="custom-wwd-btn">Grow Your Business &rarr;</a>
</div>
`;
content = content.replace(rightCardRegex, rightCardHtml);

// Fix Heading
content = content.replace("Our proven SEO approach that <span>delivers results</span>", "Our expert Digital Marketing services that <span>drive growth</span>");

// Fix Middle Image
content = content.replace("/wp-content/uploads/2025/08/what-we-do-image-3.jpg", "/middle-card-image.png");

fs.writeFileSync(file, content);
console.log("Fixed What We Do HTML cards");
