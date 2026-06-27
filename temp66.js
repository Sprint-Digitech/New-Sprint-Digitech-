const fs = require('fs');

const css = `
/* Floating WhatsApp Icon */
.whatsapp-float {
  position: fixed;
  width: 60px;
  height: 60px;
  bottom: 40px;
  right: 40px;
  background-color: #25d366;
  color: #FFF;
  border-radius: 50px;
  text-align: center;
  font-size: 30px;
  box-shadow: 2px 2px 3px #999;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: float-up-down 2.5s ease-in-out infinite;
  text-decoration: none;
  transition: background-color 0.3s;
}
.whatsapp-float svg {
  fill: white;
  width: 35px;
  height: 35px;
}
.whatsapp-float:hover {
  background-color: #128C7E;
}
@keyframes float-up-down {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}

@media (max-width: 768px) {
  .whatsapp-float {
    width: 50px;
    height: 50px;
    bottom: 20px;
    right: 20px;
  }
  .whatsapp-float svg {
    width: 30px;
    height: 30px;
  }
}
`;

let currentCss = fs.readFileSync('src/app/globals.css', 'utf8');
if (!currentCss.includes('whatsapp-float')) {
    fs.appendFileSync('src/app/globals.css', css);
    console.log("Appended WhatsApp CSS to globals.css.");
} else {
    console.log("CSS already exists.");
}
