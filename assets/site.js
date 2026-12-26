// Copy buttons for BibTeX
document.querySelectorAll('button.copy').forEach(function (b) {
  b.addEventListener('click', function () {
    var pre = b.parentNode.querySelector('pre');
    function done(t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy BibTeX'; }, 2000); }
    function select() { getSelection().selectAllChildren(pre); done('Selected, press Ctrl or Cmd + C'); }
    if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(function () { done('Copied'); }, select);
    else select();
  });
});

// On year pages: collapse the contents list on small screens and mark the current section
(function () {
  var box = document.querySelector('.toc details');
  if (!box) return;
  var small = matchMedia('(max-width:860px)');
  function fit() { box.open = !small.matches; }
  fit(); small.addEventListener('change', fit);
  var links = [].slice.call(box.querySelectorAll('a'));
  var secs = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  function mark() {
    var k = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < 140) k = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = secs.length - 1;
    links.forEach(function (l, i) { l.classList.toggle('on', i === k); });
  }
  addEventListener('scroll', mark, { passive: true }); mark();
})();
