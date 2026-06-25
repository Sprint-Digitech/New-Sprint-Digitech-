const fs = require('fs');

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
    desc: "Are you struggling to get noticed online despite having a visually stunning website or software? We understand that aesthetics are important, but beauty without purpose is fleeting.",
    link: "/services/ui-ux-design",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2L2 7l10 5 10-5-10-5z\"></path><path d=\"M2 17l10 5 10-5\"></path><path d=\"M2 12l10 5 10-5\"></path></svg>"
  },
  {
    num: "03",
    title: "Graphic Design",
    desc: "Colour, art, and marketing – these aren't words at Sprint Digitech, they're the foundation of our graphic design philosophy. We understand that captivating visuals are the stone of effective marketing.",
    link: "/services/graphic-design",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"></path></svg>"
  },
  {
    num: "04",
    title: "Search Engine Optimisation (SEO)",
    desc: "As much as you don't like those expensive ads, we hate them too! Our SEO mastery will bring organic traffic, and a steady stream of high-quality users actively searching for what you offer.",
    link: "/services/search-optimization",
    img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"></line></svg>"
  },
  {
    num: "05",
    title: "Content Marketing",
    desc: "In today's digital world, content is king, but engaging content is a brand's secret weapon. Sprint Digitech writes content strategies that don't just inform, they narrate brand stories and fuel conversions…",
    link: "/services/content-marketing",
    img: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"></path><polyline points=\"14 2 14 8 20 8\"></polyline><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"></line><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"></line><polyline points=\"10 9 9 9 8 9\"></polyline></svg>"
  },
  {
    num: "06",
    title: "Social Media Marketing",
    desc: "Forget the historic marketing tactics! In today's social media world, engagement is everything. We're the fastest-growing social media powerhouse. We create strategic campaigns…",
    link: "/services/social-media-marketing",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"></path></svg>"
  },
  {
    num: "07",
    title: "Paid Advertising",
    desc: "PPC Company in Noida, specialises in data-driven pay-per-click (PPC) advertising campaigns that drive targeted traffic and maximize return on investment (ROI)…",
    link: "/services/paid-advertising",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"></line></svg>"
  },
  {
    num: "08",
    title: "Performance Marketing",
    desc: "Grow faster. Achieve more. Performance marketing is our key to achieving measurable results in record time. We don't do the guesswork. Sprint Digitech focuses on data-driven strategies.",
    link: "/services/performance-marketing",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"23 6 13.5 15.5 8.5 10.5 1 18\"></polyline><polyline points=\"17 6 23 6 23 12\"></polyline></svg>"
  }
];

function generateHtml(count, showHeader) {
  let cardsHtml = services.slice(0, count).map(s => `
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
  background-color: transparent;
  padding: 100px 20px;
  font-family: 'Sora', sans-serif;
  color: #ffffff;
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
  color: #ffffff;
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
  background-color: #ffffff;
  color: #0d2315;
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
  background-color: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 5px 20px rgba(0,0,0,0.2);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}
.repairit-card:hover {
  transform: translateY(-5px);
  border-color: #e79d42;
  box-shadow: 0 15px 30px rgba(231,157,66,0.1);
  background-color: rgba(255, 255, 255, 0.05);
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
  color: #ffffff;
  line-height: 1.3;
}
.repairit-card-desc {
  font-size: 16px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 25px;
  flex: 1;
}
.repairit-read-more {
  color: #ffffff;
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

  let headerHtml = showHeader ? `
    <div class="repairit-header-top">
      <div class="dot"></div>
      SERVICES
    </div>
    <div class="repairit-header">
      <h2>Our Core Services</h2>
      <a href="/services" class="repairit-view-all">View All Services</a>
    </div>
  ` : '';

  return `
<section class="repairit-services-section">
  ${css}
  <div class="repairit-container">
    ${headerHtml}
    <div class="repairit-grid">
      ${cardsHtml}
    </div>
  </div>
</section>
`;
}

function updateFile(filePath, count, showHeader) {
  let a = fs.readFileSync(filePath, 'utf8');

  let marker = '<div suppressHydrationWarning={true} dangerouslySetInnerHTML={{ __html: "';
  let htmlStart = a.indexOf(marker);
  if (htmlStart === -1) {
      marker = '<div dangerouslySetInnerHTML={{ __html: "';
      htmlStart = a.indexOf(marker);
  }

  if (htmlStart === -1) {
      console.error("Could not find start marker in " + filePath);
      return;
  }
  htmlStart += marker.length;

  let htmlEnd = a.indexOf('" }} />', htmlStart);
  let innerHtml = a.substring(htmlStart, htmlEnd);

  innerHtml = innerHtml.replace(/\\"/g, '"');

  let sectionStart = innerHtml.indexOf('<section class="repairit-services-section">');
  let sectionEnd = innerHtml.indexOf('</section>', sectionStart);

  if (sectionStart !== -1 && sectionEnd !== -1) {
      // Remove old section
      innerHtml = innerHtml.substring(0, sectionStart) + innerHtml.substring(sectionEnd + 10);
  } else {
      console.error("Could not find <section class='repairit-services-section'> in " + filePath + ". Was it not injected yet?");
      return;
  }

  let html = generateHtml(count, showHeader);

  // Insert the new section at the exact same location
  innerHtml = innerHtml.substring(0, sectionStart) + html + innerHtml.substring(sectionStart);

  innerHtml = innerHtml.replace(/\n/g, '').replace(/\r/g, '');
  innerHtml = innerHtml.replace(/"/g, '\\"');

  a = a.substring(0, htmlStart) + innerHtml + a.substring(htmlEnd);
  fs.writeFileSync(filePath, a);
  console.log("Successfully updated " + filePath + " with transparent background theme!");
}

updateFile('src/app/page.tsx', 3, true);
updateFile('src/app/services/page.tsx', 8, false);

