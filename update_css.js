const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/custom-why-choose.css';

const css = \
.custom-wcu-section { padding: 80px 20px; background-color: transparent; box-sizing: border-box; }
.custom-wcu-container { max-width: 1320px; margin: 0 auto; display: flex; flex-direction: column; }
.custom-wcu-row { display: flex; flex-direction: column; gap: 40px; }
@media (min-width: 992px) { .custom-wcu-row { flex-direction: row; align-items: stretch; } }
.custom-wcu-left, .custom-wcu-right { flex: 1; width: 100%; }
@media (min-width: 992px) { .custom-wcu-left, .custom-wcu-right { width: 50%; } .custom-wcu-left { padding-right: 40px; } }
.custom-wcu-pill { display: inline-flex; align-items: center; gap: 8px; background: rgba(128,128,128,0.1); border: 1px solid rgba(128,128,128,0.2); padding: 6px 16px; border-radius: 50px; margin-bottom: 24px; }
.custom-wcu-pill-dot { width: 8px; height: 8px; border-radius: 50%; background-color: var(--e-global-color-primary, #725DA7); }
.custom-wcu-pill-text { font-size: 14px; font-weight: 700; color: inherit; opacity: 0.9; }
.custom-wcu-heading { font-size: 42px; font-weight: 900; color: inherit; line-height: 1.15; margin: 0 0 20px 0; }
@media (min-width: 768px) { .custom-wcu-heading { font-size: 48px; } }
.custom-wcu-desc { font-size: 17px; color: inherit; opacity: 0.8; line-height: 1.6; margin: 0 0 30px 0; max-width: 500px; }
.custom-wcu-highlight { background: rgba(128,128,128,0.1); border-radius: 12px; padding: 24px; border-left: 6px solid var(--e-global-color-primary, #725DA7); display: flex; align-items: flex-start; gap: 20px; margin-bottom: 40px; }
.custom-wcu-hl-icon { width: 48px; height: 48px; background: var(--e-global-color-primary, #725DA7); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.custom-wcu-hl-icon svg { width: 24px; height: 24px; fill: #fff; }
.custom-wcu-hl-content h3 { margin: 0 0 8px 0; font-size: 20px; font-weight: 700; color: inherit; }
.custom-wcu-hl-content p { margin: 0; font-size: 15px; color: inherit; opacity: 0.8; line-height: 1.5; }
.custom-wcu-stats { display: flex; flex-wrap: wrap; align-items: center; gap: 30px; padding: 24px 0; border-top: 1px solid rgba(128,128,128,0.2); border-bottom: 1px solid rgba(128,128,128,0.2); margin-bottom: 40px; }
.custom-wcu-stat-item h4 { margin: 0 0 4px 0; font-size: 32px; font-weight: 900; color: inherit; }
.custom-wcu-stat-item p { margin: 0; font-size: 14px; font-weight: 600; color: inherit; opacity: 0.8; }
.custom-wcu-divider { width: 1px; height: 40px; background: rgba(128,128,128,0.2); display: none; }
@media (min-width: 640px) { .custom-wcu-divider { display: block; } }
.custom-wcu-btn { display: inline-flex; align-items: center; gap: 8px; background: var(--e-global-color-primary, #725DA7); color: #fff; font-weight: 700; padding: 14px 32px; border-radius: 8px; text-decoration: none; transition: opacity 0.3s; }
.custom-wcu-btn:hover { opacity: 0.85; }
.custom-wcu-btn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.custom-wcu-images { display: flex; flex-direction: column; gap: 24px; height: 100%; }
.custom-wcu-img-top { position: relative; width: 100%; height: 300px; border-radius: 20px; overflow: hidden; }
.custom-wcu-img-top img, .custom-wcu-img-bl img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
.custom-wcu-img-top:hover img, .custom-wcu-img-bl:hover img { transform: scale(1.05); }
.custom-wcu-tags-overlay { position: absolute; bottom: 20px; left: 0; width: 100%; display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; padding: 0 10px; }
.custom-wcu-tag-over { background: rgba(0, 0, 0, 0.4); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.2); color: #fff; font-size: 13px; font-weight: 500; padding: 6px 16px; border-radius: 4px; }
.custom-wcu-img-bottom { display: grid; grid-template-columns: 1fr; gap: 24px; }
@media (min-width: 640px) { .custom-wcu-img-bottom { grid-template-columns: 1fr 1fr; } }
.custom-wcu-img-bl { width: 100%; height: 280px; border-radius: 20px; overflow: hidden; }
.custom-wcu-card-br { background: var(--e-global-color-primary, #725DA7); border-radius: 20px; padding: 30px; display: flex; flex-direction: column; justify-content: flex-end; position: relative; height: 280px; }
.custom-wcu-card-icon { position: absolute; top: 30px; left: 30px; width: 60px; height: 60px; background: rgba(255,255,255,0.15); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
.custom-wcu-card-icon svg { width: 32px; height: 32px; fill: #fff; }
.custom-wcu-card-br h3 { margin: 0 0 10px 0; color: #fff; font-size: 22px; font-weight: 700; }
.custom-wcu-card-br p { margin: 0; color: rgba(255,255,255,0.9); font-size: 15px; line-height: 1.5; }
.custom-wcu-footer { margin-top: 60px; padding-top: 40px; border-top: 1px solid rgba(128,128,128,0.2); display: flex; flex-direction: column; align-items: center; gap: 24px; }
.custom-wcu-ft-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
.custom-wcu-ft-tag { display: inline-flex; align-items: center; gap: 8px; padding: 8px 20px; border-radius: 50px; border: 1px solid rgba(128,128,128,0.2); background: rgba(128,128,128,0.05); box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
.custom-wcu-ft-tag-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--e-global-color-primary, #725DA7); }
.custom-wcu-ft-tag-text { font-size: 14px; font-weight: 700; color: inherit; opacity: 0.9; }
.custom-wcu-contact { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; }
.custom-wcu-avatars { display: flex; align-items: center; }
.custom-wcu-avatars img { width: 36px; height: 36px; border-radius: 50%; border: 2px solid transparent; object-fit: cover; margin-right: -10px; }
.custom-wcu-phone-icon { width: 36px; height: 36px; border-radius: 50%; background: var(--e-global-color-primary, #725DA7); border: 2px solid transparent; display: flex; align-items: center; justify-content: center; z-index: 10; }
.custom-wcu-phone-icon svg { width: 16px; height: 16px; fill: #fff; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.custom-wcu-contact-text { font-size: 15px; color: inherit; font-weight: 500; margin: 0; opacity: 0.9; }
.custom-wcu-contact-text a { color: var(--e-global-color-primary, #725DA7); font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
.custom-wcu-contact-text a:hover { opacity: 0.8; }
\;
fs.writeFileSync(file, css);
console.log('CSS updated successfully.');
