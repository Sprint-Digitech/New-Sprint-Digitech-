const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            removeTestimonialLink(fullPath);
        }
    }
}

function removeTestimonialLink(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    const searchRegex = /<li[^>]*>\s*<a href="\/testimonials"[^>]*>Testimonials<\/a>\s*<\/li>/g;
    
    // Also try matching encoded or different formats just in case
    // In React dangerouslySetInnerHTML, the HTML is a string.
    // Let's use a simpler string replace if it matches the exact HTML structure found in earlier grep.
    
    // The exact HTML from previous grep looks like:
    // <li id="menu-item-6052" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-6052 nav-item elementskit-mobile-builder-content" data-vertical-menu="750px"><a href="/testimonials" class=" dropdown-item">Testimonials</a>	</li>
    
    let changed = false;
    
    const regex1 = /<li[^>]*>\s*<a href="\\?\/testimonials"[^>]*>Testimonials<\/a>\s*\\?t?<\/li>/g;
    
    if (content.match(regex1)) {
        content = content.replace(regex1, '');
        changed = true;
    }
    
    // Sometimes it's escaped differently
    const regex2 = /<li id=\\"menu-item-6052\\"[^>]*><a href=\\"\/testimonials\\"[^>]*>Testimonials<\/a>\\t<\/li>/g;
    if (content.match(regex2)) {
        content = content.replace(regex2, '');
        changed = true;
    }

    // Let's do a more robust cheerio approach if regex fails
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    if (content.includes(searchStr)) {
        let localChanged = false;
        const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
        for (let m = matches.length - 1; m >= 0; m--) {
            let startIndex = matches[m].index + searchStr.length;
            let endIndex = content.indexOf('" }}', startIndex);
            if (endIndex === -1) continue;
            
            let html = content.substring(startIndex, endIndex);
            if (!html.includes('Testimonials')) continue;
            
            let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
            
            // Just use simple string replacement on the unescaped HTML to be safe
            // We want to remove the entire <li> containing the link to /testimonials
            const liStartMatch = unescapedHtml.match(/<li[^>]*>(?=[^<]*<a[^>]*href="\/testimonials"[^>]*>Testimonials<\/a>)/);
            if (liStartMatch) {
                const liStart = liStartMatch.index;
                const liEnd = unescapedHtml.indexOf('</li>', liStart) + 5;
                if (liEnd > 4) {
                    const before = unescapedHtml.substring(0, liStart);
                    const after = unescapedHtml.substring(liEnd);
                    unescapedHtml = before + after;
                    
                    let newHtml = unescapedHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
                    content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
                    localChanged = true;
                    changed = true;
                }
            }
        }
    }
    
    if (changed) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Removed Testimonials link from: ${pagePath}`);
    }
}

console.log('Starting global Testimonials link removal...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished.');
