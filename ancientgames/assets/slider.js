(function () {
  var box = document.querySelector('.slider');
  if (!box) return;
  var slides = box.querySelectorAll('.slides a'), thumbs = box.querySelectorAll('.thumbs img'), n = 0, timer;
  function show(i) {
    slides[n].classList.remove('on'); thumbs[n].classList.remove('on');
    n = (i + slides.length) % slides.length;
    slides[n].classList.add('on'); thumbs[n].classList.add('on');
    clearInterval(timer); timer = setInterval(function () { show(n + 1); }, 8000);
  }
  box.querySelector('.prev').onclick = function () { show(n - 1); };
  box.querySelector('.next').onclick = function () { show(n + 1); };
  thumbs.forEach(function (t, i) { t.onclick = function () { show(i); }; });
  show(0);
})();
