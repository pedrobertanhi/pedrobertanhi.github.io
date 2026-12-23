(function () {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.getElementById('particles');
    if (!box) return;
    var count = window.innerWidth < 720 ? 10 : 16;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      var size = 2 + Math.random() * 3;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (Math.random() * 100) + '%';
      s.style.setProperty('--drift', ((Math.random() - 0.5) * 160) + 'px');
      s.style.animationDuration = (9 + Math.random() * 9) + 's';
      s.style.animationDelay = (-Math.random() * 18) + 's';
      frag.appendChild(s);
    }
    box.appendChild(frag);
  })();
(function () {
    var btn = document.getElementById('certificados-toggle');
    var extra = document.getElementById('certificados-extra');
    var label = document.getElementById('certificados-toggle-label');
    var chev = document.getElementById('certificados-toggle-chev');
    if (!btn || !extra) return;
    btn.addEventListener('click', function () {
      var open = extra.hidden;
      extra.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      label.textContent = open ? 'Ver menos certificados' : 'Ver mais certificados (15)';
      chev.textContent = open ? '▴' : '▾';
    });
  })();
