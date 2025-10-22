(function makeEverythingBlue() {
  const css = `
    * {
      color: blue !important;
      background-color: blue !important;
      border-color: blue !important;
      box-shadow: 0 0 0 0 blue !important;
    }
    img, video, svg {
      filter: hue-rotate(200deg) saturate(4) !important;
      background-color: transparent !important;
    }
    a { color: blue !important; }
  `;
  const id = 'blue-overload-style';
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('style');
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }
})();
