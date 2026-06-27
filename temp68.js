const fs = require('fs');
let layout = fs.readFileSync('src/app/layout.tsx', 'utf8');

if (!layout.includes('className="day-mode"')) {
    layout = layout.replace('<body suppressHydrationWarning>', '<body suppressHydrationWarning className="day-mode">');
    fs.writeFileSync('src/app/layout.tsx', layout, 'utf8');
    console.log("Forced day-mode on body.");
}
