const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, 'public', 'wp-content', 'uploads', '2025', '08');
const clients = ['TechNova', 'GlobalReach', 'InnovateX', 'Vertex Solutions', 'Apex Digital'];

for (let i = 1; i <= 5; i++) {
    const filename = `company-logo-${i}.svg`;
    const filePath = path.join(uploadDir, filename);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Find the <svg ...> tag to make sure we don't destroy it
        let svgStart = content.indexOf('<svg');
        let svgEnd = content.indexOf('>', svgStart) + 1;
        let svgHeader = content.substring(svgStart, svgEnd);
        
        // Find the icon path which usually uses the gradient fill
        // It has fill="url(#...)"
        let iconPathMatch = content.match(/<path[^>]*fill="url\([^)]+\)"[^>]*><\/path>/);
        let defsMatch = content.match(/<defs>[\s\S]*?<\/defs>/);
        
        if (iconPathMatch && defsMatch) {
            let clientName = clients[i-1];
            // Reconstruct the SVG with just the icon, new text, and the defs
            let newSvg = `${svgHeader}
                ${iconPathMatch[0]}
                <text x="45" y="24" fill="white" font-size="18" font-weight="bold" font-family="Sora, sans-serif, Arial">${clientName}</text>
                ${defsMatch[0]}
            </svg>`;
            
            fs.writeFileSync(filePath, newSvg, 'utf8');
            console.log(`Updated ${filename} to "${clientName}"`);
        }
    }
}
