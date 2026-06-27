const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

const dayModeCSS = `
/* --- Theme Toggle Button --- */
.theme-toggle-btn {
  position: fixed;
  bottom: 40px;
  left: 40px;
  background-color: #04326D;
  color: #fff;
  border: none;
  border-radius: 30px;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  z-index: 10000;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  transition: all 0.3s ease;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;
}
.theme-toggle-btn:hover {
  background-color: #0038BD;
  transform: translateY(-2px);
}
@media (max-width: 768px) {
  .theme-toggle-btn {
    bottom: 20px;
    left: 20px;
    padding: 8px 15px;
    font-size: 14px;
  }
}

/* --- DAY MODE CSS OVERRIDES --- */
body.day-mode {
  background-color: #B2BED6 !important;
  color: #051F2D !important; /* Midnight Blue for dark text */
}

/* Base Headings and Text */
body.day-mode h1, 
body.day-mode h2, 
body.day-mode h3, 
body.day-mode h4, 
body.day-mode h5, 
body.day-mode h6,
body.day-mode .elementor-heading-title,
body.day-mode .custom-wcu-title,
body.day-mode .custom-fnd-title {
  color: #04326D !important; /* Cobalt Blue for headings */
}

body.day-mode p, 
body.day-mode span,
body.day-mode .elementor-text-editor,
body.day-mode .custom-wcu-desc,
body.day-mode .custom-fnd-role {
  color: #051F2D !important;
}

/* Make backgrounds transparent where needed */
body.day-mode .elementor-section,
body.day-mode .e-con,
body.day-mode .elementor-background-overlay,
body.day-mode .custom-wcu-section,
body.day-mode .custom-fnd-section {
  background-color: transparent !important;
  background-image: none !important;
}

/* Fix specific dark boxes */
body.day-mode .custom-wcu-card,
body.day-mode .custom-fnd-card,
body.day-mode .elementor-widget-container,
body.day-mode .elementor-widget-icon-box .elementor-icon-box-content {
  background-color: transparent !important;
}

/* If any cards are too transparent, give them a baby blue tint */
body.day-mode .custom-wcu-card,
body.day-mode .custom-fnd-card {
  background-color: rgba(255, 255, 255, 0.5) !important;
  border-color: #97C6E0 !important;
}

/* Buttons and Highlights */
body.day-mode .elementor-button,
body.day-mode .custom-fnd-badge {
  background-color: #0038BD !important; /* Persian Blue */
  color: #ffffff !important;
}
body.day-mode .elementor-button:hover {
  background-color: #04326D !important;
}

/* Badges / Spans inside headings */
body.day-mode h1 span, 
body.day-mode h2 span {
  color: #0038BD !important; /* Persian Blue highlights */
}

/* Header/Nav overrides */
body.day-mode .ekit-template-content-header {
  background-color: #B2BED6 !important;
}
body.day-mode .elementskit-navbar-nav > li > a {
  color: #04326D !important;
  font-weight: 600;
}
body.day-mode .elementskit-navbar-nav > li > a:hover {
  color: #0038BD !important;
}

/* Footer overrides */
body.day-mode .ekit-template-content-footer {
  background-color: #97C6E0 !important; /* Baby Blue for footer background */
}
body.day-mode .ekit-template-content-footer h3,
body.day-mode .ekit-template-content-footer h4,
body.day-mode .ekit-template-content-footer a,
body.day-mode .ekit-template-content-footer p {
  color: #04326D !important;
}
`;

if (!css.includes('.theme-toggle-btn')) {
    fs.appendFileSync('src/app/globals.css', '\n' + dayModeCSS);
    console.log("Added Day Mode CSS to globals.css.");
} else {
    console.log("Day Mode CSS already exists.");
}
