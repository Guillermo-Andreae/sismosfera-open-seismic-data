/**
 * <sismosfera-map> — Official Zero-Dependency Web Component for Newsrooms, Municipalities & Universities
 * License: MIT | Live Data: https://sismosfera.com/datasets (CC BY 4.0)
 */
(function () {
  if (typeof customElements === 'undefined' || customElements.get('sismosfera-map')) return;
  class SismosferaMap extends HTMLElement {
    connectedCallback() {
      var country = this.getAttribute('country') || '';
      var lat = this.getAttribute('lat') || '';
      var lon = this.getAttribute('lon') || '';
      var height = this.getAttribute('height') || '440';
      var params = ['embed=1'];
      if (country) params.push('country=' + encodeURIComponent(country));
      if (lat && lon) params.push('lat=' + encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon) + '&zoom=5');
      var src = 'https://sismosfera.com/?' + params.join('&');
      var hubHref = country ? ('https://sismosfera.com/sismos/' + encodeURIComponent(country)) : 'https://sismosfera.com/';
      this.style.display = 'block';
      this.innerHTML =
        '<div style="border-radius:12px;overflow:hidden;border:1px solid #1e293b;background:#050914;font-family:system-ui,sans-serif;">' +
          '<iframe src="' + src + '" width="100%" height="' + height + '" style="border:0;display:block;" loading="lazy" title="Monitor Sísmico 3D en Tiempo Real — Sismosfera"></iframe>' +
          '<div style="padding:6px 12px;font-size:12px;color:#94a3b8;display:flex;justify-content:space-between;align-items:center;background:#090f1d;">' +
            '<span>Telemetría oficial USGS · EMSC · Redes Nacionales</span>' +
            '<a href="' + hubHref + '" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:none;font-weight:700;">Mapa Sísmico en Vivo — Sismosfera.com</a>' +
          '</div>' +
        '</div>';
    }
  }
  customElements.define('sismosfera-map', SismosferaMap);
})();
