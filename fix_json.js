const fs = require('fs');

const data = JSON.parse(fs.readFileSync('services_data.json', 'utf8'));

// Fix UI/UX offerings
data[1].offerings = [
    "Improved User Engagement: We create user interfaces that attract visitors to stay and keep coming back.",
    "Improved Brand Perception: The brand's reputation is strengthened by flawless customer experience.",
    "Enhanced Conversions: To encourage desired actions, we enhance user journeys through UI/UX design in Noida.",
    "Measurable Results: To show the influence of our UI/UX designs and PPC Marketing Service, we monitor important metrics."
];

// Let's also check others
for (let i = 0; i < data.length; i++) {
    const s = data[i];
    if (s.offerings.length === 1 && s.offerings[0].length > 200) {
        console.log(`Need to fix offerings for ${s.slug}`);
    }
    // Clean up "01. " from website design
    s.offerings = s.offerings.map(o => o.replace(/^(0\d\.\s*)/, '').replace(/&quot;.*/g, ''));
}

// Write back
fs.writeFileSync('services_data_fixed.json', JSON.stringify(data, null, 2));
console.log('Fixed JSON saved.');
