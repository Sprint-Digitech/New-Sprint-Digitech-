const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

// The issue is that `dangerouslySetInnerHTML={{ __html: " ... "` expects the `__html` value to be a single string without actual newlines.
// It seems there are some stray `\n` characters injected.
// Let's find the start of the `dangerouslySetInnerHTML={{ __html: "` string.
let htmlStart = a.indexOf('dangerouslySetInnerHTML={{ __html: "');
if (htmlStart !== -1) {
    let htmlStrStart = htmlStart + 'dangerouslySetInnerHTML={{ __html: "'.length;
    // Find the end of this string literal, which should be the `"` followed by ` }}`
    let htmlStrEnd = a.indexOf('" }}', htmlStrStart);
    
    if (htmlStrEnd !== -1) {
        let before = a.substring(0, htmlStrStart);
        let innerHtml = a.substring(htmlStrStart, htmlStrEnd);
        let after = a.substring(htmlStrEnd);
        
        // Remove ALL actual newlines and carriage returns from `innerHtml`.
        // Note: literal `\n` (backslash n) in the text are represented as `\\n` in the JS string
        // We only want to remove actual newline characters `\n` and `\r`.
        innerHtml = innerHtml.replace(/\n/g, '').replace(/\r/g, '');
        
        fs.writeFileSync('src/app/page.tsx', before + innerHtml + after);
        console.log("Successfully stripped newlines from dangerouslySetInnerHTML!");
    } else {
        console.log("Could not find the end of the __html string.");
    }
} else {
    console.log("Could not find dangerouslySetInnerHTML.");
}
