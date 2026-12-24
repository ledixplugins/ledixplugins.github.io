Cena 3D do AURA Synth usada na página do produto (Three.js, `syn.js`). Não é publicada no site.

1. `node cap.js`: abre o AURA Synth (servidor local na porta 8783) e fotografa painel, visor e knobs de quatro timbres.
2. Three.js em `t/node_modules/three` e um servidor local desta pasta na porta 8791.
3. `node render.js all`: grava os 360 quadros em `w/`; depois o ffmpeg gera `aurasynth/video/synth-3d-*.mp4`.
