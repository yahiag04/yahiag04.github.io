import sharp from "sharp";

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f4f1e8"/>
  <path d="M0 105H1200M0 210H1200M0 315H1200M0 420H1200M0 525H1200"
        stroke="#145c47" stroke-opacity=".08"/>
  <path d="M200 0V630M400 0V630M600 0V630M800 0V630M1000 0V630"
        stroke="#145c47" stroke-opacity=".08"/>
  <text x="72" y="96" fill="#145c47" font-family="Georgia, serif"
        font-size="42" font-style="italic">YG</text>
  <text x="72" y="240" fill="#17211b" font-family="Georgia, serif"
        font-size="74">Yahia Ghallale</text>
  <text x="72" y="330" fill="#17211b" font-family="Arial, sans-serif"
        font-size="34">Applied AI · Computer Vision · Edge Systems</text>
  <text x="72" y="500" fill="#145c47" font-family="Arial, sans-serif"
        font-size="28">Intelligent systems that work in the real world.</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile("public/og/yahia-ghallale-portfolio.png");
