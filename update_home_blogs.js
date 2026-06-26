const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const blogsRaw = fs.readFileSync('blogs.tsv', 'utf8').trim().split('\n');
const blogs = blogsRaw.map(line => {
    const parts = line.split('\t');
    return {
        date: parts[0].trim(),
        title: parts[1].trim(),
        category: parts[2].trim(),
        url: parts[3].trim().replace(/\//g, '')
    };
});

const homePagePath = path.join(__dirname, 'src', 'app', 'page.tsx');
let homeContent = fs.readFileSync(homePagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let hBodyIndex = homeContent.indexOf('{/* Body content */}');
let hStartIndex = homeContent.indexOf(searchStr, hBodyIndex) + searchStr.length;
let hEndIndex = homeContent.indexOf('" }}', hStartIndex);
let hHtml = homeContent.substring(hStartIndex, hEndIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $h = cheerio.load(hHtml, null, false);

// Find the section containing the blogs
// It contains H2 'Insights & strategies from our latest blogs'
const section = $h('h2').filter((i, el) => $h(el).text().includes('Insights & strategies from our latest blogs')).closest('.e-con-full');

if (section.length > 0) {
    // The blog cards are likely .post-item inside this section
    const cards = section.find('.post-item');
    if (cards.length > 0) {
        cards.each((i, el) => {
            if (i < 3) {
                const blog = blogs[i];
                const card = $h(el);
                
                // Update URL
                card.find('a').attr('href', `/${blog.url}`);
                
                // Update Title
                card.find('h2').text(blog.title);
                
                // Update Category and Date
                const metaList = card.find('.post-meta ul li');
                metaList.each((j, metaEl) => {
                    if($h(metaEl).find('a').length > 0) {
                        $h(metaEl).find('a').text(blog.category);
                    } else {
                        $h(metaEl).text(` ${blog.date}`);
                    }
                });
            }
        });
        
        let newHHtml = $h.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
        homeContent = homeContent.substring(0, hStartIndex) + newHHtml + homeContent.substring(hEndIndex);
        fs.writeFileSync(homePagePath, homeContent, 'utf8');
        console.log('Home page updated with top 3 blogs.');
    } else {
        console.log('No .post-item found in home page blog section');
    }
} else {
    console.log('Home page blog section not found');
}
