// a picture that is not in the images folder becomes a small link to its page on the wiki
function noPic(img) {
  const a = document.createElement('a');
  a.className = 'nopic'; a.href = img.dataset.page;
  a.textContent = 'Picture: ' + img.alt;
  img.replaceWith(a);
}
