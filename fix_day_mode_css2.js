const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

const additionalRules = `
/* --- Fix Wrapper Backgrounds --- */
body.day-mode,
body.day-mode .elementor-7308,
body.day-mode .elementor-11,
body.day-mode .elementor-127,
body.day-mode .elementor-15,
body.day-mode .ekit-template-content-markup,
body.day-mode .elementor-location-header,
body.day-mode .elementor-location-footer,
body.day-mode [data-elementor-type="wp-page"] {
  background-color: #B2BED6 !important;
}

body.day-mode .ekit-template-content-footer,
body.day-mode .ekit-template-content-footer [data-elementor-type="wp-post"] {
  background-color: #97C6E0 !important;
}
`;

if (!css.includes('/* --- Fix Wrapper Backgrounds --- */')) {
    css = css + '\n' + additionalRules;
    fs.writeFileSync('src/app/globals.css', css, 'utf8');
    console.log("Added wrapper backgrounds override to globals.css.");
} else {
    console.log("Wrapper backgrounds override already exists.");
}
