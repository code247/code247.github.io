(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function current() {
    return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  }

  function updateLabel() {
    var label = 'Switch to ' + (current() === 'dark' ? 'light' : 'dark') + ' mode';
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    updateLabel();
  });

  systemDark.addEventListener('change', updateLabel);
  updateLabel();
  button.hidden = false;
})();
