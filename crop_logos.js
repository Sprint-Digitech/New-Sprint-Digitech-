const { Jimp } = require('jimp');

async function processLogos() {
    try {
        const image = await Jimp.read('C:/Users/akkik/.gemini/antigravity-ide/brain/61bf7a9d-dd7f-4110-9bd0-a592024f60bd/media__1782459768975.png');
        const width = image.bitmap.width;
        const height = image.bitmap.height;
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
            const clone = image.clone();
            clone.crop({ x: i * segmentWidth, y: 0, w: segmentWidth, h: height });
            await clone.write(files[i]);
            console.log(`Saved ${files[i]}`);
        }
        console.log("All logos cropped successfully!");
    } catch (err) {
        console.error("Error processing image:", err);
    }
}

processLogos();
