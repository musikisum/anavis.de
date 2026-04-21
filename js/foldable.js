document.querySelectorAll('.foldable').forEach(function (el) {
  var label = el.getAttribute('data-text') || '';

  var btn = document.createElement('button');
  btn.className = 'foldable-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML =
    '<span>' + label + '</span>' +
    '<svg class="foldable-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

  var content = document.createElement('div');
  content.className = 'foldable-content';
  var inner = document.createElement('div');
  inner.className = 'foldable-inner';
  while (el.firstChild) inner.appendChild(el.firstChild);
  content.appendChild(inner);

  el.parentNode.insertBefore(btn, el);
  el.parentNode.insertBefore(content, el);
  el.parentNode.removeChild(el);

  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    content.classList.toggle('open', !open);
  });
});
