const fs = require('fs');

let a = fs.readFileSync('src/app/page.tsx', 'utf8');

let marker = '<div suppressHydrationWarning={true} dangerouslySetInnerHTML={{ __html: "';
let htmlStart = a.indexOf(marker);
if (htmlStart === -1) {
    console.error("Could not find start marker");
    process.exit(1);
}
htmlStart += marker.length;

let htmlEnd = a.indexOf('" }} />', htmlStart);
let innerHtml = a.substring(htmlStart, htmlEnd);

// Unescape innerHtml to work with it normally
innerHtml = innerHtml.replace(/\\"/g, '"');

// Now find and remove the old section
let sectionStart = innerHtml.indexOf('<section class="repairit-services-section">');
let sectionEnd = innerHtml.indexOf('</section>', sectionStart);
if (sectionStart !== -1 && sectionEnd !== -1) {
    innerHtml = innerHtml.substring(0, sectionStart) + innerHtml.substring(sectionEnd + 10);
}

const services = [
  {
    num: "01",
    title: "Website Design",
    desc: "Forget websites that are just a digital brochure! We create modern, user-friendly websites that go beyond aesthetics to wow visitors and convert them into loyal customers.",
    link: "/services/website-design",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"3\" y1=\"9\" x2=\"21\" y2=\"9\"></line><line x1=\"9\" y1=\"21\" x2=\"9\" y2=\"9\"></line></svg>"
  },
  {
    num: "02",
    title: "UI/UX Design",
    desc: "Bridging the creativity gap, we craft UI/UX designs that are as visually stunning as they are user-friendly, ensuring your digital presence truly shines.",
    link: "/services/ui-ux-design",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2L2 7l10 5 10-5-10-5z\"></path><path d=\"M2 17l10 5 10-5\"></path><path d=\"M2 12l10 5 10-5\"></path></svg>"
  },
  {
    num: "03",
    title: "Graphic Design",
    desc: "Colour, art, and marketing – these aren't words at Sprint Digitech, they're the foundation of our graphic design philosophy.",
    link: "/services/graphic-design",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"></path></svg>"
  }
];

let cardsHtml = services.map(s => `
  <div class="repairit-card">
    <div class="repairit-card-img">
      <img src="${s.img}" alt="${s.title}" />
      <div class="repairit-card-icon">${s.icon}</div>
    </div>
    <div class="repairit-card-body">
      <h3 class="repairit-card-title">${s.title}</h3>
      <p class="repairit-card-desc">${s.desc}</p>
      <a href="${s.link}" class="repairit-read-more">Read More <span class="arrow">&rarr;</span></a>
    </div>
  </div>
`).join('');

let css = `
<style>
.repairit-services-section {
  background-color: #ffffff;
  padding: 100px 20px;
  font-family: 'Sora', sans-serif;
  color: #32373c;
}
.repairit-container {
  max-width: 1200px;
  margin: 0 auto;
}
.repairit-header-top {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #e79d42;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 20px;
}
.repairit-header-top .dot {
  width: 8px;
  height: 8px;
  background-color: #e79d42;
  border-radius: 50%;
}
.repairit-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 60px;
  flex-wrap: wrap;
  gap: 20px;
}
.repairit-header h2 {
  font-size: 48px;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
  max-width: 600px;
  color: #000000;
}
.repairit-view-all {
  background-color: #e79d42;
  color: #ffffff;
  padding: 18px 36px;
  border-radius: 8px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
}
.repairit-view-all:hover {
  background-color: #32373c;
  color: #ffffff;
}
.repairit-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
@media(max-width: 991px) {
  .repairit-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media(max-width: 767px) {
  .repairit-grid {
    grid-template-columns: 1fr;
  }
  .repairit-header h2 {
    font-size: 32px;
  }
}
.repairit-card {
  background-color: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid #eaeaea;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}
.repairit-card:hover {
  transform: translateY(-5px);
  border-color: #e79d42;
  box-shadow: 0 15px 30px rgba(231,157,66,0.1);
}
.repairit-card-img {
  position: relative;
  height: 240px;
}
.repairit-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.repairit-card-icon {
  position: absolute;
  top: 30px;
  left: 30px;
  width: 50px;
  height: 50px;
  background-color: #e79d42;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 10px 20px rgba(231,157,66,0.2);
}
.repairit-card-body {
  padding: 30px;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.repairit-card-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 15px;
  color: #000000;
  line-height: 1.3;
}
.repairit-card-desc {
  font-size: 16px;
  line-height: 1.6;
  color: #555555;
  margin-bottom: 25px;
  flex: 1;
}
.repairit-read-more {
  color: #000000;
  font-weight: 700;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
  font-size: 16px;
}
.repairit-read-more:hover {
  color: #e79d42;
}
.repairit-read-more .arrow {
  color: #e79d42;
  font-size: 18px;
  transition: transform 0.3s;
}
.repairit-read-more:hover .arrow {
  transform: translateX(5px);
}
</style>
`;

let html = `
<section class="repairit-services-section">
  ${css}
  <div class="repairit-container">
    <div class="repairit-header-top">
      <div class="dot"></div>
      SERVICES
    </div>
    <div class="repairit-header">
      <h2>Our Core Services</h2>
      <a href="/services" class="repairit-view-all">View All Services</a>
    </div>
    <div class="repairit-grid">
      ${cardsHtml}
    </div>
  </div>
</section>
`;

// Insert after the why-choose-us element
let insertPoint = innerHtml.indexOf('<div class="elementor-element elementor-element-1116254 why-choose-us');
if (insertPoint !== -1) {
    innerHtml = innerHtml.substring(0, insertPoint) + html + innerHtml.substring(insertPoint);
} else {
    console.error("Could not find insertion point!");
    process.exit(1);
}

// Crucial step: remove all newlines from innerHtml so it doesn't break the JS string literal
innerHtml = innerHtml.replace(/\n/g, '').replace(/\r/g, '');

// Escape innerHtml
innerHtml = innerHtml.replace(/"/g, '\\"');

// Re-inject
a = a.substring(0, htmlStart) + innerHtml + a.substring(htmlEnd);
fs.writeFileSync('src/app/page.tsx', a);
console.log("Successfully injected the new Services section with 3 cards and theme colors!");
