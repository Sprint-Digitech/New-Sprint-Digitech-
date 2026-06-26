const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const startStr = '<div class=\\"elementor-element elementor-element-1116254 why-choose-us e-flex e-con-boxed e-con e-child\\"';
const endStr = '<div class=\\"elementor-element elementor-element-322b719 e-flex e-con-boxed e-con e-parent\\"';

let startIndex = content.indexOf(startStr);
let endIndex = content.indexOf(endStr, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
    console.log('Found bounds!');
    console.log('Start index:', startIndex);
    console.log('End index:', endIndex);
    console.log('Length to replace:', endIndex - startIndex);
} else {
    console.log('Bounds not found');
}
