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
        url: parts[3].trim().replace(/\//g, '') // remove leading/trailing slashes for folder name
    };
});

// 1. UPDATE BLOG PAGE (all 75 blogs)
const blogPagePath = path.join(__dirname, 'src', 'app', 'blog', 'page.tsx');
let content = fs.readFileSync(blogPagePath, 'utf8');

const searchStr = 'dangerouslySetInnerHTML={{ __html: "';
let bodyIndex = content.indexOf('{/* Body content */}');
let startIndex = content.indexOf(searchStr, bodyIndex) + searchStr.length;
let endIndex = content.indexOf('" }}', startIndex);
let html = content.substring(startIndex, endIndex).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\t/g, '\t');

const $ = cheerio.load(html, null, false);
// Find the row containing the columns containing post-item
const container = $('.post-item').first().parent().parent(); // The .row

if (container.length > 0) {
    const templateCol = container.children('div').first().clone();
    container.empty();
    
    blogs.forEach(blog => {
        const clone = templateCol.clone();
        
        // Update URL
        clone.find('a').attr('href', `/${blog.url}`);
        
        // Update Title
        clone.find('h2').text(blog.title);
        
        // Update Category
        const metaList = clone.find('.post-meta ul li');
        // usually the category is the second li or the one with specific icon
        // Looking at typical structures, let's just update the text of the one containing a link to '#' or category
        metaList.each((i, el) => {
            if($(el).find('a').length > 0) {
                $(el).find('a').text(blog.category);
            } else if ($(el).text().includes('August') || $(el).text().includes('2025')) {
                // If it looks like a date, update it. But wait, maybe the date is not a link
                $(el).text(` ${blog.date}`);
            } else {
                $(el).text(` ${blog.date}`);
            }
        });
        
        container.append(clone);
    });
    
    // Save blog page
    let newHtml = $.html().replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
    content = content.substring(0, startIndex) + newHtml + content.substring(endIndex);
    fs.writeFileSync(blogPagePath, content, 'utf8');
    console.log('Blog listing page updated with 75 blogs.');
}

// 2. UPDATE HOME PAGE (only 3 blogs)
// Actually, Home page might use a completely different Elementor widget! 
// Let's verify the Home page structure before doing this part blindly in the script.
