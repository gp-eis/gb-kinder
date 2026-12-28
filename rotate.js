/* Landscape only, WITHOUT a "turn your phone" card (user 28 Dec: GB Magic Library and the GPFIS site open straight in a landscape screen).
   app.js fit() draws the stage turned 90° on an upright touch screen. Here: on Android the first touch also asks for full screen and
   locks the screen sideways (works with rotation lock on); iPhones cannot do that from a web page, so there the stage just stays turned. */
addEventListener('pointerdown', function once() {
  removeEventListener('pointerdown', once, true);
  if (!matchMedia('(pointer: coarse)').matches) return;
  const d = document.documentElement;
  if (d.requestFullscreen && !document.fullscreenElement)
    d.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation && screen.orientation.lock ? screen.orientation.lock('landscape') : null).catch(() => {});
}, true);
