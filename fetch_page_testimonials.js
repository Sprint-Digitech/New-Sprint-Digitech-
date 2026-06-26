const http = require('http');

http.get('http://localhost:3002/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const matches = [...data.matchAll(/<strong class="elementskit-author-name">([^<]+)<\/strong>/g)];
    console.log(`HTTP response status: ${res.statusCode}`);
    console.log(`Found ${matches.length} testimonials in server HTML:`);
    matches.forEach((m, idx) => console.log(`  ${idx + 1}: ${m[1]}`));
  });
}).on('error', (err) => {
  console.error("Error fetching page:", err.message);
});
