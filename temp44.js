const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const searchStr = '<ul class="ekit_social_media">';
const endStr = '</ul>';
const startIdx = content.indexOf(searchStr);
if (startIdx !== -1) {
    const endIdx = content.indexOf(endStr, startIdx);
    const html = content.substring(startIdx, endIdx + endStr.length);
    fs.writeFileSync('social_icons.html', html);
    console.log('Saved to social_icons.html');
} else {
    console.log('Could not find ekit_social_media');
}
