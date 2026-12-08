// Applies the saved theme before first paint to avoid a flash.
(function () {
  try {
    var saved = localStorage.getItem('macaroon.theme');
    var dark =
      saved === 'dark' ||
      ((!saved || saved === 'system') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
