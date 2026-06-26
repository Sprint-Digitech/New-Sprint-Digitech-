const sharp = require('sharp');
const path = require('path');

async function processLogos() {
    try {
        const imagePath = 'C:/Users/akkik/.gemini/antigravity-ide/brain/61bf7a9d-dd7f-4110-9bd0-a592024f60bd/media__1782459768975.png';
        const image = sharp(imagePath);
        const metadata = await image.metadata();
        const width = metadata.width;
        const height = metadata.height;
        const segmentWidth = Math.floor(width / 5);
        
        console.log(`Original image size: ${width}x${height}`);
        console.log(`Segment width: ${segmentWidth}`);
        
        const files = [
            'public/clients/unacademy.png',
            'public/clients/chauhan.png',
            'public/clients/limitless.png',
            'public/clients/javitri.png',
            'public/clients/kalaakriti.png'
        ];
        
        for (let i = 0; i < 5; i++) {
            // sharp clone and extract
            await sharp(imagePath)
                .extract({ left: i * segmentWidth, top: 0, width: segmentWidth, height: height })
                .toFile(files[i]);
            console.log(`Saved ${files[i]}`);
        }
        console.log("All logos cropped successfully with sharp!");
    } catch (err) {
        console.error("Error processing image:", err);
    }
}

processLogos();
