(() => {
  const $ = (s) => document.querySelector(s);
  const DOORS = window.DOORS, KEY = "coach-maria";
  const ids = DOORS.flatMap((d) => d.tasks.map((t) => t.id));
  const preview = new URLSearchParams(location.search).has("preview");
  let state = { done: [], opened: [] };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
  const save = () => { try { if (!preview) localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

  const day = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const nice = (s) => day(s).toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" });
  const unlocked = (d) => preview || new Date() >= day(d.opens);
  const isDone = (id) => state.done.includes(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  // A progress link carries ticks in its address, e.g. #done=course,wwcc
  let shared = false;
  const readLink = () => {
    const m = location.hash.match(/^#done=([\w,-]*)/);
    if (!m) return;
    state.done = [...new Set([...state.done, ...m[1].split(",").filter((i) => ids.includes(i))])];
    shared = true; save();
    history.replaceState(null, "", location.pathname + location.search);
  };

  const court = $("#court");
  const buttons = DOORS.map((d, i) => {
    const b = el("button", "door"); b.type = "button"; b.style.gridArea = "abcdef"[i];
    const inside = el("span", "inside"), leaf = el("span", "leaf");
    inside.append(el("b", "", d.name), el("span", "balls"));
    leaf.append(el("span", "num", String(i + 1)), el("span", "when"));
    b.append(inside, leaf);
    b.addEventListener("click", () => press(i));
    court.append(b);
    return b;
  });

  function draw() {
    DOORS.forEach((d, i) => {
      const b = buttons[i], open = state.opened.includes(i) && unlocked(d), ready = unlocked(d) && !open;
      const n = d.tasks.filter((t) => isDone(t.id)).length;
      b.classList.toggle("open", open); b.classList.toggle("ready", ready);
      b.querySelector(".when").textContent = ready ? "Open me" : "Opens " + nice(d.opens);
      b.querySelector(".balls").replaceChildren(...d.tasks.map((t) => el("span", "ball" + (isDone(t.id) ? " in" : ""))));
      b.setAttribute("aria-label", open ? `Door ${i + 1}, ${d.name}, ${n} of ${d.tasks.length} done` : ready ? `Door ${i + 1}, ready to open` : `Door ${i + 1}, opens ${nice(d.opens)}`);
    });
    const first = DOORS[0], left = first.tasks.filter((t) => !isDone(t.id)).length;
    const days = Math.ceil((day("2027-01-01") - new Date()) / 864e5);
    $("#lead").textContent = "Six doors from your first online course to Level 1. Each one opens on its date.";
    $("#count").textContent = !left ? "Door 1 is finished. You're ready to apply."
      : days > 0 ? `${left} ${left === 1 ? "thing" : "things"} left, ${days} ${days === 1 ? "day" : "days"} until New Year`
      : `${left} ${left === 1 ? "thing" : "things"} left behind door 1`;
  }

  function press(i) {
    const d = DOORS[i], b = buttons[i];
    if (!unlocked(d)) {
      b.classList.remove("nudge"); void b.offsetWidth; b.classList.add("nudge");
      $("#say").textContent = `Door ${i + 1} opens on ${nice(d.opens)}.`;
      return;
    }
    $("#say").textContent = "";
    const firstTime = !state.opened.includes(i);
    if (firstTime) { state.opened.push(i); save(); draw(); }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => show(i), firstTime && !still ? 750 : 0);
  }

  const sheet = $("#sheet");
  function show(i) {
    if (sheet.open) return;
    const d = DOORS[i];
    $("#sheet-title").textContent = d.name;
    $("#sheet-intro").textContent = d.intro;
    $("#tasks").replaceChildren(...d.tasks.map((t) => {
      const li = el("li", isDone(t.id) ? "done" : ""), box = el("input"), body = el("div");
      box.type = "checkbox"; box.id = "t-" + t.id; box.checked = isDone(t.id);
      box.addEventListener("change", () => {
        state.done = box.checked ? [...state.done, t.id] : state.done.filter((x) => x !== t.id);
        li.classList.toggle("done", box.checked); save(); draw();
        if (box.checked && d.tasks.every((x) => isDone(x.id))) party();
      });
      const label = el("label", "", t.title); label.htmlFor = box.id;
      const whose = { Maria: "For Maria", Kyle: "For Kyle", Together: "Do this together" }[t.who];
      const extra = t.tag && t.who === "Maria" ? `. ${t.tag}` : "";
      body.append(label, el("p", "who", whose + extra), el("p", "", t.text));
      if (t.steps.length) { const ol = el("ol"); ol.append(...t.steps.map((s) => el("li", "", s))); body.append(ol); }
      if (t.links.length) {
        const p = el("p", "links");
        p.append(...t.links.map(([text, href]) => { const a = el("a", "", text); a.href = href; if (!href.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener"; } return a; }));
        body.append(p);
      }
      li.append(box, body);
      return li;
    }));
    sheet.showModal(); sheet.scrollTop = 0; $("#sheet-title").focus();
  }
  $("#close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  function party() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 28; i++) {
      const b = el("span", "drop");
      b.style.left = Math.random() * 96 + "%"; b.style.animationDelay = Math.random() * 0.9 + "s";
      b.addEventListener("animationend", () => b.remove());
      sheet.append(b);
    }
  }

  $("#share").addEventListener("click", async () => {
    const url = location.href.split(/[?#]/)[0] + "#done=" + state.done.join(",");
    try {
      if (navigator.share) { await navigator.share({ title: "Coach Maria", url }); return; }
      await navigator.clipboard.writeText(url);
      $("#say").textContent = "Link copied. Paste it in a message to Kyle.";
    } catch (e) { if (e.name !== "AbortError") $("#say").textContent = "Copy this link to share: " + url; }
  });

  const refresh = () => { readLink(); draw(); if (shared) { $("#say").textContent = "Progress updated from the link."; shared = false; } };
  addEventListener("hashchange", refresh);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); });
  refresh();
})();
