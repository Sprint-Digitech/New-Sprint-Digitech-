const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx";
let content = fs.readFileSync(file, "utf8");

content = content.replace("Our proven SEO approach that <span>delivers results</span>", "Our expert Digital Marketing services that <span>drive growth</span>");
content = content.replace("Activity information", "Performance Marketing");
content = content.replace("Lorem ipsum", "Data-driven ROI");
content = content.replace(">12k+<", ">300+<");
content = content.replace("12,000+ top-ranking keyword across all campaigns", "Successful Digital Campaigns Delivered");
content = content.replace("Start Optimizing Now", "Grow Your Business");
content = content.replace("/wp-content/uploads/2025/08/what-we-do-image-3.jpg", "/middle-card-image.png");

fs.writeFileSync(file, content);
console.log("Updated What We Do section");
