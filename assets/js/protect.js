document.addEventListener('contextmenu', function (event) {
  event.preventDefault();
});
document.addEventListener('keydown', function (event) {
  var key = event.key.toLowerCase();
  var blocked = event.key === 'F11' || event.key === 'F12' ||
    (event.ctrlKey && event.shiftKey && ['i', 'j', 'c', 'k'].indexOf(key) !== -1) ||
    (event.ctrlKey && key === 'u');
  if (blocked) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);
