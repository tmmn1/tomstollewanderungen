(function () {
  var el = document.getElementById('karte');
  if (!el || !window.L || !window.TRACK_WIEN_SEEWIESEN) return;
  var map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'
  }).addTo(map);
  var track = L.polyline(window.TRACK_WIEN_SEEWIESEN, { color: '#1f4fd8', weight: 4 }).addTo(map);
  var t = window.TRACK_WIEN_SEEWIESEN;
  L.circleMarker(t[0], { radius: 7, color: '#fff', weight: 2, fillColor: '#1d8a3a', fillOpacity: 1 }).addTo(map).bindTooltip('Start: Wien');
  L.circleMarker(t[t.length - 1], { radius: 7, color: '#fff', weight: 2, fillColor: '#c62828', fillOpacity: 1 }).addTo(map).bindTooltip('Ziel: Seewiesen');
  var fit = function () { map.fitBounds(track.getBounds(), { padding: [20, 20] }); };
  fit();
  var bar = map.zoomControl.getContainer();
  var reset = L.DomUtil.create('a', 'karte-reset', bar);
  reset.href = '#';
  reset.title = 'Gesamte Route anzeigen';
  reset.setAttribute('role', 'button');
  reset.setAttribute('aria-label', 'Gesamte Route anzeigen');
  reset.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4"/></svg>';
  L.DomEvent.disableClickPropagation(reset);
  L.DomEvent.on(reset, 'click', function (e) { L.DomEvent.preventDefault(e); fit(); });
})();
