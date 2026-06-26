const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const newPhone = '(+91) 9599 34 2525';
const newAddress = 'F-111, 2nd floor, Sector 8, Noida, U.P.-201301';
const newEmail1 = 'info@sprintdigitech.com';
const newEmail2 = 'digitechsprint@gmail.com';

const oldEmails = ['info@domain.com', 'support@example.com', 'info@domainname.com'];
const oldPhones = ['(+123) 456 789', '+123 456 789'];
const oldAddresses = ['123 Main Street, City, State', 'Unit No. 1005, Tower-A, ITHUM TOWER, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309'];

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            updateContactInfo(fullPath);
        }
    }
}

function updateContactInfo(pagePath) {
    let content = fs.readFileSync(pagePath, 'utf8');
    const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
    
    if (!content.includes(searchStr)) return;
    
    let changed = false;
    
    const matches = [...content.matchAll(/dangerouslySetInnerHTML=\{\{ __html: "/g)];
    for (let m = matches.length - 1; m >= 0; m--) {
        let startIndex = matches[m].index + searchStr.length;
        let endIndex = content.indexOf('" }}', startIndex);
        if (endIndex === -1) continue;
        
        let html = content.substring(startIndex, endIndex);
        
        // Fast check before parsing with cheerio (which is slow)
        let needsUpdate = false;
        oldEmails.forEach(e => { if (html.includes(e)) needsUpdate = true; });
        oldPhones.forEach(p => { if (html.includes(p)) needsUpdate = true; });
        oldAddresses.forEach(a => { if (html.includes(a)) needsUpdate = true; });
        // Also check if we already replaced some but not others, just let cheerio parse if we suspect any old text
        
        if (!needsUpdate) continue;

        let unescapedHtml = html.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        const $ = cheerio.load(unescapedHtml, null, false);
        
        let chunkChanged = false;

        // Replace text in all elements
        // Text nodes are tricky in Cheerio. It's easier to iterate over elements that contain text.
        $('*').each((i, el) => {
            if (el.type === 'tag') {
                const node = $(el);
                // We only want to replace if this node directly contains the text, 
                // so we don't accidentally replace inner HTML of parents
                
                // For a tags (links)
                if (el.tagName === 'a') {
                    let text = node.text().trim();
                    let href = node.attr('href') || '';
                    let updated = false;
                    
                    oldEmails.forEach(e => {
                        if (text === e || text.includes(e)) {
                            node.text(text.replace(e, newEmail1));
                            updated = true;
                        }
                        if (href.includes(e)) {
                            node.attr('href', href.replace(e, newEmail1));
                            updated = true;
                        }
                    });
                    
                    oldPhones.forEach(p => {
                        if (text === p || text.includes(p)) {
                            node.text(text.replace(p, newPhone));
                            updated = true;
                        }
                        // if href is tel:
                        if (href.includes('123456789') || href.includes('123') || href.includes('456')) {
                            // simplistic replacement for tel
                            node.attr('href', `tel:${newPhone.replace(/[^\d+]/g, '')}`);
                            updated = true;
                        }
                    });
                    
                    if (updated) chunkChanged = true;
                }
                
                // For p, span, h2, h3, li
                if (['p', 'span', 'h2', 'h3', 'li', 'div'].includes(el.tagName)) {
                    // Check if it has no children tags, just text
                    if (node.children().length === 0 || (node.children().length === 1 && node.children()[0].tagName === 'br')) {
                        let text = node.html(); // use html to preserve br if any
                        if (!text) return;
                        
                        let updated = false;
                        
                        oldEmails.forEach(e => {
                            if (text.includes(e)) {
                                // Special case for Contact Us page where it has just the email inside a p
                                // We can append the second email with a <br>
                                if (pagePath.includes('contact-us') && el.tagName === 'p' && text.trim() === e) {
                                    node.html(`${newEmail1}<br>${newEmail2}`);
                                } else {
                                    node.html(text.replace(e, newEmail1));
                                }
                                updated = true;
                                text = node.html();
                            }
                        });
                        
                        oldPhones.forEach(p => {
                            if (text.includes(p)) {
                                node.html(text.replace(p, newPhone));
                                updated = true;
                                text = node.html();
                            }
                        });
                        
                        oldAddresses.forEach(a => {
                            if (text.includes(a)) {
                                node.html(text.replace(a, newAddress));
                                updated = true;
                                text = node.html();
                            }
                        });
                        
                        if (updated) chunkChanged = true;
                    }
                }
            }
        });
        
        if (chunkChanged) {
            let newHtml = $.html();
            newHtml = newHtml.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
            content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
            changed = true;
        }
    }
    
    if (changed) {
        fs.writeFileSync(pagePath, content, 'utf8');
        console.log(`Updated contact info in: ${pagePath}`);
    }
}

console.log('Starting global contact info replacement...');
processDir(path.join(__dirname, 'src', 'app'));
console.log('Finished updating contact info.');
