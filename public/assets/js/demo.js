// White label demo: rebrands the sample app (and the page accent) from the visitor's input.
(function () {
  const demo = document.querySelector("[data-demo]");
  if (!demo) return;

  const root = document.documentElement;
  const input = demo.querySelector("#demo-name");
  const nameEl = demo.querySelector("[data-demo-name]");
  const initialEl = demo.querySelector("[data-demo-initial]");
  const dateEl = demo.querySelector("[data-demo-date]");
  const swatches = [...demo.querySelectorAll(".swatches button")];

  // Sample brands shown once on load, before the visitor touches anything.
  const samples = [
    { name: "Clínica Vida", color: "#2D3FE0" },
    { name: "Odonto Leve", color: "#0B7F6F" },
    { name: "Instituto Respira", color: "#7B3FB0" },
    { name: "Clínica Vida", color: "#2D3FE0" }
  ];
  let touched = false;
  let timer = null;

  function setName(name) {
    const n = name.trim() || samples[0].name;
    nameEl.textContent = n;
    initialEl.textContent = n.charAt(0).toUpperCase();
  }

  function setColor(color) {
    root.style.setProperty("--brand", color);
    swatches.forEach(b => b.setAttribute("aria-checked", String(b.dataset.color === color)));
  }

  function stopSamples() {
    touched = true;
    clearTimeout(timer);
  }

  input.addEventListener("input", () => { stopSamples(); setName(input.value); });

  swatches.forEach((b, i) => {
    b.addEventListener("click", () => { stopSamples(); setColor(b.dataset.color); });
    b.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = swatches[(i + step + swatches.length) % swatches.length];
      next.focus();
      next.click();
    });
  });

  function renderDate() {
    const locale = root.lang || "pt-BR";
    dateEl.textContent = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" }).format(new Date());
  }
  renderDate();
  document.addEventListener("langchange", renderDate);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    let i = 1;
    const next = () => {
      if (touched || i >= samples.length) return;
      setName(samples[i].name);
      setColor(samples[i].color);
      i++;
      timer = setTimeout(next, 2200);
    };
    timer = setTimeout(next, 2400);
  }
})();
