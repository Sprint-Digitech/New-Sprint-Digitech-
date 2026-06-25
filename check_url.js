const http = require('http');

const urls = [
  'http://localhost:3000/wp-content/uploads/elementor/css/post-1485ac.css',
  'http://localhost:3000/wp-content/uploads/elementor/css/post-111d3a3.css',
  'http://localhost:3000/wp-content/plugins/elementor/assets/css/frontend.minfb3d.css'
];

urls.forEach(url => {
  http.get(url, (res) => {
    console.log(`Status for ${url}: ${res.statusCode}`);
    let data = '';
    res.on('data', chunk => { data += chunk; });
    res.on('end', () => {
      console.log(`Received ${data.length} bytes`);
    });
  }).on('error', (err) => {
    console.error(`Error fetching ${url}:`, err.message);
  });
});
