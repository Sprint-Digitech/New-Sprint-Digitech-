const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace the text inside the HTML string in page.tsx using regex
// The HTML is embedded inside dangerouslySetInnerHTML so it has backslashes before quotes.

// 1. Enterprise -> Marketing, Organic Growth Accelertion -> Dead Sour
content = content.replace(/Enterprise<\\\/span>/g, 'Marketing<\\/span>');
content = content.replace(/Organic Growth Accelertion(?:\\n)?<\\\/h4>/g, 'Dead Sour<\\/h4>');
content = content.replace(/Organic Growth Insertion(?:\\n)?<\\\/h4>/g, 'Dead Sour<\\/h4>');
content = content.replace(/<p>Organic growth accelertion[^<]+<\\\/p>/g, '<p>Project Details Client: Dead Sour Category: Marketing... [&#8230;]<\\/p>');
content = content.replace(/<p>Organic growth insertion[^<]+<\\\/p>/gi, '<p>Project Details Client: Dead Sour Category: Marketing... [&#8230;]<\\/p>');

// 2. Content -> Paid Ads, Search Visibility Campaign -> Black Scale Media
content = content.replace(/Content<\\\/span>/g, 'Paid Ads<\\/span>');
content = content.replace(/Search Visibility Campaign(?:\\n)?<\\\/h4>/g, 'Black Scale Media<\\/h4>');
content = content.replace(/<p>Search visibility campaign[^<]+<\\\/p>/gi, '<p>Project Details Client: Black Scale Media Category: Paid Ads... [&#8230;]<\\/p>');

// 3. Analytics -> SEO, Click To Conversion SEO Plan -> Scoreplus
// Replace first Analytics with SEO
content = content.replace(/Analytics<\\\/span>/, 'SEO<\\/span>'); 
content = content.replace(/Click To Conversion SEO Plan(?:\\n)?<\\\/h4>/g, 'Scoreplus<\\/h4>');
content = content.replace(/<p>Click to conversion SEO plan[^<]+<\\\/p>/gi, '<p>Project Details Client: Scoreplus Category: SEO... [&#8230;]<\\/p>');

// 4. Analytics -> Website, SERP Dominance Plan -> Kalaakriti
// Replace second Analytics with Website
content = content.replace(/Analytics<\\\/span>/, 'Website<\\/span>');
content = content.replace(/SERP Dominance Plan(?:\\n)?<\\\/h4>/g, 'Kalaakriti<\\/h4>');
content = content.replace(/<p>SERP dominance plan[^<]+<\\\/p>/gi, '<p>Project Details Client: Kalaakriti Category: Website... [&#8230;]<\\/p>');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Regex replacements done');
