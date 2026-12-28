/* Landscape only, as in GB Magic Library (../cest-la-vie/app/ui/rotate.js): a phone or tablet held upright gets a
   "turn it sideways" screen (shown by rotate.css). Android: the button goes full screen and turns the screen sideways,
   even with the phone's rotation lock on. iPhones cannot do that from a web page: they get a rotation-lock tip. */
(function () {
  const d = document.documentElement;
  const canTurn = matchMedia('(pointer: coarse)').matches && !!d.requestFullscreen && !!(screen.orientation && screen.orientation.lock);
  const el = document.createElement('div');
  el.id = 'gbk-rotate'; el.setAttribute('role', 'alert');
  el.innerHTML = `<div class="rt-box"><div class="rt-phone" aria-hidden="true"><span></span></div>
    <p class="rt-ko">휴대폰을 옆으로<br>돌려 주세요!</p><p class="rt-en">Turn your phone sideways!</p>
    ${canTurn ? '<button class="rt-go" type="button" data-nosfx>▶ 가로로 시작<small>Play sideways</small></button>'
      : '<p class="rt-tip">화면이 안 돌아가면 화면 회전 잠금을 꺼 주세요.<br>Screen won\'t turn? Switch off rotation lock.</p>'}</div>`;
  document.body.appendChild(el);
  if (canTurn) el.querySelector('.rt-go').addEventListener('click', () => {
    if (document.fullscreenElement) { screen.orientation.lock('landscape').catch(() => {}); return; }
    d.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation.lock('landscape')).catch(() => {});
  });
})();
