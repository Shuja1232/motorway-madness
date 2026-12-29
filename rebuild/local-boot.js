// Local entry point for the offline single-player copy.
//
// The original loader checked the hostname, unlocked a key and decrypted the
// game bundle before it imported it. This copy keeps the already decrypted
// bundle in ./game.js, so the loader only imports the bundle and calls boot().

import { boot } from './game.js';

boot().catch((error) => {
  console.error(error);
  const box = document.querySelector('#load p') || document.body.appendChild(document.createElement('p'));
  box.textContent =
    'The game could not start. Reload the page. If it still fails, your browser needs WebGL 2 and hardware acceleration turned on.';
});
