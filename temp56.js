const fs = require('fs');
const content = fs.readFileSync('src/app/services/page.tsx', 'utf8');

const hasWhatWeDo = content.includes('What We Do');
const hasWhyChooseUs = content.includes('Why Choose Us');
const hasTestimonial = content.includes('Testimonials');

console.log({ hasWhatWeDo, hasWhyChooseUs, hasTestimonial });
