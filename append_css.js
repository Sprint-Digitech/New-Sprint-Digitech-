const fs = require("fs");
const file = "d:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/custom-why-choose.css";
let css = fs.readFileSync(file, "utf8");
css += `
.custom-wwd-card {
  border-radius: 20px;
  padding: 40px;
  height: 350px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
}
.custom-wwd-left {
  background: #1e1e24;
  border: 1px solid rgba(255,255,255,0.05);
}
.custom-wwd-left h3 {
  color: #fff;
  font-size: 22px;
  margin: 0 0 8px 0;
}
.custom-wwd-left p {
  color: rgba(255,255,255,0.6);
  font-size: 15px;
  margin: 0 0 30px 0;
}
.custom-wwd-stats {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.wwd-stat {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}
.wwd-label {
  font-size: 14px;
  color: rgba(255,255,255,0.8);
}
.wwd-value {
  font-size: 16px;
  font-weight: 700;
}
.wwd-bar {
  width: 100%;
  height: 6px;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  margin-top: 10px;
  overflow: hidden;
}
.wwd-fill {
  height: 100%;
  border-radius: 10px;
}
.custom-wwd-right {
  background: #725DA7;
  color: #fff;
}
.custom-wwd-right h2 {
  font-size: 48px;
  margin: 0 0 16px 0;
  color: #fff;
}
.custom-wwd-right p {
  font-size: 18px;
  line-height: 1.5;
  margin: 0 0 30px 0;
  opacity: 0.9;
}
.custom-wwd-btn {
  display: inline-block;
  padding: 12px 24px;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 50px;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  align-self: flex-start;
  transition: 0.3s;
}
.custom-wwd-btn:hover {
  background: #fff;
  color: #725DA7;
}
`;
fs.writeFileSync(file, css);
console.log("Appended CSS for WWD cards");
