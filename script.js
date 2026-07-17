(function() {
  function $(id) {
    return document.getElementById(id);
  }

  var card = $('card'),
      openB = $('open'),
      closeB = $('close'),
      timer = null;

  function showRotateHint() {
    var isMobile = /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    var isPortrait = window.innerHeight >= window.innerWidth;

    if (isMobile && isPortrait) {
      if (!document.getElementById('rotate-hint')) {
        var hint = document.createElement('div');
        hint.id = 'rotate-hint';
        hint.innerHTML = '<div style="text-align:center; line-height:1.5;">Xoay ngang máy ra chị oiiii 💖</div>';
        hint.style.position = 'fixed';
        hint.style.inset = '0';
        hint.style.zIndex = '9999';
        hint.style.background = 'rgba(0, 0, 0, 1)';
        hint.style.color = '#fff';
        hint.style.display = 'flex';
        hint.style.alignItems = 'center';
        hint.style.justifyContent = 'center';
        hint.style.padding = '20px';
        hint.style.fontFamily = 'Arial, sans-serif';
        hint.style.fontSize = '20px';
        hint.style.fontWeight = '600';
        hint.style.textAlign = 'center';
        document.body.appendChild(hint);
      }
    } else {
      var existing = document.getElementById('rotate-hint');
      if (existing) existing.remove();
    }
  }

  window.addEventListener('resize', showRotateHint);
  window.addEventListener('orientationchange', showRotateHint);
  showRotateHint();

  openB.addEventListener('click', function () {
    card.setAttribute('class', 'open-half');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      card.setAttribute('class', 'open-fully');
      timer = null;
    }, 1000);
  });

  closeB.addEventListener('click', function () {
    card.setAttribute('class', 'close-half');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      card.setAttribute('class', '');
      timer = null;
    }, 1000);
  });

}());