Cena 3D do AURA Pad usada na página do produto (Three.js, `pad.js`). Não é publicada no site.

1. `node cap.js`: abre o AURA Pad (servidor local na porta 8781) e fotografa a tela Palco em quatro tons, mais o medidor.
2. Three.js em `t/node_modules/three` e um servidor local desta pasta na porta 8792.
3. `node render.js all`: grava os 400 quadros em `w/` (72 BPM, 100 quadros por compasso); depois o ffmpeg gera `aurapad/video/pad-3d-*.mp4`.
