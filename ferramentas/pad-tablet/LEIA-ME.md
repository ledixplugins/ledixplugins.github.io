Cena do AURA Pad num tablet, usada na página do produto (Three.js, `tab.js`). Não é publicada no site.

1. `node cap.js`: abre o AURA Pad (servidor local na porta 8781) em 1180 x 820 e fotografa a tela Palco em quatro tons, o medidor e os pads acesos.
2. Three.js em `t/node_modules/three` e um servidor local desta pasta na porta 8793.
3. `node render.js all`: grava os 400 quadros em `w/` (72 BPM, 100 quadros por compasso); depois o ffmpeg gera `aurapad/video/pad-tablet-*.mp4`.
