// Alto real de la pantalla en las apps de inicio del iPhone. Con la barra de
// estado transparente, Safari da un alto sin contar esa barra y el contenido
// acababa antes del borde de abajo.
(function () {
  var sonda = document.createElement('div');
  sonda.style.cssText = 'position:fixed;top:0;visibility:hidden;height:env(safe-area-inset-top,0px)';
  document.documentElement.appendChild(sonda);
  function ajustar() {
    var app = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
    var arriba = sonda.offsetHeight;
    var falta = screen.height - innerHeight;
    var vertical = innerHeight > innerWidth;
    // Solo si lo que falta es justo la barra de estado (no el teclado ni otra cosa).
    var corto = app && vertical && arriba >= 20 && falta > 0 && falta <= arriba + 2;
    document.documentElement.style.setProperty('--alto', corto ? screen.height + 'px' : '100%');
  }
  ajustar();
  addEventListener('resize', ajustar);
  addEventListener('orientationchange', ajustar);
  addEventListener('pageshow', ajustar);
})();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(function () {});
