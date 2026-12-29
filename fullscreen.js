// Shared fullscreen shortcut: F toggles fullscreen, except while typing.
window.addEventListener("keydown", function(e){
  if (e.key !== "f" && e.key !== "F") return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (e.repeat) return;
  if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen) {
    var btn = document.getElementById("fsBtn");
    if (btn) { btn.click(); return; }
  }
  var d = document, el = d.documentElement;
  function fallback(){ alert("Sa iPhone: tap Share → Add to Home Screen para full screen!"); }
  try {
    if (d.fullscreenElement || d.webkitFullscreenElement) {
      var ex = d.exitFullscreen || d.webkitExitFullscreen;
      if (ex) { var q = ex.call(d); if (q && q.catch) q.catch(function(){}); }
      return;
    }
    var fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (fn) { var p = fn.call(el); if (p && p.catch) p.catch(fallback); return; }
  } catch(err){}
  fallback();
}, true);
