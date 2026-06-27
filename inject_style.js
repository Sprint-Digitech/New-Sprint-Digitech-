const fs = require('fs');
let layout = fs.readFileSync('src/app/layout.tsx', 'utf8');

const styleBlock = `
        <style dangerouslySetInnerHTML={{ __html: \`
          /* DAY MODE OVERRIDES FORCED */
          body.day-mode {
            background-color: #B2BED6 !important;
            color: #051F2D !important;
          }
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
          
          /* Headings */
          body.day-mode h1, body.day-mode h2, body.day-mode h3, 
          body.day-mode h4, body.day-mode h5, body.day-mode h6,
          body.day-mode .elementor-heading-title,
          body.day-mode .custom-wcu-title,
          body.day-mode .custom-fnd-title {
            color: #04326D !important;
          }

          body.day-mode p, body.day-mode span,
          body.day-mode .elementor-text-editor,
          body.day-mode .custom-wcu-desc,
          body.day-mode .custom-fnd-role,
          body.day-mode .elementor-icon-box-description,
          body.day-mode .elementor-post__excerpt {
            color: #051F2D !important;
          }

          /* Remove dark backgrounds */
          body.day-mode .elementor-section,
          body.day-mode .e-con,
          body.day-mode .elementor-background-overlay,
          body.day-mode .custom-wcu-section,
          body.day-mode .custom-fnd-section {
            background-color: transparent !important;
            background-image: none !important;
          }

          /* Force cards to be light */
          body.day-mode .custom-wcu-card,
          body.day-mode .custom-fnd-card,
          body.day-mode .custom-wwd-card,
          body.day-mode .elementor-widget-icon-box .elementor-icon-box-wrapper,
          body.day-mode .elementor-widget-icon-box.elementor-position-left,
          body.day-mode .elementor-widget-icon-box.elementor-position-right,
          body.day-mode .awaiken-icon-box,
          body.day-mode .elementor-post,
          body.day-mode .team-item .elementor-widget-icon-box,
          body.day-mode .elementor-widget-icon-box {
            background: rgba(255, 255, 255, 0.7) !important;
            background-color: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid #97C6E0 !important;
            border-radius: 12px !important;
          }

          /* Ensure text inside cards is readable */
          body.day-mode .elementor-widget-icon-box .elementor-icon-box-title,
          body.day-mode .elementor-widget-icon-box .elementor-icon-box-description {
            color: #051F2D !important;
          }

          /* Header */
          body.day-mode .ekit-template-content-header {
            background-color: #B2BED6 !important;
          }
          body.day-mode .elementskit-navbar-nav > li > a {
            color: #04326D !important;
            font-weight: 700 !important;
          }

          /* Footer */
          body.day-mode .ekit-template-content-footer,
          body.day-mode .ekit-template-content-footer .elementor-section,
          body.day-mode .ekit-template-content-footer .e-con {
            background-color: #97C6E0 !important;
          }
          body.day-mode .ekit-template-content-footer *,
          body.day-mode .ekit-template-content-footer h2,
          body.day-mode .ekit-template-content-footer h3,
          body.day-mode .ekit-template-content-footer p,
          body.day-mode .ekit-template-content-footer a {
            color: #04326D !important;
          }

          /* Buttons */
          body.day-mode .elementor-button {
            background: #0038BD !important;
            background-color: #0038BD !important;
            color: #fff !important;
          }
        \`} />}
`;

if (!layout.includes('/* DAY MODE OVERRIDES FORCED */')) {
    layout = layout.replace('</body>', styleBlock + '\n      </body>');
    fs.writeFileSync('src/app/layout.tsx', layout, 'utf8');
    console.log("Injected forced style tag into layout.tsx");
} else {
    console.log("Style tag already exists in layout.tsx");
}
