// Local boot entry point for the personal offline single-player build.
//
// This entry point imports the bundled game module directly. The online
// hostname/authentication/decryption loader flow is not part of this build;
// online accounts, leaderboards and multiplayer services are not provided.

import { boot } from './game.js';

boot().catch((error) => {
  console.error(error);
  const box = document.querySelector('#load p') || document.body.appendChild(document.createElement('p'));
  box.textContent =
    'The game could not start. Reload the page. If it still fails, your browser needs WebGL 2 and hardware acceleration turned on.';
});
