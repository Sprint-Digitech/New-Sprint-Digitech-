const fs = require('fs');
const path = require('path');

const fbPath = 'M3.1875 10.7098V18.1875H7.26562V10.7098H10.3066L10.9395 7.27148H7.26562V6.05508C7.26562 4.2375 7.9793 3.54141 9.82148 3.54141C10.3945 3.54141 10.8551 3.55547 11.1223 3.58359V0.465234C10.6195 0.328125 9.38906 0.1875 8.67891 0.1875C4.9207 0.1875 3.1875 1.96289 3.1875 5.79141V7.27148H0.867188V10.7098H3.1875Z';
const igPath = 'M9.00206 4.57253C6.44756 4.57253 4.38709 6.633 4.38709 9.1875C4.38709 11.742 6.44756 13.8025 9.00206 13.8025C11.5566 13.8025 13.617 11.742 13.617 9.1875C13.617 6.633 11.5566 4.57253 9.00206 4.57253ZM9.00206 12.1878C7.35128 12.1878 6.00173 10.8423 6.00173 9.1875C6.00173 7.5327 7.34726 6.18717 9.00206 6.18717C10.6569 6.18717 12.0024 7.5327 12.0024 9.1875C12.0024 10.8423 10.6528 12.1878 9.00206 12.1878ZM14.8822 4.38375C14.8822 4.98221 14.4003 5.46018 13.8058 5.46018C13.2074 5.46018 12.7294 4.97819 12.7294 4.38375C12.7294 3.78931 13.2114 3.30733 13.8058 3.30733C14.4003 3.30733 14.8822 3.78931 14.8822 4.38375ZM17.9388 5.47624C17.8705 4.03431 17.5412 2.75706 16.4848 1.70474C15.4325 0.652411 14.1552 0.323057 12.7133 0.25076C11.2272 0.166413 6.7729 0.166413 5.28679 0.25076C3.84888 0.319041 2.57163 0.648395 1.51528 1.70072C0.458942 2.75305 0.133604 4.0303 0.0613069 5.47223C-0.0230398 6.95834 -0.0230398 11.4126 0.0613069 12.8988C0.129588 14.3407 0.458942 15.6179 1.51528 16.6703C2.57163 17.7226 3.84486 18.0519 5.28679 18.1242C6.7729 18.2086 11.2272 18.2086 12.7133 18.1242C14.1552 18.056 15.4325 17.7266 16.4848 16.6703C17.5372 15.6179 17.8665 14.3407 17.9388 12.8988C18.0232 11.4126 18.0232 6.96235 17.9388 5.47624ZM16.0189 14.4933C15.7056 15.2805 15.0991 15.887 14.3079 16.2043C13.123 16.6743 10.3114 16.5658 9.00206 16.5658C7.69268 16.5658 4.87711 16.6703 3.69625 16.2043C2.90901 15.8911 2.30252 15.2846 1.98522 14.4933C1.51528 13.3084 1.62373 10.4969 1.62373 9.1875C1.62373 7.87812 1.5193 5.06254 1.98522 3.88169C2.2985 3.09445 2.905 2.48796 3.69625 2.17065C4.88112 1.70072 7.69268 1.80917 9.00206 1.80917C10.3114 1.80917 13.127 1.70474 14.3079 2.17065C15.0951 2.48394 15.7016 3.09043 16.0189 3.88169C16.4888 5.06656 16.3804 7.87812 16.3804 9.1875C16.3804 10.4969 16.4888 13.3125 16.0189 14.4933Z';
const piPath = 'M5.7543 12.0929C5.2818 14.5707 4.70453 16.9466 2.99453 18.1876C2.46684 14.442 3.76973 11.6292 4.37442 8.64302C3.34293 6.9063 4.49852 3.41177 6.67434 4.2731C9.35149 5.332 4.35613 10.7288 7.70969 11.4028C11.2113 12.1063 12.6404 5.32743 10.4695 3.12314C7.33211 -0.0602629 1.33727 3.05036 2.07449 7.60802C2.25379 8.72212 3.40516 9.06032 2.53469 10.5977C0.526564 10.1526 -0.0724986 8.56919 0.00449361 6.45806C0.128595 3.0022 3.10949 0.582745 6.09953 0.248058C9.88059 -0.175224 13.4293 1.63603 13.9193 5.19314C14.4713 9.20763 12.2125 13.5554 8.16953 13.2429C7.07336 13.1578 6.61352 12.6146 5.7543 12.0929Z';

const liPath = 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z';
const ytPath = 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z';

function generateIcon(name, url, pathData, vb) {
    return `<li class="elementor-repeater-item-${name}">
        <a href="${url}" aria-label="${name}" class="" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="19" viewBox="${vb}" fill="none">
                <path d="${pathData}" fill="url(#paint0_linear_${name})"></path>
                <defs>
                    <linearGradient id="paint0_linear_${name}" x1="18" y1="9" x2="0" y2="9" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#725DA7"></stop>
                        <stop offset="1" stop-color="#E79D42"></stop>
                    </linearGradient>
                </defs>
            </svg>
        </a>
    </li>`;
}

const newSocialHtml = `
${generateIcon('facebook', 'https://www.facebook.com/sprintdigitech', fbPath, '0 0 12 19')}
${generateIcon('instagram', 'https://www.instagram.com/sprintdigitech/', igPath, '0 0 18 19')}
${generateIcon('linkedin', 'https://www.linkedin.com/company/sprint-digitech/', liPath, '0 0 24 24')}
${generateIcon('youtube', 'https://www.youtube.com/@SprintDigitech', ytPath, '0 0 24 24')}
${generateIcon('pinterest', 'https://in.pinterest.com/sprintdigitech/', piPath, '0 0 14 19')}
`;

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            updateSocialIcons(fullPath);
        }
    }
}

function updateSocialIcons(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    
    // We need to replace the inner content of <ul class="ekit_social_media">
    // Since it's inside dangerouslySetInnerHTML, quotes might be escaped.
    
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    if (!content.includes(searchStr)) return;
    
    let changed = false;
    
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    for (let m = matches.length - 1; m >= 0; m--) {
        let startIndex = matches[m].index + searchStr.length;
        let endIndex = content.indexOf('" }}', startIndex);
        if (endIndex === -1) continue;
        
        let html = content.substring(startIndex, endIndex);
        if (!html.includes('ekit_social_media')) continue;
        
        let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        
        // Find the start and end of the UL contents
        const ulStart = unescapedHtml.indexOf('<ul class="ekit_social_media">');
        if (ulStart !== -1) {
            const ulEnd = unescapedHtml.indexOf('</ul>', ulStart);
            if (ulEnd !== -1) {
                // Replace everything between <ul...> and </ul>
                const before = unescapedHtml.substring(0, ulStart + '<ul class="ekit_social_media">'.length);
                const after = unescapedHtml.substring(ulEnd);
                unescapedHtml = before + newSocialHtml + after;
                
                let newHtml = unescapedHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
                content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
                changed = true;
            }
        }
    }
    
    if (changed) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Updated social links in: ${pagePath}`);
    }
}

console.log('Starting global social links update...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished updating social links.');
