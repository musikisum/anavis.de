// Active nav state
(function () {
  var segment = window.location.pathname.split('/')[1] || 'home';
  var li = document.getElementById(segment);
  if (li) li.style.fontWeight = 'bold';
})();
