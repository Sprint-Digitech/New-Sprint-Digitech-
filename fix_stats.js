const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx";
let content = fs.readFileSync(file, "utf8");

content = content.replace("<h4>1K+</h4>\\n            <p>Happy Clients</p>", "<h4>250+</h4>\\n            <p>Projects Delivered</p>");
content = content.replace("<h4>\\$1M+</h4>\\n            <p>Revenue Generated</p>", "<h4>4.5x</h4>\\n            <p>Average ROAS Achieved</p>");
content = content.replace("<h4>100+</h4>\\n            <p>Successful Campaigns</p>", "<h4>98%</h4>\\n            <p>Client Retention Rate</p>");

fs.writeFileSync(file, content);
console.log("Stats updated");
