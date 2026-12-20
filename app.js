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
  const brief = (s) => day(s).toLocaleDateString("en-AU", { day: "numeric", month: "long" });
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const unlocked = (d) => preview || new Date() >= day(d.opens);
  const isDone = (id) => state.done.includes(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  // A progress link carries ticks in its address, e.g. #done=course,wwcc
  let shared = false, arrived = [];
  const readLink = () => {
    const m = location.hash.match(/^#done=([\w,-]*)/);
    if (!m) return;
    arrived = [...new Set(m[1].split(","))].filter((i) => ids.includes(i) && !isDone(i));
    state.done = [...state.done, ...arrived];
    shared = true; save();
    history.replaceState(null, "", location.pathname + location.search);
  };

  // Where each door sits on the court, in metres from the top left of the picture
  const X = [4.515, 10, 16.4, 22.8, 28.285], Y = [2.885, 7, 11.115];
  const SPOTS = [[0, 1, 0, 2], [1, 2, 0, 1], [1, 2, 1, 2], [2, 3, 0, 1], [2, 3, 1, 2], [3, 4, 0, 2]];
  const court = $("#court");
  const buttons = DOORS.map((d, i) => {
    const b = el("button", "door"); b.type = "button"; 
    const [x0, x1, y0, y1] = SPOTS[i], g = 0.035;
    Object.entries({ l: (X[x0] + g) / 32.8, w: (X[x1] - X[x0] - 2 * g) / 32.8, t: (Y[y0] + g) / 14, h: (Y[y1] - Y[y0] - 2 * g) / 14 }).forEach(([k, v]) => b.style.setProperty("--" + k, v));
    const inside = el("span", "inside"), leaf = el("span", "leaf");
    inside.append(el("b", "", d.name), el("span", "balls"));
    const foot = el("span", "foot"); foot.append(el("span", "when"), el("span", "balls"));
    leaf.append(el("span", "num", String(i + 1)), foot);
    b.append(inside, leaf);
    b.addEventListener("click", () => press(i));
    court.append(b);
    return b;
  });

  const players = {};
  for (const name of ["Maria", "Kyle"]) {
    const n = el("div", "player " + name);
    n.innerHTML = window.drawPlayer(name, window.PLAYERS[name]);
    n.append(el("b", "", name), el("span", "pile"));
    court.append(n); players[name] = n;
  }

  // A finished task sends a ball over the net. Maria's go to Kyle, Kyle's go to Maria,
  // and a shared task is a rally. The ball ends up at the feet of whoever it was hit to.
  const taskOf = (id) => DOORS.flatMap((d) => d.tasks).find((t) => t.id === id);
  const shots = (who) => ({ Maria: ["Kyle"], Kyle: ["Maria"], Together: ["Kyle", "Maria", "Kyle"] })[who];
  const inFlight = new Set();
  function piles() {
    for (const name in players) {
      const n = state.done.filter((id) => ids.includes(id) && !inFlight.has(id) && shots(taskOf(id).who).at(-1) === name).length;
      players[name].querySelector(".pile").replaceChildren(...Array.from({ length: n }, () => el("i", "felt")));
    }
  }
  const act = (name, cls, ms) => { const c = players[name].classList; c.remove(cls); void players[name].offsetWidth; c.add(cls); setTimeout(() => c.remove(cls), ms); };
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const racquet = (name) => {
    const a = players[name].querySelector("svg").getBoundingClientRect(), c = court.getBoundingClientRect();
    return [a.left - c.left + a.width * (name === "Maria" ? 0.86 : 0.14), a.top - c.top + a.height * 0.45];
  };
  const follow = (name) => players[name].scrollIntoView({ behavior: "smooth", block: "nearest" });
  async function hit(to) {
    const from = to === "Kyle" ? "Maria" : "Kyle";
    follow(from); await wait(350);
    act(from, "swing", 520); await wait(260); follow(to);
    const [x0, y0] = racquet(from), [x1, y1] = racquet(to);
    const fly = el("span", "fly"), shade = el("s"), ball = el("i"); fly.append(shade, ball); court.append(fly);
    const t = { duration: 1150, fill: "forwards" };
    fly.animate([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${x1}px,${y1}px)` }], t);
    // Seen from above, height reads as size, with the shadow sliding away from the ball
    const h = [[0, 1.1], [0.36, 2.3], [0.74, 0.9], [0.88, 1.5], [1, 1.15]];
    ball.animate(h.map(([offset, z]) => ({ offset, transform: `scale(${z})`, easing: "ease-in-out" })), t);
    shade.animate(h.map(([offset, z]) => ({ offset, transform: `translate(${(z - 0.9) * 26}px,${(z - 0.9) * 18}px)`, easing: "ease-in-out" })), t);
    await wait(1150); fly.remove();
  }
  let queue = Promise.resolve();
  function rally(id) {
    const t = taskOf(id), way = shots(t.who);
    if (still()) { piles(); return; }
    inFlight.add(id); piles();
    queue = queue.then(async () => {
      for (const to of way) await hit(to);
      inFlight.delete(id); piles(); act(way.at(-1), "cheer", 1000);
      const d = DOORS.find((x) => x.tasks.includes(t));
      if (d.tasks.every((x) => isDone(x.id))) party();
    });
  }

  let openDoor = -1, busy = false, ticked = false;
  function draw() {
    piles();
    DOORS.forEach((d, i) => {
      const b = buttons[i], open = i === openDoor, seen = state.opened.includes(i) && unlocked(d), ready = unlocked(d) && !seen;
      const n = d.tasks.filter((t) => isDone(t.id)).length;
      b.classList.toggle("open", open); b.classList.toggle("ready", ready); b.classList.toggle("seen", seen);
      b.querySelector(".when").textContent = ready ? "Open me" : seen ? d.name : "Opens " + brief(d.opens);
      b.querySelectorAll(".balls").forEach((s) => s.replaceChildren(...d.tasks.map((t) => el("span", "ball" + (isDone(t.id) ? " in" : "")))));
      b.setAttribute("aria-label", seen ? `Door ${i + 1}, ${d.name}, ${n} of ${d.tasks.length} done` : ready ? `Door ${i + 1}, ready to open` : `Door ${i + 1}, opens ${nice(d.opens)}`);
    });
    const first = DOORS[0], left = first.tasks.filter((t) => !isDone(t.id)).length;
    const days = Math.ceil((day("2027-01-01") - new Date()) / 864e5);
    $("#lead").textContent = "Six doors from your first online course to Level 1. Each one opens on its date.";
    $("#count").textContent = !left ? "Door 1 is finished. You're ready to apply."
      : days > 0 ? `${left} ${left === 1 ? "thing" : "things"} left, ${days} ${days === 1 ? "day" : "days"} until New Year`
      : `${left} ${left === 1 ? "thing" : "things"} left behind door 1`;
  }

  // Opening a door sends the ball to Kyle. Closing it shuts the door and he hits it back.
  async function press(i) {
    if (busy) return;
    const d = DOORS[i], b = buttons[i];
    if (!unlocked(d)) {
      b.classList.remove("nudge"); void b.offsetWidth; b.classList.add("nudge");
      $("#say").textContent = `Door ${i + 1} opens on ${nice(d.opens)}.`;
      return;
    }
    $("#say").textContent = "";
    busy = true;
    await queue;
    if (!state.opened.includes(i)) { state.opened.push(i); save(); }
    openDoor = i; draw();
    if (!still()) await hit("Kyle");
    busy = false; show(i);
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
        ticked = box.checked;
        if (!box.checked) return;
        const left = d.tasks.filter((x) => !isDone(x.id)).length;
        $("#say").textContent = left ? `Done: ${t.title}. ${left} left behind this door.` : `${d.name} is finished.`;
        setTimeout(() => { if (!isDone(t.id)) return; sheet.close(); rally(t.id); }, still() ? 0 : 450);
      });
      const label = el("label", "", t.title); label.htmlFor = box.id;
      const whose = { Maria: "For Maria", Kyle: "For Kyle", Together: "Do this together" }[t.who];
      const extra = t.tag && t.who === "Maria" ? `. ${t.tag}` : "";
      body.append(label, el("p", "who", whose + extra), el("p", "", isDone(t.id) && t.doneText ? t.doneText : t.text));
      if (t.steps.length && !(isDone(t.id) && t.doneText)) { const ol = el("ol"); ol.append(...t.steps.map((s) => el("li", "", s))); body.append(ol); }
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
  sheet.addEventListener("close", () => {
    openDoor = -1; draw();
    // A finished task plays its own shot, so there is no return on top of it
    if (!ticked && !still()) queue = queue.then(() => hit("Maria"));
    ticked = false;
  });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  function party() {
    for (let i = 0; i < 28; i++) {
      const b = el("span", "drop");
      b.style.left = Math.random() * 96 + "%"; b.style.animationDelay = Math.random() * 0.9 + "s";
      b.addEventListener("animationend", () => b.remove());
      document.body.append(b);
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

  const refresh = () => { readLink(); draw(); if (shared) { $("#say").textContent = "Progress updated from the link."; shared = false; arrived.forEach(rally); } };
  addEventListener("hashchange", refresh);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); });
  refresh();

  // Big news: the door opens, Kyle's shot lands with Maria, then the fireworks start
  const newsBox = $("#news"), sky = window.Fireworks(newsBox.querySelector("canvas"));
  async function announce(news) {
    const i = DOORS.findIndex((d) => d.tasks.some((t) => t.id === news.task)), id = news.task;
    busy = true;
    if (!isDone(id)) state.done.push(id);
    if (!state.opened.includes(i)) state.opened.push(i);
    save(); openDoor = i;
    if (!still()) inFlight.add(id);
    draw();
    if (!still()) { await hit("Maria"); inFlight.delete(id); piles(); act("Maria", "cheer", 1000); await wait(350); }
    $("#news-title").textContent = news.title; 
    const lines = news.lines.map((s) => el("li", "", s)), timers = [];
    $("#news-lines").replaceChildren(...lines);
    $("#news-go").textContent = news.button;
    newsBox.showModal();
    if (!still()) {
      sky.start();
      lines.forEach((li, n) => { li.classList.add("soon"); timers.push(setTimeout(() => { li.classList.remove("soon"); sky.salute(); }, 1300 + n * 1900)); });
    }
    newsBox.addEventListener("close", () => {
      timers.forEach(clearTimeout); sky.stop(); busy = false; show(i);
      const li = $("#t-" + id).closest("li"); li.classList.add("fresh"); li.scrollIntoView({ block: "center" }); $("#t-" + id).focus({ preventScroll: true });
    }, { once: true });
  }
  $("#news-go").addEventListener("click", () => newsBox.close());
  newsBox.addEventListener("click", (e) => { if (e.target.id !== "news-go" && !still()) sky.tap(e.clientX, e.clientY); });
  const news = (window.NEWS || {})[new URLSearchParams(location.search).get("news")];
  if (news) setTimeout(() => announce(news), 1200);

  // A link ending in ?door=1 opens that door by itself, if its date has come
  const asked = Number(new URLSearchParams(location.search).get("door"));
  if (DOORS[asked - 1] && unlocked(DOORS[asked - 1])) setTimeout(() => press(asked - 1), 1200);
})();
