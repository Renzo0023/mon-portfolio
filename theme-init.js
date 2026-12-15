/* Chargé de façon synchrone dans <head> : applique thème et langue avant le
   premier rendu (pas de flash). Fichier séparé pour respecter la CSP stricte. */
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  var theme = 'dark';
  var lang = 'fr';
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') theme = t;
    var q = new URLSearchParams(window.location.search).get('lang');
    var l = localStorage.getItem('lang');
    if (q === 'fr' || q === 'en') lang = q;
    else if (l === 'fr' || l === 'en') lang = l;
  } catch (e) { /* stockage indisponible : valeurs par défaut */ }
  d.setAttribute('data-theme', theme);
  d.setAttribute('lang', lang);
})();
