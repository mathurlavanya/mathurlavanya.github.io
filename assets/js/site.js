// Keeps visitors on the page: screenshots open in an on-page viewer with a way back,
// and "← All work" returns to the exact spot they came from.
(function () {
  var dlg = document.createElement('dialog');
  if (!dlg.showModal) return;
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Screenshot');
  dlg.innerHTML = '<div class="lb-bar"><button type="button" class="btn small primary lb-back">← Back to the page</button>' +
    '<a class="lb-full" href="#" target="_blank" rel="noopener">Open full size ↗</a></div><img alt=""><p class="lb-cap"></p>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector('img'), cap = dlg.querySelector('.lb-cap'), full = dlg.querySelector('.lb-full');
  document.querySelectorAll('a[href$=".jpg"], a[href$=".jpeg"], a[href$=".png"], a[href$=".webp"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var thumb = a.querySelector('img'), fig = a.closest('figure'), fc = fig && fig.querySelector('figcaption');
      img.src = a.getAttribute('href'); img.alt = thumb ? thumb.alt : '';
      cap.innerHTML = fc ? fc.innerHTML : ''; cap.hidden = !fc; full.href = a.getAttribute('href');
      dlg.showModal();
    });
  });
  dlg.querySelector('.lb-back').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
(function () {
  var back = document.querySelector('a.back');
  if (!back) return;
  back.addEventListener('click', function (e) {
    try {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault(); history.back();
      }
    } catch (err) {}
  });
})();
