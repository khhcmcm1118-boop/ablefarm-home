/* 방문 통계 (Google Analytics 4) — 누가 몇 명 들어와 얼마나 머무는지 보기 위한 것
   개인정보 처리방침: /privacy.html
   - www.ablefarm.co.kr 에서만 센다 (내 PC 미리보기·테스트는 세지 않음)
   - 직원 기기 빼기: 주소 끝에 ?notrack=1 을 붙여 한 번 열면 그 기기는 이후 안 셈 (?notrack=0 이면 다시 셈)
   - 광고용 구글 신호·광고 맞춤 신호는 끈다 */
(function () {
  var ID = 'G-K2X5EWR10H';
  // iframe 안(예: 첫 화면에 들어간 농박사)은 세지 않음 — 한 번 방문이 두 번 잡히는 것 방지
  try { if (window.self !== window.top) return; } catch (e) { return; }
  if (!/(^|\.)ablefarm\.co\.kr$/.test(location.hostname)) return;
  try {
    if (/[?&]notrack=1\b/.test(location.search)) localStorage.setItem('af_notrack', '1');
    if (/[?&]notrack=0\b/.test(location.search)) localStorage.removeItem('af_notrack');
    if (localStorage.getItem('af_notrack') === '1') return;
  } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  /* 문의로 이어졌는지 세기 (2026-12-21 사장님 지시) — 화면은 바꾸지 않고 「누른 횟수」만 센다.
     전화번호·입력한 글 같은 개인정보는 담지 않는다.
     - phone_click   : 전화 걸기(tel:) 링크 누름. kind = main(고객센터) / staff(담당자)
     - inquiry_click : 맨 위 메뉴 등의 「구매문의」(#buy) 누름, 또는 첫 화면 구매문의 칸을 펼침
     - kakao_click   : 카카오톡으로 열기·공유 링크 누름
     (농박사 첫 질문 bot_question 은 봇 파일 담당인 「봇 점검」 창에서 넣는다) */
  function send(name, params) {
    try { window.gtag('event', name, params || {}); } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^tel:/i.test(href)) {
      var num = href.replace(/[^0-9]/g, '');
      send('phone_click', { kind: /8586229$/.test(num) ? 'main' : 'staff' });
    } else if (/#buy$/.test(href)) {
      lastMenu = Date.now();
      send('inquiry_click', { how: 'menu' });
    } else if (/^kakaotalk:|kakao\./i.test(href)) {
      send('kakao_click', {});
    }
  }, true);
  // 구매문의 칸(<details id="buy">)을 직접 펼친 경우 — 이 파일이 <head>에서 먼저 읽히므로 문서 전체에서 받는다.
  // 메뉴로 와서 저절로 펼쳐진 것은 위에서 이미 셌으니 3초 안이면 빼서 두 번 세지 않는다.
  var lastMenu = 0;
  document.addEventListener('toggle', function (ev) {
    var d = ev.target;
    if (d && d.id === 'buy' && d.open && Date.now() - lastMenu > 3000) send('inquiry_click', { how: 'open' });
  }, true);
})();
