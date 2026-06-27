const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

// The user said the header is too thick. In Elementor, the main header container often has padding like 20px 0px or even more.
// And the logo might have a large min-height.
// I'll add a CSS rule to force the header to have less padding.

const headerFix = `
/* Global header height reduction */
.ekit-template-content-header .elementor-element[data-element_type="container"] {
    padding-top: 10px !important;
    padding-bottom: 10px !important;
    min-height: auto !important;
}

/* Also reduce logo size if it's contributing to height */
.ekit-template-content-header .ata-site-logo-img {
    max-height: 50px !important;
}

/* Make sure the nav menu doesn't add crazy margin/padding */
.ekit-template-content-header .elementskit-navbar-nav > li > a {
    padding-top: 15px !important;
    padding-bottom: 15px !important;
}
`;

if (!css.includes('Global header height reduction')) {
    css += '\n' + headerFix;
    fs.writeFileSync('src/app/globals.css', css, 'utf8');
    console.log("Added header height reduction to globals.css.");
} else {
    console.log("Already added.");
}
