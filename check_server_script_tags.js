const http = require('http');

http.get('http://localhost:3002/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    // Find all script tags in the output
    console.log("Checking script tags in server-rendered HTML:");
    let pos = 0;
    let count = 0;
    while (true) {
      pos = data.indexOf('<script', pos);
      if (pos === -1) break;
      count++;
      const endPos = data.indexOf('>', pos);
      const tag = data.substring(pos, endPos + 1);
      if (tag.includes('jquery') || tag.includes('elementskit') || tag.includes('swiper')) {
        console.log(`Script ${count}: ${tag}`);
      }
      pos += 7;
    }
  });
}).on('error', (err) => {
  console.error("Error fetching page:", err.message);
});
