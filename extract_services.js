const fs = require('fs');
const txt = fs.readFileSync('services_raw.txt', 'utf8');

// The file has things like:
// "1. Website Design Company in NoidaSource URL..."
// Let's print the first 2000 chars to see the structure of the first service
console.log(txt.substring(0, 3000));
