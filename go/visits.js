(() => {
  const github = location.origin === 'https://skullkon.github.io';
  if (!github && location.origin !== 'https://yura-batya.kind-tern-4523.chatgpt.site') return;
  const optout=document.getElementById('optout');
  const disabled=navigator.globalPrivacyControl || navigator.doNotTrack==='1';
  const key='yura.go.visitor.v1';
  const flag='yura.go.skip';
  try { optout.checked=disabled || localStorage.getItem(flag)==='1'; } catch {optout.checked=!!disabled}
  optout.disabled=!!disabled;
  optout.addEventListener('change',()=>{
    try {
      if(optout.checked){localStorage.setItem(flag,'1');localStorage.removeItem(key)}
      else localStorage.removeItem(flag);
    } catch {}
  });
  if(optout.checked) return;
  const query = new URLSearchParams(location.search);
  const codes = { yt:'yt', youtube:'yt', video:'video', ig:'ig', instagram:'ig', story:'story',
    tt:'tt', tiktok:'tt', tg:'tg', telegram:'tg', vk:'vk', gh:'gh', github:'gh', share:'share', qr:'qr' };
  const tag = (query.get('s') || query.get('utm_source') || '').toLowerCase();
  function detect() {
    if (Object.hasOwn(codes, tag)) return codes[tag];
    if (!document.referrer) return github ? 'direct' : 'sites';
    try {
      const host = new URL(document.referrer).hostname;
      for (const [site, code] of Object.entries({'youtube.com':'yt','youtu.be':'yt','instagram.com':'ig',
        'tiktok.com':'tt','t.me':'tg','telegram.org':'tg','vk.com':'vk','github.com':'gh'})) {
        if (host === site || host.endsWith('.'+site)) return code;
      }
    } catch {}
    return 'other';
  }
  const src = detect();
  let id = crypto.randomUUID().replaceAll('-', '');

  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved?.until > Date.now() && /^[a-f0-9]{32}$/.test(saved.id)) id=saved.id;
    else localStorage.setItem(key,JSON.stringify({id,until:Date.now()+30*86400000}));
  } catch {}
  const hit = event => {
    if(optout.checked)return;
    fetch('https://yura-batya.kind-tern-4523.chatgpt.site/hit', {
      method:'POST', credentials:'omit', mode:'no-cors', referrerPolicy:'origin', keepalive:true,
      body: JSON.stringify({id,src,event})
    }).catch(()=>{});
  };
  let viewed = false;
  function show() {
    if (!viewed && document.visibilityState === 'visible' && !document.prerendering) {
      viewed=true;
      hit('views');
    }
  }
  document.addEventListener('visibilitychange',show);
  document.addEventListener('prerenderingchange',show);
  show();
  function record(e) {
    if (e.type==='auxclick' && e.button!==1) return;
    const link=e.target.closest('nav a');
    if (!link || !e.isTrusted) return;
    show();
    hit(link.classList.contains('telegram')?'telegram':link.classList.contains('game')?'game':'github');
  }
  document.addEventListener('click',record,true);
  document.addEventListener('auxclick',record,true);
})();
