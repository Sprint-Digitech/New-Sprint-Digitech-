const fs = require('fs');
const docx = require('mammoth');

docx.extractRawText({path: "d:\\Downloads\\Sprint_Digitech_Website_Content_Audit (1).docx"})
    .then(function(result){
        const text = result.value;
        const matches = text.match(/.{0,50}client.{0,50}/gi);
        if (matches) {
            console.log(matches.slice(0, 10));
        } else {
            console.log("No client found in docx.");
        }
    })
    .catch(function(err){
        console.log(err);
    });
