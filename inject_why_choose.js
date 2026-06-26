const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const startStr = '<div class=\\"elementor-element elementor-element-1116254 why-choose-us e-flex e-con-boxed e-con e-child\\"';
const endStr = '<div class=\\"elementor-element elementor-element-322b719 e-flex e-con-boxed e-con e-parent\\"';

let startIndex = content.indexOf(startStr);
let endIndex = content.indexOf(endStr, startIndex);

if (startIndex === -1 || endIndex === -1) {
    console.log('Bounds not found');
    process.exit(1);
}

const rawHTML = \
<section class="custom-wcu-section">
  <div class="custom-wcu-container">
    <div class="custom-wcu-row">
      <!-- Left -->
      <div class="custom-wcu-left">
        <div class="custom-wcu-pill">
          <div class="custom-wcu-pill-dot"></div>
          <span class="custom-wcu-pill-text">Why Choose Us</span>
        </div>
        <h2 class="custom-wcu-heading">Expert driven digital solutions built for efficiency & trust</h2>
        <p class="custom-wcu-desc">We are committed to delivering reliable, high-quality digital marketing solutions you can trust. With expert guidance, advanced strategies, and end-to-end support.</p>
        
        <div class="custom-wcu-highlight">
          <div class="custom-wcu-hl-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <div class="custom-wcu-hl-content">
            <h3>Trusted Growth Partner</h3>
            <p>We deliver reliable marketing solutions through expert planning, quality execution, and ongoing support.</p>
          </div>
        </div>

        <div class="custom-wcu-stats">
          <div class="custom-wcu-stat-item">
            <h4>1K+</h4>
            <p>Happy Clients</p>
          </div>
          <div class="custom-wcu-divider"></div>
          <div class="custom-wcu-stat-item">
            <h4>+</h4>
            <p>Revenue Generated</p>
          </div>
          <div class="custom-wcu-divider"></div>
          <div class="custom-wcu-stat-item">
            <h4>100+</h4>
            <p>Successful Campaigns</p>
          </div>
        </div>

        <a href="/about-us" class="custom-wcu-btn">
          Learn More
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </a>
      </div>
      
      <!-- Right -->
      <div class="custom-wcu-right custom-wcu-images">
        <div class="custom-wcu-img-top">
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Team collaborating">
          <div class="custom-wcu-tags-overlay">
            <span class="custom-wcu-tag-over">SEO Services</span>
            <span class="custom-wcu-tag-over">Performance Ads</span>
            <span class="custom-wcu-tag-over">UI/UX Design</span>
            <span class="custom-wcu-tag-over">Content Strategy</span>
          </div>
        </div>
        
        <div class="custom-wcu-img-bottom">
          <div class="custom-wcu-img-bl">
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Professional working">
          </div>
          <div class="custom-wcu-card-br">
            <div class="custom-wcu-card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            </div>
            <h3>Long Term Support</h3>
            <p>We provide dependable after sales support to ensure your growth continues uninterrupted.</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Footer -->
    <div class="custom-wcu-footer">
      <div class="custom-wcu-ft-tags">
        <div class="custom-wcu-ft-tag"><div class="custom-wcu-ft-tag-dot"></div><span class="custom-wcu-ft-tag-text">Digital Strategy</span></div>
        <div class="custom-wcu-ft-tag"><div class="custom-wcu-ft-tag-dot"></div><span class="custom-wcu-ft-tag-text">Social Media</span></div>
        <div class="custom-wcu-ft-tag"><div class="custom-wcu-ft-tag-dot"></div><span class="custom-wcu-ft-tag-text">Paid Advertising</span></div>
        <div class="custom-wcu-ft-tag"><div class="custom-wcu-ft-tag-dot"></div><span class="custom-wcu-ft-tag-text">Brand Identity</span></div>
      </div>
      <div class="custom-wcu-contact">
        <div class="custom-wcu-avatars">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Avatar">
          <div class="custom-wcu-phone-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
        </div>
        <p class="custom-wcu-contact-text">
          Let\\'s make something great work together. <a href="/contact">Get Free Quote</a>
        </p>
      </div>
    </div>
  </div>
</section>
\;

// Replace double quotes with escaped double quotes because it's going inside a string literal
let escapedHTML = rawHTML.replace(/"/g, '\\\\\\"').replace(/\\n/g, '\\\\n').replace(/'/g, '\\\\''); // Wait, replacing ' with \\' just in case.

// Actually, it's inside \dangerouslySetInnerHTML={{ __html: "\\n\\n... "\
// So we just need to replace " with \\" and \n with \\n
escapedHTML = rawHTML.replace(/"/g, '\\"').replace(/\\n/g, '\\n');

let newContent = content.substring(0, startIndex) + escapedHTML + content.substring(endIndex);
fs.writeFileSync(file, newContent);
console.log('Injection successful.');
