import { ampLibraryPage, ampDetailPage } from "./amp-library.js";
// All catalogue text is inserted as text nodes. Navigation uses relative hash routes.
const main = document.querySelector("main");
const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props))
    node.setAttribute(key, value);
  node.append(...children.flat(Infinity).filter((x) => x != null));
  return node;
};
const link = (label, href, props = {}) => el("a", { href, ...props }, label);
const heading = (text) => el("h2", {}, text);
const para = (text) => el("p", {}, text);
const grid = (children) => el("div", { class: "grid" }, children);
const eyebrow = (text) => el("p", { class: "eyebrow" }, text);
const back = (text, href) => link("← " + text, href, { class: "back" });
const section = (title, ...body) => el("section", {}, heading(title), body);
const distinct = (values) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt"));
const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const src = (path) =>
  fetch("./data/" + path).then((response) => {
    if (!response.ok) throw Error(response.status);
    return response.json();
  });
let site, manual, catalog, ampLibrary, artists, presets;

function icon(kind) {
  const shapes = {
    pedal:
      '<rect x="7" y="2" width="24" height="26" rx="3"/><circle cx="14" cy="9" r="2"/><circle cx="24" cy="9" r="2"/><path d="M12 18h14v6H12z"/>',
    amp: '<rect x="2" y="5" width="34" height="20" rx="3"/><path d="M6 17h26M10 8v5m6-5v5m6-5v5m6-5v5"/>',
    cab: '<rect x="4" y="2" width="30" height="26" rx="2"/><circle cx="19" cy="15" r="9"/><circle cx="19" cy="15" r="3"/>',
  };
  const holder = el("span");
  holder.innerHTML =
    '<svg aria-hidden="true" width="38" height="30" viewBox="0 0 38 30" fill="none" stroke="currentColor" stroke-width="1.6">' +
    shapes[kind] +
    "</svg>";
  return holder.firstChild;
}
function card(title, description, href, kind = "pedal") {
  return el(
    "a",
    { class: "card", href },
    icon(kind),
    el("strong", {}, title),
    el("small", {}, description),
  );
}
function presetCard(p) {
  return card(p.name, p.tone_category + " · " + p.amp, "#/timbre/" + p.id);
}
function artistCard(a) {
  return card(a.name, a.genre, "#/banda/" + a.id, "amp");
}
function home() {
  const search = el("input", {
    type: "search",
    name: "q",
    placeholder: "Nome, banda ou timbre",
    "aria-label": "Buscar no catálogo",
  });
  const form = el(
    "form",
    { role: "search" },
    search,
    el("button", {}, "Buscar"),
  );
  form.onsubmit = (e) => {
    e.preventDefault();
    location.hash = "/timbres?" + new URLSearchParams({ q: search.value });
  };
  const stats = [
    [presets.size, "Timbres únicos"],
    [artists.size, "Bandas"],
    [
      site.artists.reduce((n, a) => n + a.reference_tracks.length, 0),
      "Associações",
    ],
    [
      site.presets.filter((p) => p.bank === "multiuse-foundation").length,
      "Multiuso",
    ],
  ];
  return [
    el(
      "div",
      { class: "hero" },
      el(
        "div",
        { class: "intro" },
        eyebrow("LIVTRA MOSAIC  /  v" + site.version),
        el("h1", {}, "Biblioteca de timbres"),
        para(
          "Explore as cadeias de efeitos, os equipamentos e as músicas de referência de cada preset.",
        ),
        form,
      ),
      el("img", { src: "./site/stack.svg", alt: "", width: 460, height: 300 }),
    ),
    el(
      "div",
      { class: "stats" },
      stats.map(([n, label]) =>
        el("div", { class: "stat" }, el("strong", {}, n), label),
      ),
    ),
    el("div", { class: "section-head" }, heading("Explorar o catálogo")),
    grid([
      card("Por timbre", "Modelos, controles e cadeia de efeitos", "#/timbres"),
      card("Por banda", "Músicas, fontes e aproximações", "#/bandas", "amp"),
      card("Multiuso", "Coleção de timbres de base", "#/multiuso", "cab"),
      card("Amplificadores", "30 modelos · equipamentos reais, artistas e fontes", "#/amplificadores", "amp"),
    ]),
    el(
      "p",
      { class: "note" },
      "Presets candidatos · Importação e avaliação de áudio pendentes.",
    ),
  ];
}

function artistPage(a) {
  const r = a.research;
  return [
    back("Bandas", "#/bandas"),
    eyebrow(a.genre),
    el("h1", {}, a.name),
    section(
      "Referências musicais",
      grid(
        a.reference_tracks.map((t, i) =>
          card(
            t.track,
            String.fromCharCode(65 + i) +
              " · " +
              t.role +
              " · " +
              presets.get(t.preset_id).name,
            "#/timbre/" + t.preset_id,
          ),
        ),
      ),
    ),
    section("Pesquisa do equipamento", para(r.fact), sources(r.sources)),
    section(
      "Aproximação na Mosaic",
      para(r.approximation),
      para("Confiança: " + r.confidence),
    ),
  ];
}
function sources(urls) {
  return el(
    "ul",
    {},
    urls.map((url) => el("li", {}, link(new URL(url).hostname, url))),
  );
}
function select(label, values) {
  const input = el(
    "select",
    {},
    el("option", { value: "" }, "Todos"),
    values.map((v) => el("option", { value: v }, v)),
  );
  input.setAttribute("aria-label", label);
  return [el("label", {}, label, input), input];
}
const searchAliases = {
  "guns-n-roses": ["GNR", "Guns and Roses"],
  "charlie-brown-jr": ["CBJR"],
  "system-of-a-down": ["SOAD"],
};
function searchable(p) {
  const related = p.artists.map((id) => artists.get(id));
  return normalize(
    [
      p.id,
      p.name,
      p.role,
      p.tone_category,
      p.amp,
      p.amp_reference,
      p.cab,
      p.cab_reference,
      ...related.flatMap((a) => [
        a.id,
        a.name,
        a.genre,
        ...(searchAliases[a.id] || []),
        a.name
          .split(/\s+/)
          .map((s) => s[0])
          .join(""),
        ...a.reference_tracks
          .filter((t) => t.preset_id === p.id)
          .map((t) => t.track),
      ]),
    ].join(" "),
  );
}
function listing(multi, params) {
  const pool = site.presets.filter(
    (p) => !multi || p.bank === "multiuse-foundation",
  );
  const search = el("input", {
    type: "search",
    value: params.get("q") || "",
    placeholder: "Buscar no catálogo",
  });
  const [toneLabel, tone] = select(
    "Timbre",
    distinct([...pool.map((p) => p.tone_category), "Punk"]),
  );
  const [styleLabel, style] = select(
    "Estilo",
    distinct(site.artists.map((a) => a.genre)),
  );
  const [artistLabel, artist] = select(
    "Banda",
    distinct(site.artists.map((a) => a.name)),
  );
  const controls = el(
    "div",
    { class: "filters" },
    el("label", {}, "Busca", search),
    toneLabel,
    styleLabel,
    artistLabel,
  );
  const count = el("p", { class: "count", role: "status" });
  const results = grid([]);
  function update() {
    const found = pool.filter((p) => {
      const related = p.artists.map((id) => artists.get(id));
      const matchTone =
        !tone.value ||
        (tone.value === "Punk"
          ? /punk/i.test(searchable(p))
          : p.tone_category === tone.value);
      return (
        matchTone &&
        searchable(p).includes(normalize(search.value)) &&
        (!style.value || related.some((a) => a.genre === style.value)) &&
        (!artist.value ||
          related.some(
            (a) =>
              a.name === artist.value &&
              (!style.value || a.genre === style.value),
          ))
      );
    });
    count.textContent = found.length + " de " + pool.length + " timbres";
    results.replaceChildren(
      ...(found.length
        ? found.map(presetCard)
        : [para("Nenhum timbre encontrado. Ajuste os filtros ou a busca.")]),
    );
  }
  controls.oninput = update;
  update();
  return [
    eyebrow("Catálogo  /  v" + site.version),
    el("h1", {}, multi ? "Multiuso" : "Timbres"),
    controls,
    count,
    results,
  ];
}
function knob(k) {
  const rotation = -135 + (270 * (k.value - k.min)) / (k.max - k.min || 1);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", 36);
  svg.setAttribute("height", 36);
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<circle cx="18" cy="18" r="15" fill="#343a34" stroke="#929c8a"/><path d="M18 5v7" stroke="#efc581" stroke-width="3"/>';
  svg.lastChild.setAttribute("transform", "rotate(" + rotation + " 18 18)");
  return el(
    "div",
    { class: "control" },
    svg,
    el("strong", {}, k.name),
    el("div", {}, k.value + " " + k.unit),
    el("small", {}, k.min + " a " + k.max + " " + k.unit + " · " + k.evidence),
  );
}
function modulePanel(m) {
  return el(
    "article",
    { class: "module" },
    el(
      "h3",
      {},
      icon(m.module === "AMP" ? "amp" : m.module === "CAB" ? "cab" : "pedal"),
      m.module + " · " + (m.model ?? "Modelo não confirmado"),
      el("span", { class: "status" }, m.enabled ? "ON" : "OFF"),
    ),
    el("div", { class: "controls" }, m.knobs.map(knob)),
    m.unmapped_count
      ? para(
          "não confirmado — valor bruto: " +
            m.raw_normalized.slice(m.knobs.length).join(", "),
        )
      : null,
    el(
      "details",
      {},
      el("summary", {}, "Valores normalizados"),
      m.raw_normalized.join(" · "),
    ),
  );
}
function presetPage(p) {
  const bank = catalog.banks.find((b) => b.id === p.bank);
  const profile = site.profile;
  return [
    back("Timbres", "#/timbres"),
    eyebrow(p.tone_category + " / v" + p.version),
    el("h1", {}, p.name),
    para(p.role),
    el(
      "p",
      { class: "note" },
      [
        p.status === "candidate" ? "Candidato" : p.status,
        "Importação " +
          (p.import_status === "pending" ? "pendente" : p.import_status),
        "Áudio " + (p.audio_status === "pending" ? "pendente" : p.audio_status),
      ].join(" · "),
    ),
    para(
      profile.guitar +
        " · " +
        p.pickup +
        " · " +
        profile.tuning +
        " · saída " +
        profile.output,
    ),
    para(
      "AMP " +
        p.amp +
        " (" +
        p.amp_reference +
        ") · CAB " +
        p.cab +
        " (" +
        p.cab_reference +
        ")",
    ),
    ampLibrary.families.some((f) => f.slots.includes(p.amp))
      ? link("Consultar amplificador de referência", "#/amplificadores/" + ampLibrary.families.find((f) => f.slots.includes(p.amp)).id)
      : null,
    para("Volume individual do preset: " + p.preset_volume),
    section("Cadeia de efeitos", p.modules.map(modulePanel)),
    section(
      "Bandas e músicas",
      p.artists.length ? null : para("Timbre multiuso sem associação a uma banda."),
      grid(
        p.artists.map((id) => {
          const a = artists.get(id);
          return card(
            a.name,
            a.reference_tracks
              .filter((t) => t.preset_id === p.id)
              .map((t) => t.track)
              .join(" · "),
            "#/banda/" + id,
            "amp",
          );
        }),
      ),
    ),
    section(
      "Receita e histórico",
      para(p.source),
      bank.note ? para(bank.note) : null,
      bank.revision_note ? para(bank.revision_note) : null,
      el(
        "div",
        { class: "actions" },
        link("Baixar receita do banco (JSON)", "./" + bank.recipe, {
          download: "",
        }),
        link("Documentação e ajustes", "./" + bank.docs),
        bank.previous_docs
          ? link("Revisão anterior", "./" + bank.previous_docs)
          : null,
      ),
      para(
        "Pacote .npreset privado. Gere os arquivos localmente com um backup compatível, seguindo a documentação do banco.",
      ),
    ),
  ];
}
function range(p) {
  return (
    p.name +
    " · " +
    (p.options
      ? p.options.join(" / ")
      : p.description && p.min == null
        ? p.description
        : p.min + " a " + p.max + " " + (p.unit || ""))
  );
}
function manualPage() {
  const inventory = (title, items, kind) =>
    el(
      "details",
      {},
      el("summary", {}, title + " · " + items.length),
      el(
        "dl",
        {},
        items.map((i) => [
          el("dt", {}, icon(kind), i.name),
          el("dd", {}, i.equipment),
        ]),
      ),
    );
  const labels = {
    preset_locations_manual: "Posições de preset",
    factory_presets_manual: "Presets de fábrica",
    bank: "Bancos",
    stomp: "STOMP",
    tuner: "Afinador",
    save: "Salvamento",
    global: "Controles globais",
    master: "Master",
    preset_volume: "Volume individual",
  };
  return [
    eyebrow("Referência técnica"),
    el("h1", {}, "Equipamentos e manual"),
    para(manual.source),
    link("Downloads oficiais LIVTRA", manual.source_url),
    section(
      "Inventário",
      link("Abrir biblioteca ilustrada de amplificadores", "#/amplificadores"),
      inventory("Amplificadores", manual.amps, "amp"),
      inventory("Caixas", manual.cabs, "cab"),
    ),
    section(
      "Módulos e parâmetros",
      Object.entries(manual.modules).map(([name, items]) =>
        el(
          "details",
          {},
          el("summary", {}, name),
          el(
            "dl",
            {},
            items.map((i) => [
              el("dt", {}, i.name),
              el(
                "dd",
                {},
                i.parameters.map(range).join(" · ") ||
                  i.description ||
                  "Parâmetros não listados",
              ),
            ]),
          ),
        ),
      ),
    ),
    section(
      "Funções do hardware",
      el(
        "dl",
        {},
        Object.entries(manual.hardware).map(([key, val]) => [
          el("dt", {}, labels[key]),
          el("dd", {}, Array.isArray(val) ? val.map(range).join(" · ") : val),
        ]),
      ),
    ),
    section(
      "Divergências de firmware",
      el(
        "ul",
        {},
        manual.firmware_notes.map((n) => el("li", {}, n)),
      ),
    ),
  ];
}
function render() {
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const [, page, id] = path.split("/");
  let body;
  if (path === "/") body = home();
  else if (page === "timbres" || page === "multiuso")
    body = listing(page === "multiuso", new URLSearchParams(query));
  else if (page === "bandas")
    body = [
      eyebrow("Catálogo / artistas"),
      el("h1", {}, "Bandas"),
      grid(site.artists.map(artistCard)),
    ];
  else if (page === "banda" && artists.has(id))
    body = artistPage(artists.get(id));
  else if (page === "timbre" && presets.has(id))
    body = presetPage(presets.get(id));
  else if (page === "amplificadores" && !id) body = ampLibraryPage(ampLibrary, new URLSearchParams(query));
  else if (page === "amplificadores" && ampLibrary.families.some(f => f.id === id))
    body = ampDetailPage(ampLibrary, ampLibrary.families.find(f => f.id === id), site.presets);
  else if (page === "manual") body = manualPage();
  else
    body = [
      el("h1", {}, "Página não encontrada"),
      link("Voltar ao início", "#/"),
    ];
  main.replaceChildren(...body);
  document.title = main.querySelector("h1").textContent + " | Mosaic Tone Lab";
  const active = { banda: "bandas", timbre: "timbres" }[page] || page || "";
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === "#/" + active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
try {
  [site, manual, catalog, ampLibrary] = await Promise.all(
    [
      "site-catalog-v0.1.json",
      "manual-reference-v0.1.json",
      "catalog.json",
      "amp-library-v0.1.json",
    ].map(src),
  );
  artists = new Map(site.artists.map((a) => [a.id, a]));
  presets = new Map(site.presets.map((p) => [p.id, p]));
  render();
  window.onhashchange = () => {
    render();
    main.focus();
    window.scrollTo(0, 0);
  };
} catch {
  main.replaceChildren(
    el("h1", {}, "Falha ao carregar o catálogo"),
    para("Confira a conexão e recarregue a página."),
    link("Tentar novamente", location.href.split("#")[0]),
  );
}
