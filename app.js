(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- tárolás (localStorage) ----------
  const KEY = { edits: "anat.edits", deleted: "anat.deleted", ratings: "anat.ratings", sets: "anat.sets", images: "anat.images", inactive: "anat.inactive" };
  const load = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let edits = load(KEY.edits, {});      // id -> teljes kártya (felülírt vagy új)
  let deleted = load(KEY.deleted, []);  // törölt beépített id-k
  let ratings = load(KEY.ratings, {});  // id -> ok | bad | verybad
  let sets = load(KEY.sets, {});        // név -> [id]
  let userImages = load(KEY.images, {}); // kulcs -> {src(dataURL), title}
  let inactive = new Set(load(KEY.inactive, [])); // elrejtett (inaktivált) kártya-id-k
  const saveInactive = () => save(KEY.inactive, [...inactive]);

  const TOPICS = ANAT.topics, TETELEK = ANAT.tetelek;
  const images = () => ({ ...ANAT.images, ...userImages });
  const baseIds = new Set(ANAT.cards.map(c => c.id));
  const tetelOf = id => TETELEK.find(t => t.id === id);
  const topicOf = card => tetelOf(card.tetel)?.topic ?? card.tetel.split("/")[0];

  function allCards() {
    const list = ANAT.cards.filter(c => !deleted.includes(c.id)).map(c => edits[c.id] || c);
    Object.values(edits).forEach(c => { if (!baseIds.has(c.id)) list.push(c); });
    return list;
  }
  const byId = id => allCards().find(c => c.id === id);
  // gyakorlásban, böngészésben és összefoglalóknál csak az aktív kártyák számítanak
  const activeCards = () => allCards().filter(c => !inactive.has(c.id));
  const matchState = (id, f) => f === "all" || (f === "inactive") === inactive.has(id);
  const matchText = (c, q) => !q || (frontText(c) + " " + c.back + " " + c.tetel).toLowerCase().includes(q);
  function setActive(ids, on) {
    ids.forEach(id => on ? inactive.delete(id) : inactive.add(id));
    saveInactive();
  }
  const frontText = c => c.type === "image" ? (c.front || `Mit jelöl az ábrán a(z) „${c.num}”?`) : c.front;
  const RATE_LABEL = { ok: "megy", bad: "nem megy", verybad: "nagyon nem megy" };

  function matchRate(id, f) {
    const r = ratings[id];
    if (f === "all") return true;
    if (f === "unrated") return !r;
    if (f === "weak") return r === "bad" || r === "verybad";
    return r === f;
  }

  // ---------- navigáció ----------
  function show(view) {
    $$("nav button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    $$(".view").forEach(v => v.classList.toggle("active", v.id === view));
    if (view === "browse") renderBrowse();
    if (view === "notes") renderNotes();
    if (view === "edit") renderEditList();
    if (view === "practice") updateSetupCount();
    window.scrollTo(0, 0);
  }
  $$("nav button").forEach(b => b.onclick = () => show(b.dataset.view));

  // ---------- GYAKORLÁS: beállítás ----------
  let scope = "all";
  const scopeValue = $("#scopeValue");
  function fillScopeValue() {
    scopeValue.hidden = scope === "all";
    let opts = [];
    if (scope === "topic") opts = TOPICS.map(t => [t.id, t.name]);
    if (scope === "tetel") opts = TETELEK.map(t => [t.id, `${t.id}. ${t.title}`]);
    if (scope === "set") opts = Object.keys(sets).map(n => [n, `${n} (${sets[n].length} kártya)`]);
    scopeValue.innerHTML = opts.length ? opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")
      : `<option value="">— még nincs mentett készlet (Kártyák fülön tudsz menteni) —</option>`;
    updateSetupCount();
  }
  $$("#scopeSeg button").forEach(b => b.onclick = () => {
    scope = b.dataset.scope;
    $$("#scopeSeg button").forEach(x => x.classList.toggle("on", x === b));
    fillScopeValue();
  });
  ["#scopeValue", "#typeFilter", "#rateFilter"].forEach(s => $(s).onchange = updateSetupCount);

  function setupPool() {
    const type = $("#typeFilter").value, rate = $("#rateFilter").value, v = scopeValue.value;
    return activeCards().filter(c => {
      if (scope === "topic" && topicOf(c) !== v) return false;
      if (scope === "tetel" && c.tetel !== v) return false;
      if (scope === "set" && !(sets[v] || []).includes(c.id)) return false;
      if (type !== "all" && c.type !== type) return false;
      return matchRate(c.id, rate);
    });
  }
  function updateSetupCount() { $("#setupCount").textContent = `${setupPool().length} kártya felel meg a beállításnak`; }

  // ---------- GYAKORLÁS: menet ----------
  let queue = [], idx = 0, lastQueue = [], sessionRates = {};
  const card = $("#flashcard");
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function startSession(cards) {
    cards = cards.filter(c => c && !inactive.has(c.id));
    if (!cards.length) { alert("Nincs a beállításnak megfelelő kártya."); return; }
    lastQueue = cards.map(c => c.id);
    queue = $("#shuffle").checked ? shuffle(cards) : cards.slice();
    idx = 0; sessionRates = {};
    $("#setup").hidden = true; $("#done").hidden = true; $("#session").hidden = false;
    show("practice"); renderCard();
  }
  $("#startBtn").onclick = () => startSession(setupPool());

  function backHTML(c) {
    const lines = String(c.back).split("\n").map(s => s.trim()).filter(Boolean);
    const body = lines.length > 1 ? `<ul class="${lines.length > 7 ? "many" : ""}">${lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : `<div class="single">${esc(lines[0] || "")}</div>`;
    return body;
  }
  function renderCard(keepFlip = false) {
    const c = queue[idx];
    // visszafordítás animáció nélkül, hogy a következő kártya válasza ne villanjon fel
    card.style.transition = "none";
    card.classList.toggle("flipped", keepFlip);
    void card.offsetWidth;
    card.style.transition = "";
    const t = tetelOf(c.tetel);
    const tag = `<span class="tag">${esc(c.tetel)}${t ? " · " + esc(t.title.split(".")[0]) : ""}</span>`;
    const r = ratings[c.id];
    const rtag = r ? `<span class="rtag ${r}">${RATE_LABEL[r]}</span>` : "";
    const img = c.type === "image" ? images()[c.img] : null;
    $("#cardFront").innerHTML = tag + rtag + (img
      ? `<div class="imgq"><img src="${esc(img.src)}" alt=""><div><div class="bignum">${esc(c.num)}</div><div class="q">${esc(frontText(c))}</div><div class="sub" style="text-align:left">${esc(img.title || "")}</div></div></div>`
      : `<div class="q">${esc(frontText(c))}</div><div class="sub">${c.type === "image" ? "(a kép nem található)" : "fordítsd meg a válaszért"}</div>`);
    $("#cardBack").innerHTML = tag + `<div class="backtitle">${c.type === "image" ? `„${esc(c.num)}” az ábrán` : esc(c.front)}</div>` + backHTML(c);
    $("#progText").textContent = `${idx + 1} / ${queue.length}`;
    $("#progBar").style.width = `${(idx / queue.length) * 100}%`;
    card.focus({ preventScroll: true });
  }
  const flip = () => card.classList.toggle("flipped");

  // ---------- érintés: koppintás = fordítás, húzás = értékelés ----------
  const stage = $(".card-stage"), swipeLabel = $("#swipeLabel");
  const SWIPE = { ok: ["Megy", "ok"], bad: ["Nem megy", "bad"], verybad: ["Nagyon nem megy", "verybad"] };
  let drag = null;
  const swipeDir = (dx, dy) => {
    if (dy < -80 && Math.abs(dy) > Math.abs(dx)) return "verybad";
    if (dx > 80) return "ok";
    if (dx < -80) return "bad";
    return null;
  };
  const resetStage = () => { stage.style.transition = "transform .25s"; stage.style.transform = ""; swipeLabel.className = "swipe-label"; };
  card.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    drag = { x: e.clientX, y: e.clientY, moved: false };
    card.setPointerCapture(e.pointerId);
    stage.style.transition = "none";
  });
  card.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 12) drag.moved = true;
    if (!drag.moved || !card.classList.contains("flipped")) return;
    stage.style.transform = `translate(${dx}px, ${Math.min(dy, 0)}px) rotate(${dx / 30}deg)`;
    const d = swipeDir(dx, dy);
    swipeLabel.textContent = d ? SWIPE[d][0] : "";
    swipeLabel.className = "swipe-label" + (d ? " show " + SWIPE[d][1] : "");
  });
  card.addEventListener("pointerup", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, moved = drag.moved;
    drag = null;
    if (!moved) { flip(); return; }
    const d = card.classList.contains("flipped") ? swipeDir(dx, dy) : null;
    if (!d) { resetStage(); return; }
    stage.style.transition = "transform .22s ease-in";
    stage.style.transform = d === "verybad" ? "translateY(-120vh)" : `translateX(${d === "ok" ? "" : "-"}120vw) rotate(${d === "ok" ? 15 : -15}deg)`;
    setTimeout(() => { stage.style.transition = "none"; stage.style.transform = ""; swipeLabel.className = "swipe-label"; rate(d); }, 220);
  });
  card.addEventListener("pointercancel", () => { drag = null; resetStage(); });

  function rate(r) {
    const c = queue[idx];
    ratings[c.id] = r; save(KEY.ratings, ratings);
    sessionRates[c.id] = r;
    next();
  }
  function next() { if (idx < queue.length - 1) { idx++; renderCard(); } else finish(); }
  function prev() { if (idx > 0) { idx--; renderCard(); } }
  $$(".rate button").forEach(b => b.onclick = () => rate(b.dataset.rate));

  function finish() {
    $("#progBar").style.width = "100%";
    $("#session").hidden = true; $("#done").hidden = false;
    const cnt = { ok: 0, bad: 0, verybad: 0 };
    Object.values(sessionRates).forEach(r => cnt[r]++);
    $("#doneStats").innerHTML =
      `<div class="stat r-ok"><b>${cnt.ok}</b>megy</div><div class="stat r-bad"><b>${cnt.bad}</b>nem megy</div><div class="stat r-verybad"><b>${cnt.verybad}</b>nagyon nem megy</div>`;
    $("#againWeak").disabled = !(cnt.bad + cnt.verybad);
  }
  $("#againWeak").onclick = () => startSession(lastQueue.map(byId).filter(c => c && (sessionRates[c.id] === "bad" || sessionRates[c.id] === "verybad")));
  $("#againAll").onclick = () => startSession(lastQueue.map(byId).filter(Boolean));
  const toSetup = () => { $("#session").hidden = true; $("#done").hidden = true; $("#setup").hidden = false; fillScopeValue(); };
  $("#backSetup").onclick = toSetup; $("#stopBtn").onclick = toSetup;

  document.addEventListener("keydown", e => {
    if (!$("#practice").classList.contains("active") || $("#session").hidden || !$("#liveEdit").hidden) return;
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "e" || e.key === "E") { e.preventDefault(); openLiveEdit(); return; }
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    else if (e.key === "1") rate("ok");
    else if (e.key === "2") rate("bad");
    else if (e.key === "3") rate("verybad");
    else if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  });

  // ---------- BÖNGÉSZÉS ----------
  const selected = new Set();
  function fillBrowseFilters() {
    $("#bTopic").innerHTML = `<option value="all">minden témakör</option>` + TOPICS.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("");
    fillBrowseTetel();
  }
  function fillBrowseTetel() {
    const tp = $("#bTopic").value;
    const list = TETELEK.filter(t => tp === "all" || t.topic === tp);
    $("#bTetel").innerHTML = `<option value="all">minden tétel</option>` + list.map(t => `<option value="${t.id}">${esc(t.id + ". " + t.title)}</option>`).join("");
  }
  function browsePool() {
    const q = $("#bSearch").value.trim().toLowerCase(), tp = $("#bTopic").value, tt = $("#bTetel").value, ty = $("#bType").value, rt = $("#bRate").value, st = $("#bState").value;
    return allCards().filter(c =>
      (tp === "all" || topicOf(c) === tp) && (tt === "all" || c.tetel === tt) && (ty === "all" || c.type === ty) &&
      matchRate(c.id, rt) && matchState(c.id, st) && matchText(c, q));
  }
  function renderBrowse() {
    const pool = browsePool(), showBack = $("#bShowBack").checked, imgs = images();
    updateBrowseCount(pool);
    $("#bGrid").innerHTML = pool.map(c => {
      const r = ratings[c.id], img = c.type === "image" ? imgs[c.img] : null, off = inactive.has(c.id);
      return `<div class="mini ${selected.has(c.id) ? "sel" : ""} ${off ? "inactive" : ""}" data-id="${esc(c.id)}">
        ${off ? `<span class="badge-off">inaktív</span>` : ""}
        <div class="mhead"><label class="check"><input type="checkbox" ${selected.has(c.id) ? "checked" : ""}> ${esc(c.tetel)} · ${c.type === "image" ? "kép" : "fogalom"}</label>
          <span title="${r ? RATE_LABEL[r] : "nem értékelt"}"><span class="dot ${r || ""}"></span></span></div>
        ${img ? `<img src="${esc(img.src)}" alt="">` : ""}
        <div class="mfront">${esc(frontText(c))}</div>
        ${showBack ? `<div class="mback">${esc(c.back)}</div>` : ""}
        <div class="actions"><button class="ghost" data-toggle="${esc(c.id)}">${off ? "Visszaállítás" : "Elrejtés"}</button><button class="ghost" data-edit="${esc(c.id)}">Szerkesztés</button></div>
      </div>`;
    }).join("") || `<p class="muted">Nincs találat.</p>`;
    renderSets();
  }
  $("#bTopic").onchange = () => { fillBrowseTetel(); renderBrowse(); };
  ["#bTetel", "#bType", "#bRate", "#bState", "#bShowBack"].forEach(s => $(s).onchange = renderBrowse);
  function updateBrowseCount(pool = browsePool()) {
    $("#bCount").textContent = `${pool.length} kártya · ${selected.size} kijelölve`;
    $("#bDeact").disabled = $("#bReact").disabled = !selected.size;
  }
  function toggleSelect(m, on) {
    on ? selected.add(m.dataset.id) : selected.delete(m.dataset.id);
    m.classList.toggle("sel", on);
    $("input[type=checkbox]", m).checked = on;
    updateBrowseCount();
  }
  $("#bSearch").oninput = renderBrowse;
  $("#bGrid").addEventListener("change", e => {
    const m = e.target.closest(".mini"); if (!m || e.target.type !== "checkbox") return;
    toggleSelect(m, e.target.checked);
  });
  // a kártya bármely részére koppintva ki/be jelöl (tableten így könnyű többet kijelölni)
  $("#bGrid").addEventListener("click", e => {
    const m = e.target.closest(".mini"); if (!m) return;
    if (e.target.dataset.edit) { openEditor(e.target.dataset.edit); show("edit"); }
    else if (e.target.dataset.toggle) { const id = e.target.dataset.toggle; setActive([id], inactive.has(id)); renderBrowse(); }
    else if (e.target.tagName === "IMG") lightbox(e.target.src);
    else if (!e.target.closest("label, button, input")) toggleSelect(m, !selected.has(m.dataset.id));
  });
  function bulkActive(on) {
    if (!selected.size) return;
    const n = selected.size;
    setActive([...selected], on);
    selected.clear(); renderBrowse();
    toast(on ? `${n} kártya visszaállítva` : `${n} kártya elrejtve – gyakorlásban nem jelenik meg`);
  }
  $("#bDeact").onclick = () => bulkActive(false);
  $("#bReact").onclick = () => bulkActive(true);
  $("#bSelAll").onclick = () => { browsePool().forEach(c => selected.add(c.id)); renderBrowse(); };
  $("#bSelNone").onclick = () => { selected.clear(); renderBrowse(); };
  $("#bSaveSet").onclick = () => {
    if (!selected.size) { alert("Előbb jelölj ki kártyákat (a jelölőnégyzettel)."); return; }
    const name = prompt("A készlet neve:", "Saját készlet " + (Object.keys(sets).length + 1));
    if (!name) return;
    sets[name.trim()] = [...selected]; save(KEY.sets, sets); renderSets();
  };
  $("#bPractice").onclick = () => {
    const pool = selected.size ? activeCards().filter(c => selected.has(c.id)) : browsePool().filter(c => !inactive.has(c.id));
    startSession(pool);
  };
  function renderSets() {
    const names = Object.keys(sets);
    $("#setsList").innerHTML = names.length ? `<span class="muted small" style="align-self:center">Mentett készletek:</span>` + names.map(n =>
      `<span class="chip"><a data-play="${esc(n)}" style="cursor:pointer">▶ ${esc(n)} (${sets[n].length})</a><button title="Kijelölés betöltése" data-load="${esc(n)}">✎</button><button title="Törlés" data-del="${esc(n)}">✕</button></span>`).join("") : "";
  }
  $("#setsList").onclick = e => {
    const d = e.target.dataset;
    if (d.play) startSession(activeCards().filter(c => sets[d.play].includes(c.id)));
    if (d.load) { selected.clear(); sets[d.load].forEach(id => selected.add(id)); renderBrowse(); }
    if (d.del && confirm(`Törlöd a(z) „${d.del}” készletet? (A kártyák megmaradnak.)`)) { delete sets[d.del]; save(KEY.sets, sets); renderSets(); }
  };

  // ---------- ÖSSZEFOGLALÓK ----------
  let currentNote = TETELEK[0]?.id;
  function renderNotes() {
    $("#notesNav").innerHTML = TOPICS.map(tp => {
      const items = TETELEK.filter(t => t.topic === tp.id);
      return `<h4>${esc(tp.name)}</h4>` + (items.length ? items.map(t =>
        `<a data-note="${t.id}" class="${t.id === currentNote ? "on" : ""}"><b>${t.id}</b> ${esc(t.title)}</a>`).join("")
        : `<div class="empty">(a teljes verzióban)</div>`);
    }).join("");
    const t = tetelOf(currentNote);
    const n = activeCards().filter(c => c.tetel === currentNote).length;
    $("#noteBody").innerHTML = t ? `<div class="nhead"><div><div class="muted small">${esc(t.id)}. tétel</div><h2>${esc(t.title)}</h2></div>
      <button class="primary" id="practiceNote">Gyakorlás (${n} kártya)</button></div>` + (ANAT.notes[t.id] || "<p class='muted'>Ehhez a tételhez még nincs összefoglaló.</p>") : "";
    const pb = $("#practiceNote"); if (pb) pb.onclick = () => startSession(activeCards().filter(c => c.tetel === currentNote));
  }
  $("#notesNav").onclick = e => { const a = e.target.closest("[data-note]"); if (a) { currentNote = a.dataset.note; renderNotes(); } };
  $("#noteBody").addEventListener("click", e => { if (e.target.tagName === "IMG") lightbox(e.target.src); });

  // ---------- SZERKESZTÉS ----------
  let editingId = null;
  function fillEditSelects() {
    $("#eTetel").innerHTML = TETELEK.map(t => `<option value="${t.id}">${esc(t.id + ". " + t.title)}</option>`).join("");
    const imgs = images();
    $("#eImg").innerHTML = Object.entries(imgs).map(([k, v]) => `<option value="${esc(k)}">${esc(v.title || k)}</option>`).join("");
  }
  function syncType() {
    const isImg = $("#eType").value === "image";
    $("#eImgBox").hidden = !isImg;
    $("#eFrontHint").textContent = isImg ? "(üresen hagyva: „Mit jelöl az ábrán a(z) „N”?”)" : "";
    $("#ePreview").src = isImg ? (images()[$("#eImg").value]?.src || "") : "";
  }
  $("#eType").onchange = syncType; $("#eImg").onchange = syncType;
  $("#eUpload").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      const key = "u-" + Date.now();
      userImages[key] = { src: rd.result, title: f.name };
      try { save(KEY.images, userImages); } catch { delete userImages[key]; alert("A kép túl nagy a böngésző tárhelyéhez. Próbálj kisebb képet."); return; }
      fillEditSelects(); $("#eImg").value = key; syncType();
    };
    rd.readAsDataURL(f);
  };

  function openEditor(id) {
    editingId = id || null;
    const c = id ? byId(id) : null;
    fillEditSelects();
    $("#editTitle").textContent = c ? "Kártya szerkesztése" : "Új kártya";
    $("#eTetel").value = c?.tetel || $("#eTetel").value;
    $("#eType").value = c?.type || "term";
    if (c?.img) $("#eImg").value = c.img;
    $("#eNum").value = c?.num || "";
    $("#eFront").value = c?.front || "";
    $("#eBack").value = c?.back || "";
    $("#eDelete").hidden = !c;
    $("#eToggle").hidden = !c;
    $("#eToggle").textContent = c && inactive.has(c.id) ? "Visszaállítás (aktiválás)" : "Elrejtés (inaktiválás)";
    $("#eInactiveNote").hidden = !(c && inactive.has(c.id));
    $("#eReset").hidden = !(c && baseIds.has(c.id) && edits[c.id]);
    $("#eMsg").textContent = "";
    syncType(); renderEditList();
  }
  $("#eNew").onclick = () => openEditor(null);
  $("#editForm").onsubmit = e => {
    e.preventDefault();
    const type = $("#eType").value;
    const c = { id: editingId || "u" + Date.now(), tetel: $("#eTetel").value, type, front: $("#eFront").value.trim(), back: $("#eBack").value.trim() };
    if (type === "image") { c.img = $("#eImg").value; c.num = $("#eNum").value.trim(); if (!c.num) { alert("Add meg, melyik számra kérdezzen rá."); return; } }
    else if (!c.front) { alert("Az előlap nem lehet üres."); return; }
    if (!c.back) { alert("A hátlap nem lehet üres."); return; }
    edits[c.id] = c; save(KEY.edits, edits);
    editingId = c.id;
    openEditor(c.id);
    $("#eMsg").textContent = "Elmentve ✓";
  };
  $("#eDelete").onclick = () => {
    if (!editingId || !confirm("Biztosan törlöd ezt a kártyát?")) return;
    if (baseIds.has(editingId)) { deleted.push(editingId); save(KEY.deleted, deleted); }
    delete edits[editingId]; save(KEY.edits, edits);
    delete ratings[editingId]; save(KEY.ratings, ratings);
    if (inactive.delete(editingId)) saveInactive();
    openEditor(null);
    $("#eMsg").textContent = "Törölve.";
  };
  $("#eReset").onclick = () => { delete edits[editingId]; save(KEY.edits, edits); openEditor(editingId); $("#eMsg").textContent = "Visszaállítva az eredetire."; };

  $("#eToggle").onclick = () => {
    if (!editingId) return;
    const wasOff = inactive.has(editingId);
    setActive([editingId], wasOff);
    openEditor(editingId);
    $("#eMsg").textContent = wasOff ? "Visszaállítva – újra megjelenik a gyakorlásban." : "Elrejtve – gyakorlásban nem jelenik meg.";
  };

  function fillEditFilters() {
    $("#eTopicF").innerHTML = `<option value="all">minden témakör</option>` + TOPICS.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("");
    fillEditTetelF();
  }
  function fillEditTetelF() {
    const tp = $("#eTopicF").value;
    $("#eTetelF").innerHTML = `<option value="all">minden tétel</option>` +
      TETELEK.filter(t => tp === "all" || t.topic === tp).map(t => `<option value="${t.id}">${esc(t.id + ". " + t.title)}</option>`).join("");
  }
  function renderEditList() {
    const q = $("#eSearch").value.trim().toLowerCase(), tp = $("#eTopicF").value, tt = $("#eTetelF").value, st = $("#eStateF").value;
    const list = allCards().filter(c => (tp === "all" || topicOf(c) === tp) && (tt === "all" || c.tetel === tt) && matchState(c.id, st) && matchText(c, q));
    $("#eCount").textContent = `${list.length} kártya`;
    $("#eList").innerHTML = list.map(c =>
      `<li data-id="${esc(c.id)}" class="${c.id === editingId ? "on" : ""} ${inactive.has(c.id) ? "off" : ""}"><span class="dot ${ratings[c.id] || ""}"></span>${esc(frontText(c))}<span class="t">${esc(c.tetel)}${edits[c.id] ? " · ✎" : ""}${inactive.has(c.id) ? " · inaktív" : ""}</span></li>`).join("")
      || `<li class="muted">Nincs találat.</li>`;
  }
  $("#eSearch").oninput = renderEditList;
  $("#eTopicF").onchange = () => { fillEditTetelF(); renderEditList(); };
  ["#eTetelF", "#eStateF"].forEach(s => $(s).onchange = renderEditList);
  $("#eList").onclick = e => { const li = e.target.closest("li[data-id]"); if (li) openEditor(li.dataset.id); };

  // ---------- ÉLŐ SZERKESZTÉS gyakorlás közben ----------
  const live = $("#liveEdit");
  function openLiveEdit() {
    const c = queue[idx]; if (!c) return;
    const isImg = c.type === "image";
    $("#lTetel").textContent = c.tetel;
    $("#lNumBox").hidden = !isImg;
    $("#lNum").value = c.num || "";
    $("#lFront").value = c.front || "";
    $("#lFront").placeholder = isImg ? "üresen: „Mit jelöl az ábrán a(z) …?”" : "";
    $("#lBack").value = c.back || "";
    live.hidden = false;
    $("#lBack").focus();
  }
  const closeLive = () => { live.hidden = true; card.focus({ preventScroll: true }); };
  $("#liveEditBtn").onclick = openLiveEdit;
  $("#lCancel").onclick = closeLive;
  live.addEventListener("click", e => { if (e.target === live) closeLive(); });
  live.addEventListener("keydown", e => { if (e.key === "Escape") closeLive(); });
  $("#liveForm").onsubmit = e => {
    e.preventDefault();
    const old = queue[idx], c = { ...old, front: $("#lFront").value.trim(), back: $("#lBack").value.trim() };
    if (c.type === "image") { c.num = $("#lNum").value.trim(); if (!c.num) { alert("Add meg, melyik számra kérdezzen rá."); return; } }
    else if (!c.front) { alert("Az előlap nem lehet üres."); return; }
    if (!c.back) { alert("A hátlap nem lehet üres."); return; }
    edits[c.id] = c; save(KEY.edits, edits);
    queue[idx] = c;
    const flipped = card.classList.contains("flipped");
    live.hidden = true;
    renderCard(flipped);
    toast("Kártya elmentve ✓");
  };
  $("#liveHideBtn").onclick = () => {
    const c = queue[idx]; if (!c) return;
    setActive([c.id], false);
    queue.splice(idx, 1);
    toast("Kártya elrejtve – a Kártyák fülön visszaállíthatod");
    if (!queue.length) { toSetup(); return; }
    if (idx >= queue.length) { finish(); return; }
    renderCard();
  };

  // ---------- rövid visszajelzés ----------
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // export / import
  $("#exportBtn").onclick = () => {
    const blob = new Blob([JSON.stringify({ edits, deleted, ratings, sets, userImages, inactive: [...inactive] }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `anat-mentes-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  $("#importFile").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => {
      const d = JSON.parse(t);
      edits = d.edits || {}; deleted = d.deleted || []; ratings = d.ratings || {}; sets = d.sets || {}; userImages = d.userImages || {};
      inactive = new Set(d.inactive || []);
      Object.entries({ edits, deleted, ratings, sets, images: userImages, inactive: [...inactive] }).forEach(([k, v]) => save(KEY[k], v));
      alert("Importálva ✓"); openEditor(null);
    }).catch(() => alert("Hibás fájl."));
  };
  $("#resetRatings").onclick = () => { if (confirm("Minden „megy / nem megy” jelölést törölsz?")) { ratings = {}; save(KEY.ratings, ratings); renderEditList(); } };

  // ---------- kép nagyítás ----------
  function lightbox(src) { const lb = $("#lightbox"); $("img", lb).src = src; lb.hidden = false; }
  $("#lightbox").onclick = () => $("#lightbox").hidden = true;

  // init
  fillScopeValue(); fillBrowseFilters(); fillEditFilters(); openEditor(null);

  // offline működés + tartós tárolás kérése (tableten fontos)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
})();
