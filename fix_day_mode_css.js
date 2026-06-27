const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

const startIndex = css.indexOf('/* --- DAY MODE CSS OVERRIDES --- */');
if (startIndex !== -1) {
    const newDayModeCSS = `/* --- DAY MODE CSS OVERRIDES --- */
body.day-mode {
  background-color: #B2BED6 !important; /* Mist Blue */
  color: #051F2D !important; /* Midnight Blue */
}

/* --- Base Text Overrides --- */
body.day-mode h1, 
body.day-mode h2, 
body.day-mode h3, 
body.day-mode h4, 
body.day-mode h5, 
body.day-mode h6,
body.day-mode .elementor-heading-title,
body.day-mode .custom-wcu-title,
body.day-mode .custom-fnd-title {
  color: #04326D !important; /* Cobalt Blue */
}

body.day-mode p, 
body.day-mode span,
body.day-mode .elementor-text-editor,
body.day-mode .custom-wcu-desc,
body.day-mode .custom-fnd-role,
body.day-mode .elementor-icon-box-description,
body.day-mode .elementor-post__excerpt,
body.day-mode .elementor-post-info__terms-list-item,
body.day-mode .elementor-post__read-more {
  color: #051F2D !important;
}

/* Fix Badges / Highlighted text in headings */
body.day-mode h1 span, 
body.day-mode h2 span,
body.day-mode h3 span {
  color: #0038BD !important; /* Persian Blue highlights */
}

/* --- Transparent Sections --- */
/* Remove dark backgrounds from main layout sections */
body.day-mode .elementor-section,
body.day-mode .e-con,
body.day-mode .elementor-background-overlay,
body.day-mode .custom-wcu-section,
body.day-mode .custom-fnd-section {
  background-color: transparent !important;
  background-image: none !important;
}

/* --- Fix Cards (Services, Founders, Blogs, What We Do) --- */
/* We force these elements to have a clean, day-mode appropriate background instead of remaining dark */
body.day-mode .custom-wcu-card,
body.day-mode .custom-fnd-card,
body.day-mode .custom-wwd-card,
body.day-mode .elementor-widget-icon-box .elementor-icon-box-wrapper,
body.day-mode .awaiken-icon-box,
body.day-mode .elementor-post,
body.day-mode .awaiken-project-widget .awaiken-portfolio-grid-item__content {
  background-color: rgba(255, 255, 255, 0.7) !important;
  border: 1px solid #97C6E0 !important;
  box-shadow: 0 4px 15px rgba(0, 56, 189, 0.1) !important;
  border-radius: 12px !important;
}

/* Ensure text inside cards is readable */
body.day-mode .custom-fnd-card h3,
body.day-mode .custom-fnd-card p,
body.day-mode .elementor-widget-icon-box .elementor-icon-box-title,
body.day-mode .elementor-widget-icon-box .elementor-icon-box-description {
  color: #051F2D !important;
}

/* --- Buttons --- */
body.day-mode .elementor-button,
body.day-mode .custom-fnd-badge {
  background-color: #0038BD !important; /* Persian Blue */
  color: #ffffff !important;
}
body.day-mode .elementor-button:hover {
  background-color: #04326D !important;
}

/* --- Header & Nav --- */
body.day-mode .ekit-template-content-header,
body.day-mode .ekit-template-content-header .elementor-section,
body.day-mode .ekit-template-content-header .e-con {
  background-color: #B2BED6 !important; /* Match Mist Blue background */
}

/* Force Nav Links to be readable (very high specificity) */
body.day-mode .elementskit-navbar-nav > li > a,
body.day-mode .elementskit-menu-container .elementskit-navbar-nav > li > a {
  color: #04326D !important;
  font-weight: 700 !important;
}
body.day-mode .elementskit-navbar-nav > li > a:hover {
  color: #0038BD !important;
}

/* --- Footer --- */
/* Force the entire footer to be Baby Blue so dark text is readable */
body.day-mode .ekit-template-content-footer,
body.day-mode .ekit-template-content-footer .elementor-section,
body.day-mode .ekit-template-content-footer .e-con {
  background-color: #97C6E0 !important; /* Baby Blue */
}
/* Ensure all text/links in the footer use the dark color */
body.day-mode .ekit-template-content-footer *,
body.day-mode .ekit-template-content-footer h1,
body.day-mode .ekit-template-content-footer h2,
body.day-mode .ekit-template-content-footer h3,
body.day-mode .ekit-template-content-footer h4,
body.day-mode .ekit-template-content-footer a,
body.day-mode .ekit-template-content-footer p,
body.day-mode .ekit-template-content-footer span {
  color: #04326D !important;
}
/* Except the social icons might need specific handling, but we let them be dark blue too */
`;

    css = css.substring(0, startIndex) + newDayModeCSS;
    fs.writeFileSync('src/app/globals.css', css, 'utf8');
    console.log("Updated Day Mode CSS successfully.");
} else {
    console.log("Could not find the starting index.");
}
