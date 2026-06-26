const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

const testimonials = [
  {
    text: "I cannot speak highly enough of the outstanding work done by Sprint Digitech. Their expertise and strategic insights have revolutionized our online presence. With their help, we have experienced a substantial increase in website traffic and conversions. The Sprint Digitech team is incredibly knowledgeable, professional, and proactive. They keep up with the latest industry trends and continuously optimize our digital marketing campaigns for optimal results. We are thrilled with the partnership and highly recommend Sprint Digitech Digital Marketing Agency to any business looking to thrive in the digital landscape.",
    name: "Simran Kaur",
    des: "Owner, Fashion Store",
    img: "/wp-content/uploads/2025/08/author-1.jpg"
  },
  {
    text: "Sprint Digitech provided end-to-end digital marketing solutions that transformed our e-commerce business. Their comprehensive approach, from SEO to social media, ensured a cohesive online strategy. They have proven expertise in navigating the digital landscape and driving success for our brand.",
    name: "Pooja Mehra",
    des: "Owner, Pooja Handicrafts",
    img: "/wp-content/uploads/2025/08/author-2.jpg"
  },
  {
    text: "Since partnering with Sprint Digtech, we've seen a remarkable 300% increase in qualified leads and a 25% boost in sales. Their data-driven SEO strategies and targeted PPC campaigns have significantly improved our online presence and brand awareness in the B2B space.",
    name: "John Smith",
    des: "Black Scale Media Inc.",
    img: "/wp-content/uploads/2025/08/author-3.jpg"
  },
  {
    text: "Sprint Digitech provides the best digital marketing services in Noida. Their expert team is phenomenal at boosting business growth. I received outstanding services from them. Thank you, team Sprint Digitech!",
    name: "Shweta Verma",
    des: "Owner, Suhanas Boutique",
    img: "/wp-content/uploads/2025/08/author-4.jpg"
  },
  {
    text: "Sprint Digitech maximizes digital potential. Their strategies are incredibly effective, and the team's dedication is evident in every interaction. A must-have for any business aiming to thrive online. Sprint Digitech rocks social media! Their creative content, strategic campaigns, and exceptional engagement have been game-changers for our brand.",
    name: "Rajesh Kumar",
    des: "VP of Marketing, Spar Supermarkets",
    img: "/wp-content/uploads/2025/08/author-5.jpg"
  },
  {
    text: "Sprint Digitech's Social Media Marketing service brilliantly engaged our audience. Their creative campaigns, consistent posting, and strategic approach significantly enhanced our brand presence. Highly recommended for impactful social media strategies.",
    name: "Ankit Sharma",
    des: "Owner, BluOrng",
    img: "/wp-content/uploads/2025/08/author-1.jpg"
  },
  {
    text: "As a B2B company, establishing a strong online presence was crucial for us. Sprint Digitech's SEO and content marketing proved invaluable. They optimised our website and developed high-quality content that attracted our target audience. We highly recommend Sprint DigiTech to any business looking for a top-notch marketing agency.",
    name: "Jaim",
    des: "Marketing Director, KTC Marbles",
    img: "/wp-content/uploads/2025/08/author-2.jpg"
  },
  {
    text: "We partnered with Sprint Digitech for online marketing and the results were great. Their team developed a targeted campaign that not only increased brand awareness but also led to a significant boost in sales. We're incredibly impressed with their creativity and dedication to achieving our goals. Thank you, Sprint DigiTech!",
    name: "Rahul",
    des: "CEO, Neyett",
    img: "/wp-content/uploads/2025/08/author-3.jpg"
  }
];

const starsHtml = `<li><a><svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 576 512\\"><path d=\\"M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z\\"></path></svg></a></li>`.repeat(5);

let newHtml = '';

testimonials.forEach((item, index) => {
  newHtml += `<div class=\\"swiper-slide\\" data-swiper-slide-index=\\"${index}\\">\\n\\t\\t\\t\\t\\t<div class=\\"swiper-slide-inner\\">\\n\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-single-testimonial-slider elementskit-testimonial-slider-block-style elementskit-testimonial-slider-block-style-two elementor-repeater-item-tst${index}\\">\\n\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-commentor-header\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t<ul class=\\"elementskit-stars\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t${starsHtml}\\n\\t\\t\\t\\t\\t\\t\\t\\t</ul>\\n\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-commentor-content\\"><p style=\\"font-size: 15px; line-height: 1.6;\\">${item.text}</p></div>\\n\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-commentor-bio\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementkit-commentor-details client_left\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-commentor-image ekit-testimonial--avatar\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t\\t<img loading=\\"lazy\\" decoding=\\"async\\" width=\\"50\\" height=\\"50\\" src=\\"${item.img}\\" class=\\"attachment-full size-full\\" alt=\\"\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t<div class=\\"elementskit-profile-info\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t\\t<strong class=\\"elementskit-author-name\\">${item.name}</strong>\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t\\t<span class=\\"elementskit-author-des\\">${item.des}</span>\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t`;
});

// Since we're working with the file after replace_slides_final2.js ran, "Simran Kaur" is the start and "Rahul" is the end.
const simranIdx = content.indexOf('Simran Kaur');
const rahulIdx = content.indexOf('Rahul', simranIdx);

if (simranIdx !== -1 && rahulIdx !== -1) {
    // Find the start of the first swiper slide before Simran Kaur
    const startIdx = content.lastIndexOf('<div class=\\"swiper-slide\\"', simranIdx);
    
    // Find the end of the last swiper slide after Rahul
    const afterRahul = content.indexOf('</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>', rahulIdx);
    
    if (startIdx !== -1 && afterRahul !== -1) {
        const endSlide = afterRahul + '</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>'.length;
        const beforeStr = content.substring(0, startIdx);
        const afterStr = content.substring(endSlide);
        fs.writeFileSync('src/app/page.tsx', beforeStr + newHtml.trim() + afterStr);
        console.log("Successfully replaced slides manually again!");
    } else {
        console.log("Failed to find bounds.", startIdx, afterRahul);
    }
} else {
    // Maybe we are starting fresh?
    console.log("Simran or Rahul not found, starting fresh check...");
    const devenderIdx = content.indexOf('Devender Jain');
    if (devenderIdx !== -1) {
        const startIdx = content.lastIndexOf('<div class=\\"swiper-slide\\"', devenderIdx);
        const nancyIdx = content.indexOf('Nancy Jain', devenderIdx);
        if (nancyIdx !== -1 && startIdx !== -1) {
            const afterNancy = content.indexOf('</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>', nancyIdx);
            if (afterNancy !== -1) {
                const endSlide = afterNancy + '</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>'.length;
                const beforeStr = content.substring(0, startIdx);
                const afterStr = content.substring(endSlide);
                fs.writeFileSync('src/app/page.tsx', beforeStr + newHtml.trim() + afterStr);
                console.log("Successfully replaced fresh slides manually!");
            }
        }
    }
}
