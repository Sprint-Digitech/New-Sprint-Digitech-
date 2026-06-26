const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            updateFooter(fullPath);
        }
    }
}

function updateFooter(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    
    if (!content.includes(searchStr)) return;
    
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    if (matches.length === 0) return;
    
    let pageChanged = false;

    // We process from the end to the beginning so that string replacements don't mess up the indices
    for (let m = matches.length - 1; m >= 0; m--) {
        let startIndex = matches[m].index + searchStr.length;
        let endIndex = content.indexOf('" }}', startIndex);
        if (endIndex === -1) continue;
        
        let html = content.substring(startIndex, endIndex);

        // Only process this chunk if it contains the text we want to replace
        if (!html.includes('Ready to talk?') && !html.includes('Smart, scalable SEO solutions') && !html.includes('Houston, We Have a Solution!') && !html.includes('Unit No. 1005')) {
            continue;
        }

        let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        const $ = cheerio.load(unescapedHtml, null, false);
        
        let chunkChanged = false;

        // 1. Update CTA / Ready to talk
        const readyToTalkH2 = $('h2').filter((i, el) => $(el).text().includes('Ready to talk?'));
        if (readyToTalkH2.length) {
            readyToTalkH2.text('Houston, We Have a Solution!');
            if (!readyToTalkH2.next().is('p.cta-desc')) {
                readyToTalkH2.after('<p class="cta-desc" style="color: white; margin-top: 15px;">At Sprint Digitech, we\'re here to help brand your digital presence. Whether you have a question, need a consultation, or want to discuss your project, our team is ready to assist. Reach out to us through the contact form, email, or phone. We flex ourselves on quick responses and personalized service.</p>');
            }
            chunkChanged = true;
        }

        // 2. Update Footer Text (Address)
        const smartText = $('p').filter((i, el) => $(el).text().includes('Smart, scalable SEO solutions'));
        if (smartText.length) {
            smartText.text('Unit No. 1005, Tower-A, ITHUM TOWER, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309');
            chunkChanged = true;
        }

        if (chunkChanged) {
            let newHtml = $.html();
            newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
            content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
            pageChanged = true;
        }
    }
    
    if (pageChanged) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Updated footer in: ${pagePath}`);
    }
}

console.log('Starting global footer update...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished updating footers.');
