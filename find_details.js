const fs = require('fs');
const a = fs.readFileSync('src/app/page.tsx', 'utf8');

const funfactRegex = /elementskit-funfact-number[^\>]*>([^<]+)<\/span>[\s\S]*?<span class="elementskit-funfact-title">([^<]+)<\/h3>/gi;
// Wait, the title might be wrapped in h3 or span.
const allFunfacts = a.match(/elementskit-funfact-inner([\s\S]*?)<\/h3>/g);
if (allFunfacts) {
    allFunfacts.forEach((ff, i) => {
        const numMatch = ff.match(/elementskit-funfact-number[^\>]*>([^<]+)/);
        const titleMatch = ff.match(/elementskit-funfact-title[^\>]*>([^<]+)/);
        if(numMatch && titleMatch) console.log(`Counter ${i}: ${numMatch[1]} ${titleMatch[1]}`);
    });
}

// Find Founders section
const founderIdx = a.indexOf('co.Founder');
if (founderIdx !== -1) {
    console.log("Founder text context:", a.substring(founderIdx - 500, founderIdx + 500).replace(/\n/g, ' '));
}

// Find "Devender" or other names
console.log("Devender exists?", a.includes('Devender'));
