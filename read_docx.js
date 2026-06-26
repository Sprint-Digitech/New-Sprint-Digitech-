const mammoth = require('mammoth');
const fs = require('fs');

mammoth.extractRawText({path: "d:/Downloads/Sprint_Digitech_Website_Content_Audit (1).docx"})
    .then(function(result){
        const text = result.value; // The raw text
        fs.writeFileSync('full_audit_doc.txt', text);
        console.log("Successfully extracted text. Length:", text.length);
        
        // Let's find blog mentions
        const m = text.match(/.{0,50}Blog.{0,200}/gi);
        if(m) {
            console.log("Found blog mentions:");
            m.slice(0, 50).forEach(x => console.log(x.replace(/\n/g, ' ')));
        } else {
            console.log("No blog mentions found in raw text.");
        }
    })
    .catch(function(error) {
        console.error(error);
    });
