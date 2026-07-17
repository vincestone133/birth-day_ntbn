(function() {
  function $(id) {
    return document.getElementById(id);
  }

  function init() {
    var card = $('card'),
        openB = $('open'),
        closeB = $('close'),
        timer = null;

    if (!card || !openB || !closeB) return;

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

    function launchFireworks() {
    var container = document.createElement('div');
    container.className = 'fireworks';
    document.body.appendChild(container);

    for (var i = 0; i < 110; i++) {
      var spark = document.createElement('span');
      spark.className = 'firework';
      spark.style.left = Math.random() * 100 + 'vw';
      spark.style.top = Math.random() * 80 + 'vh';
      spark.style.background = ['#ff5f6d', '#ffd166', '#06d6a0', '#4cc9f0', '#ff9f1c', '#ff7ee3'][i % 6];
      spark.style.color = spark.style.background;
      var angle = Math.random() * Math.PI * 2;
      var distance = 180 + Math.random() * 320;
      spark.style.setProperty('--x', (Math.cos(angle) * distance) + 'px');
      spark.style.setProperty('--y', (Math.sin(angle) * distance) + 'px');
      container.appendChild(spark);
    }

    setTimeout(function () {
      container.remove();
    }, 2600);
  }

    openB.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      launchFireworks();
      card.setAttribute('class', 'open-half');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        card.setAttribute('class', 'open-fully');
        timer = null;
      }, 1000);
    });

    openB.onclick = function (event) {
      event.preventDefault();
      event.stopPropagation();
      launchFireworks();
      card.setAttribute('class', 'open-half');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        card.setAttribute('class', 'open-fully');
        timer = null;
      }, 1000);
    };

    closeB.addEventListener('click', function () {
      card.setAttribute('class', 'close-half');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        card.setAttribute('class', '');
        timer = null;
      }, 1000);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());