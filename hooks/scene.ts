// The backdrop picture: black field, a soft orange glow and a lattice of small
// infinity signs drifting gently as one piece.
//
// On the desktop app infinity-field.ts draws over this picture completely, with
// each sign floating on its own and reacting to the pointer. This picture is
// what shows where the shader doesn't play (mobile, Reduce Motion), so it is a
// finished scene by itself. Its lattice matches the shader's: 40-unit cells
// from the origin of a 1600 x 1000 viewBox.

const CELL = 40

const SMALL_INFINITY =
  'M20 20 C18 17 12 16.5 12 20 C12 23.5 18 23 20 20 ' +
  'C22 17 28 16.5 28 20 C28 23.5 22 23 20 20 Z'

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
  <style>
    .drift { animation: drift 16s ease-in-out infinite; }
    .halo { animation: breathe 9s ease-in-out infinite; }
    @keyframes drift {
      0% { transform: translate(0px, 0px); }
      50% { transform: translate(0px, -4px); }
      100% { transform: translate(0px, 0px); }
    }
    @keyframes breathe { 0% { opacity: 0.7; } 50% { opacity: 1; } 100% { opacity: 0.7; } }
  </style>
  <defs>
    <radialGradient id="ember" cx="50%" cy="60%" r="60%">
      <stop offset="0%" stop-color="#e25a3c" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#e25a3c" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <pattern id="infinities" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse">
      <path d="${SMALL_INFINITY}" fill="none" stroke="#e25a3c" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.45"/>
    </pattern>
  </defs>

  <!-- ground -->
  <rect width="1600" height="1000" fill="#030303"/>
  <rect class="halo" width="1600" height="1000" fill="url(#ember)"/>

  <!-- the lattice of small infinity signs -->
  <rect class="drift" y="-8" width="1600" height="1016" fill="url(#infinities)"/>
</svg>`
