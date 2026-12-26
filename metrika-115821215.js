(() => {
  if (location.origin !== "https://opytvekov.ru") return;
  const id = 115821215;
  let previous = location.href;
  const ym = window.ym ||= Object.assign(function () {
    ym.a.push(arguments);
  }, { a: [], l: Date.now() });
  ym(id, "init", {
    ssr: true, clickmap: true, ecommerce: "dataLayer", referrer: document.referrer,
    url: previous, accurateTrackBounce: true, trackLinks: true
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://mc.yandex.ru/metrika/tag.js?id=115821215";
  document.head.appendChild(tag);

  function track() {
    const url = location.href;
    if (url.split("#")[0] === previous.split("#")[0]) return;
    window.ym(id, "hit", url, { referer: previous });
    previous = url;
  }
  if (window.navigation) {
    window.navigation.addEventListener("currententrychange", track);
  } else {
    for (const name of ["pushState", "replaceState"]) {
      const original = history[name];
      history[name] = function (...args) {
        const result = original.apply(this, args);
        track();
        return result;
      };
    }
    window.addEventListener("popstate", track);
  }
})();
