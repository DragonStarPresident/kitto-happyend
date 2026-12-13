// 画面遷移と進行の制御
(function () {
  const HAE = window.HAE;
  const V = HAE.view;
  const $ = (id) => document.getElementById(id);

  let run = null;
  let running = false;
  let lastBg = null;
  let bookReturn = "title";
  // 進行の世代。一つ前の選択肢に戻ると増え、それより前に走り出した進行は、次の待ちのあとで黙って止まる
  let gen = 0;
  const BACK_MAX = 1; // 戻れるのは直前の選択肢だけ。戻った後は、次の選択肢を選ぶまで使えない

  // ---------- 画面 ----------

  // 指で触る端末（スマホ・タブレット）では、案内を「タップで進める」にする
  const isTouch = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (isTouch) document.querySelectorAll(".gate-open, .credits-skip").forEach((el) => { el.textContent = "タップで進める"; });

  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
    if (id === "screen-title") playTitleBgm();
    else if (id === "screen-credits") { stopBgm(); if (!$("screen-credits").classList.contains("static")) playTitleBgm(); else stopTitleBgm(); } // 流れるクレジットはタイトルの曲で。静かなクレジットは無音
    else if (id === "screen-ask") duckTitleBgm(); // 問いかけの間は、タイトルの曲を少し小さくして流し続ける
    else if (id !== "screen-gate") stopTitleBgm();
  }

  // ---------- 音楽 ----------

  // iPhone・iPad では、音の要素の音量を JavaScript から変えられない（いつも最大になる）。
  // その時だけ、Web Audio の音量つまみを通して鳴らし、フェードや問いかけ中の小さな音を効かせる
  const canSetVolume = (() => { try { const t = new Audio(); t.volume = 0.5; return t.volume === 0.5; } catch (e) { return true; } })();
  let actx = null;
  function hookGain(a) {
    if (canSetVolume || a._gain || !/^https?:$/.test(location.protocol)) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!actx) {
        actx = new AC();
        // 消音スイッチが入っていても、これまでどおり曲が鳴るように
        try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
      }
      const src = actx.createMediaElementSource(a);
      const g = actx.createGain();
      src.connect(g); g.connect(actx.destination);
      a._gain = g;
    } catch (e) {}
  }
  const getVol = (a) => (a._gain ? a._gain.gain.value : a.volume);
  const setVol = (a, v) => { if (a._gain) a._gain.gain.value = v; else a.volume = v; };
  document.addEventListener("pointerdown", () => { if (actx && actx.state === "suspended") actx.resume().catch(() => {}); }, true);

  // 音を止める時は、いつもフェードアウト（ms かけて音量を 0 にしてから止める）
  const FADE_MS = 2500;
  function fadeOut(a, ms, done) {
    if (!a) return;
    clearInterval(a._fade);
    if (a.paused) { if (done) done(); return; }
    const from = getVol(a), step = 50, n = Math.max(1, Math.round(ms / step));
    let i = 0;
    a._fade = setInterval(() => {
      i++;
      setVol(a, Math.max(0, from * (1 - i / n)));
      if (i >= n) { clearInterval(a._fade); a.pause(); a.currentTime = 0; if (done) done(); }
    }, step);
  }

  const bgm = { el: null, name: null };
  // 本編で鳴らす曲。今はタイトル曲だけで公開するので空。曲を足す時は、assets/bgm/ に置いて名前（main、final）をここに書く
  const BGM_FILES = [];
  function playBgm(name) {
    if (!BGM_FILES.includes(name)) return;
    if (bgm.name === name) return;
    try {
      if (bgm.el) fadeOut(bgm.el, FADE_MS);
      const a = new Audio("assets/bgm/" + name + ".mp3");
      a.loop = true;
      hookGain(a);
      setVol(a, HAE.store.settings().volume / 100);
      a.play().catch(() => {});
      a.onerror = () => {};
      bgm.el = a; bgm.name = name;
    } catch (e) {}
  }

  function stopBgm() {
    if (bgm.el) fadeOut(bgm.el, FADE_MS);
    bgm.el = null; bgm.name = null;
  }

  // タイトル画面だけの曲。ブラウザが自動再生を止めた時は、画面への最初の操作で鳴らし始める
  const title = { el: null, fade: null };
  const TITLE_DUCK = 0.5; // 問いかけの画面での音量（設定の音量に対する割合）
  const titleTarget = () => HAE.store.settings().volume / 100 * ($("screen-ask").classList.contains("active") ? TITLE_DUCK : 1);
  function playTitleBgm() {
    try {
      if (!title.el) {
        title.el = new Audio("assets/bgm/title.mp3");
        title.el.loop = true;
        title.el.onerror = () => {};
        hookGain(title.el);
      }
      clearInterval(title.fade);
      const a = title.el;
      clearInterval(a._fade); a._fading = false;
      setVol(a, HAE.store.settings().volume / 100);
      if (actx && actx.state === "suspended") actx.resume().catch(() => {});
      a.play().catch(() => {
        const kick = () => {
          document.removeEventListener("pointerdown", kick, true);
          document.removeEventListener("keydown", kick, true);
          if (["screen-title", "screen-ask", "screen-credits"].some((id) => $(id).classList.contains("active"))) a.play().catch(() => {});
        };
        document.addEventListener("pointerdown", kick, true);
        document.addEventListener("keydown", kick, true);
      });
    } catch (e) {}
  }
  // 問いかけの画面へ: 止めずに、ゆっくり音量だけ下げる
  function duckTitleBgm() {
    const a = title.el;
    if (!a) return;
    clearInterval(title.fade); clearInterval(a._fade); a._fading = false;
    if (a.paused) a.play().catch(() => {});
    const goal = titleTarget();
    title.fade = setInterval(() => {
      setVol(a, Math.max(goal, getVol(a) - 0.02));
      if (getVol(a) <= goal) clearInterval(title.fade);
    }, 60);
  }
  function stopTitleBgm() {
    const a = title.el;
    if (!a || a.paused) return;
    clearInterval(title.fade);
    if (a._fade && a._fading) return; // すでにフェード中
    a._fading = true;
    fadeOut(a, FADE_MS, () => { a._fading = false; });
  }

  // ---------- 保存 ----------

  function save() { if (run && run.phase !== "done") HAE.store.saveRun(run); }

  function syncBg() {
    if (!run || !run.s.star) return;
    const key = run.s.star + ":" + (run.bg || "");
    if (key === lastBg) return;
    lastBg = key;
    V.setBg(run.bg, run.s.star);
  }

  // ---------- 進行 ----------

  // 選択肢の並び順。上から選ぶだけで良い結末に寄らないよう、周ごとに混ぜる。
  // 同じ周の同じ場面では毎回同じ順（続きから・一つ前に戻った時に並びが変わらない）
  function choiceOrder(step) {
    const order = step.options.map((_, i) => i);
    if (!run.mix) run.mix = Math.floor(Math.random() * 2147483647) + 1;
    let h = run.mix;
    const key = String(step.sec) + "/" + (run.s && run.s.day);
    for (let i = 0; i < key.length; i++) h = (Math.imul(h ^ key.charCodeAt(i), 16777619) >>> 0) || 1;
    for (let i = order.length - 1; i > 0; i--) {
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      const j = (h >>> 8) % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  async function presentChoice(step) {
    const my = gen;
    const order = choiceOrder(step); // 並び順の種を、控えより先に決めておく
    // 選ぶ前の状態を控えておく（「一つ前の選択肢に戻る」用）。控えには、控えそのものは含めない
    const snap = JSON.stringify(Object.assign({}, run, { back: undefined, backUsed: undefined }));
    if (step.ctx && step.ctx.final) playBgm("final");
    // 選択肢の数に応じたウィンドウの高さを見込み、書き出しの行が隠れる位置なら先にページをめくる
    const promptEl = await V.addLine(step.prompt || "僕は……", "", false, 70 + step.options.length * 62);
    V.showNext(false);
    const picked = await V.choose(order.map((i) => step.options[i]));
    if (my !== gen) return;
    const idx = order[picked];
    run.back = (run.back || []).concat(snap).slice(-BACK_MAX);
    run.backUsed = false;
    const text = HAE.choose(run, step, idx);
    run.pending = null;
    promptEl.textContent = text;
    promptEl.classList.add("chosen");
    save();
  }

  async function presentWrite(step) {
    if (step.prompt) await V.addLine(step.prompt, "", false, 240);
    else await V.ensureSpace(240);
    V.showNext(false);
    const my = gen;
    const text = await V.write(step);
    if (my !== gen) return;
    const lines = HAE.write(run, text);
    run.pending = null;
    for (const t of lines) await V.addLine(t, "written");
    save();
  }

  async function presentPending(p) {
    if (p.k === "write") return presentWrite(p);
    return presentChoice(p);
  }

  async function advance() {
    if (running) return;
    running = true;
    const my = gen;
    V.showNext(false);
    try {
      let shown = 0;
      while (true) {
        if (my !== gen) return;
        const step = HAE.next(run);
        syncBg();
        if (!step) break;
        if (step.k === "blank") { V.showNext(false); await V.blankPages(step.n || 3); if (my !== gen) return; continue; }
        if (step.k === "write") { await presentWrite(step); shown = 0; continue; }
        if (step.k === "date") {
          await V.turnPage(true);
          V.setDay(step.text);
          await V.addLine(step.text, "date");
          save();
          continue;
        }
        if (step.k === "image") { V.addImage(step); continue; }
        if (step.k === "line") {
          V.refreshPic();
          await V.addLine(step.text, step.style === "end" ? "theend" : step.tone !== "normal" ? step.tone : "");
          if (my !== gen) return;
          shown++;
          const peek = run.queue[0];
          const short = step.text.length < 22;
          if (shown < 2 && short && peek && peek.k === "line") continue;
          break;
        }
        if (step.k === "choice") {
          await presentChoice(step);
          shown = 0;
          continue;
        }
        if (step.k === "finish") {
          await finishRun(step);
          return;
        }
      }
      if (my !== gen) return;
      V.showNext(true);
      save();
    } catch (e) {
      // 進行中のエラーで操作を受け付けなくならないようにする
      console.error(e);
      V.toast("問題が起きました。メニューの「はじめからやり直す」で再開できます");
    } finally {
      if (my === gen) running = false;
    }
  }

  async function finishRun(step) {
    if (step.cut) {
      const page = $("page");
      const p = document.createElement("p");
      p.className = "ln blank";
      page.appendChild(p);
    }
    run.phase = "done";
    run.back = null;
    const book = HAE.makeBook(run);
    HAE.store.addBook(book);
    HAE.store.clearRun();
    await new Promise((r) => setTimeout(r, 1200));
    run = null;
    if (book.tier === "happy") await playCredits(book);
    else { await waitTap(); await showStaticCredits(book); }
    openBook(book, "title");
  }

  // エンドクレジット。下から上へ流し、流れ終わるか、クリック・スペースで次へ
  function playCredits(book) {
    return new Promise((resolve) => {
      const C = HAE.credits || { sections: [] };
      const inner = $("credits-inner");
      inner.innerHTML = "";
      const add = (cls, text) => { const d = document.createElement("div"); d.className = cls; d.textContent = text; inner.appendChild(d); return d; };
      add("cr-game", "きっと最後はハッピーエンド");
      add("cr-end", (book.starName || "") + "の日記");
      add("cr-end", HAE.endingTitle(book));
      add("cr-gap", "");
      C.sections.forEach((sec) => {
        add("cr-role", sec.role);
        sec.names.forEach((n) => add("cr-name", n));
      });
      if (C.thanks) { add("cr-gap", ""); add("cr-thanks", C.thanks); }
      add("cr-gap", "");
      add("cr-fin", "The End");
      show("screen-credits");
      inner.style.animation = "none";
      void inner.offsetHeight;
      const secs = Math.max(22, Math.round(inner.scrollHeight / 38));
      inner.style.animation = "credits-roll " + secs + "s linear forwards";
      const fadeTimer = setTimeout(stopTitleBgm, Math.max(0, secs * 1000 - FADE_MS)); // 流れ終わりに合わせて曲を消す
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        clearTimeout(fadeTimer);
        $("screen-credits").removeEventListener("click", finish);
        document.removeEventListener("keydown", onKey, true);
        inner.removeEventListener("animationend", finish);
        resolve();
      };
      const onKey = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); finish(); } };
      inner.addEventListener("animationend", finish);
      setTimeout(() => { // 結末のページをめくったクリックで、すぐ飛ばされないように
        $("screen-credits").addEventListener("click", finish);
        document.addEventListener("keydown", onKey, true);
      }, 800);
    });
  }

  // 結末の後、クリック・スペースを一度待つ
  function waitTap() {
    V.showNext(true);
    return new Promise((resolve) => {
      const done = (e) => {
        if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return;
        if (e.type === "keydown") { e.preventDefault(); e.stopPropagation(); }
        document.removeEventListener("click", done, true);
        document.removeEventListener("keydown", done, true);
        V.showNext(false);
        resolve();
      };
      setTimeout(() => {
        document.addEventListener("click", done, true);
        document.addEventListener("keydown", done, true);
      }, 300);
    });
  }

  // バッド・ビターの後のクレジット。流さずに一枚で出し、クリック・スペースで次へ。曲はない
  function showStaticCredits(book) {
    return new Promise((resolve) => {
      const C = HAE.credits || { sections: [] };
      const inner = $("credits-inner");
      inner.innerHTML = "";
      inner.style.animation = "none";
      const add = (cls, text) => { const d = document.createElement("div"); d.className = cls; d.textContent = text; inner.appendChild(d); return d; };
      add("cr-game", "きっと最後はハッピーエンド");
      add("cr-end", (book.starName || "") + "の日記　" + HAE.endingTitle(book));
      const list = document.createElement("div");
      list.className = "cr-list";
      C.sections.forEach((sec) => {
        const row = document.createElement("div");
        row.className = "cr-row";
        const r = document.createElement("span"); r.className = "cr-role"; r.textContent = sec.role;
        const n = document.createElement(sec.url ? "a" : "span"); n.className = "cr-name"; n.textContent = sec.names.join("、");
        if (sec.url) { n.href = sec.url; n.target = "_blank"; n.rel = "noopener"; n.classList.add("cr-link"); n.addEventListener("click", (e) => e.stopPropagation()); }
        row.append(r, n);
        list.appendChild(row);
      });
      inner.appendChild(list);
      $("screen-credits").classList.add("static");
      show("screen-credits");
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        $("screen-credits").removeEventListener("click", finish);
        document.removeEventListener("keydown", onKey, true);
        $("screen-credits").classList.remove("static");
        resolve();
      };
      const onKey = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); finish(); } };
      setTimeout(() => {
        $("screen-credits").addEventListener("click", finish);
        document.addEventListener("keydown", onKey, true);
      }, 600);
    });
  }

  // 走っている進行を止める。書きかけの文字送り・めくり待ち・選択ウィンドウを片付け、待っていた進行はそのまま捨てる
  function abortProgress() {
    gen++;
    if (V.typing) { clearInterval(V.typing.timer); V.typing.done = true; V.typing = null; }
    V.turnWaiter = null;
    V.unread = false;
    V.epoch = (V.epoch || 0) + 1;
    $("choice").hidden = true;
    $("write").hidden = true;
    running = false;
  }

  // 一つ前の選択肢に戻る。選ぶ直前の状態を呼び戻し、その日のページから描き直す
  async function undoChoice() {
    if (run && run.backUsed) { V.toast("続けては戻れません。次の選択肢を選んだ後なら使えます"); return; }
    if (!run || !run.back || !run.back.length) { V.toast("戻れる選択肢がありません"); return; }
    if (!(await confirmBox("一つ前の選択肢まで戻りますか。そこから先に書いたことは消えます。"))) return;
    $("menu").hidden = true;
    abortProgress();
    const rest = run.back.slice(0, -1);
    const prev = JSON.parse(run.back[run.back.length - 1]);
    prev.back = rest;
    prev.backUsed = true;
    run = prev;
    save();
    await resume(prev);
  }

  function onTap() {
    if (!$("choice").hidden || !$("write").hidden) return;
    if (V.skipTyping()) return;
    if (V.releaseTurn()) return; // めくり待ちだったら、ページをめくるだけ
    if (run && $("screen-diary").classList.contains("active")) advance();
  }

  // 保存済みの周回を、その日のページから描き直す
  async function resume(saved) {
    run = saved;
    lastBg = null;
    show("screen-diary");
    playBgm("main");
    syncBg();
    V.clearPage(false);
    let from = 0;
    run.log.forEach((e, i) => { if (e.k === "date") from = i; });
    for (let i = from; i < run.log.length; i++) {
      const e = run.log[i];
      if (e.k === "date") { V.setDay(e.text); await V.addLine(e.text, "date", true); }
      else if (e.k === "image") V.addImage(e);
      else if (e.k === "line") await V.addLine(e.text, e.style === "end" ? "theend" : e.written ? "written" : (e.tone && e.tone !== "normal" ? e.tone : ""), true);
    }
    if (run.pending) {
      const my = gen;
      running = true;
      try {
        await presentPending(run.pending);
      } finally { if (my === gen) running = false; }
      if (my === gen) advance();
    } else {
      V.showNext(true);
    }
  }

  // 日記の前の問いかけ → 星の決定 → 日記
  function startNew() {
    run = null;
    lastBg = null;
    V.setBg(null, null);
    V.setDay("");
    const qs = HAE.common.questions || [];
    const answers = [];
    $("star-card").hidden = true;
    document.querySelector(".ask-wrap").hidden = false;
    show("screen-ask");

    const ask = (i) => {
      if (i >= qs.length) return decide();
      const q = qs[i];
      const wrap = document.querySelector(".ask-wrap");
      wrap.style.animation = "none"; void wrap.offsetWidth; wrap.style.animation = "";
      $("ask-count").textContent = (i + 1) + " / " + qs.length;
      $("ask-text").textContent = q.text;
      const box = $("ask-options");
      box.innerHTML = "";
      q.options.forEach((o) => {
        const b = document.createElement("button");
        b.className = "ask-opt";
        b.textContent = o.label;
        b.onclick = () => { answers.push(o); ask(i + 1); };
        box.appendChild(b);
      });
    };

    const decide = async () => {
      run = HAE.newRun(answers);
      save();
      document.querySelector(".ask-wrap").hidden = true;
      $("star-card-name").textContent = (HAE.stars[run.s.star] || {}).name || "名前のない星";
      $("star-card").hidden = false;
      syncBg();
      await new Promise((r) => setTimeout(r, 2800));
      show("screen-diary");
      playBgm("main");
      V.clearPage(false);
      advance();
    };

    ask(0);
  }

  // ---------- 本・メニュー ----------

  let currentBook = null;
  function openBook(book, ret) {
    currentBook = book;
    bookReturn = ret;
    V.renderBook(book);
    $("btn-book-x").hidden = !book.tier;
    show("screen-book");
  }

  function confirmBox(text) {
    return new Promise((resolve) => {
      $("confirm-text").textContent = text;
      $("confirm").hidden = false;
      $("confirm-yes").onclick = () => { $("confirm").hidden = true; resolve(true); };
      $("confirm-no").onclick = () => { $("confirm").hidden = true; resolve(false); };
    });
  }

  function openLibrary() {
    const list = $("library-list");
    list.innerHTML = "";
    const lib = HAE.store.library();
    if (!lib.length) {
      const d = document.createElement("div");
      d.className = "library-empty";
      d.textContent = "まだ一冊もない。";
      list.appendChild(d);
    }
    lib.forEach((b) => {
      const btn = document.createElement("button");
      btn.className = "btn library-item";
      const date = new Date(b.finishedAt);
      btn.textContent = b.starName + "の日記　" + HAE.endingTitle(b) +
        "　" + (date.getMonth() + 1) + "/" + date.getDate();
      btn.onclick = () => { $("library").hidden = true; $("menu").hidden = true; openBook(b, run ? "diary" : "title"); };
      list.appendChild(btn);
    });
    $("library").hidden = false;
  }

  function openSettings() {
    const st = HAE.store.settings();
    $("set-speed").value = st.speed;
    $("set-volume").value = st.volume;
    $("settings").hidden = false;
  }

  async function onMenu(action) {
    switch (action) {
      case "close": $("menu").hidden = true; break;
      case "log":
        $("menu").hidden = true;
        save();
        openBook({ starName: (HAE.stars[run.s.star] || {}).name || "名前のない星", genre: null, tier: null, log: run.log }, "diary");
        $("book-title").textContent = "これまでの日記";
        $("book-meta").textContent = "";
        break;
      case "library": openLibrary(); break;
      case "settings": openSettings(); break;
      case "restart":
        if (await confirmBox("今の日記を捨てて、はじめからやり直しますか。")) {
          $("menu").hidden = true;
          abortProgress();
          HAE.store.clearRun();
          startNew();
        }
        break;
      case "undo": await undoChoice(); break;
      case "title":
        save();
        $("menu").hidden = true;
        abortProgress();
        run = null;
        stopBgm();
        show("screen-title");
        break;
    }
  }

  // ---------- 初期化 ----------

  function init() {
    $("btn-start").addEventListener("click", () => {
      const saved = HAE.store.loadRun();
      if (saved && saved.phase !== "done" && saved.v === HAE.SAVE_VERSION) resume(saved);
      else { HAE.store.clearRun(); startNew(); }
    });

    document.querySelector(".diary").addEventListener("click", onTap);
    document.addEventListener("keydown", (e) => {
      if (!$("screen-diary").classList.contains("active")) return;
      if (!$("menu").hidden || !$("choice").hidden || !$("write").hidden) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); onTap(); }
    });

    $("btn-menu").addEventListener("click", (e) => { e.stopPropagation(); $("menu").hidden = false; });
    document.querySelectorAll("[data-menu]").forEach((b) => b.addEventListener("click", () => onMenu(b.dataset.menu)));
    document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => ($(b.dataset.close).hidden = true)));

    $("set-speed").addEventListener("input", (e) => {
      const st = HAE.store.settings(); st.speed = +e.target.value; HAE.store.saveSettings(st);
    });
    $("set-volume").addEventListener("input", (e) => {
      const st = HAE.store.settings(); st.volume = +e.target.value; HAE.store.saveSettings(st);
      if (bgm.el) setVol(bgm.el, st.volume / 100);
      if (title.el) setVol(title.el, titleTarget());
    });

    $("btn-book-close").addEventListener("click", () => {
      if (bookReturn === "diary" && run) show("screen-diary");
      else show("screen-title");
    });
    // SNS共有: エンドの名前とゲームの URL を載せる
    const shareUrl = () => (HAE.site && HAE.site.url) || (/^https?:/.test(location.protocol) ? location.origin + location.pathname : "");
    // 投稿文: 『ゲームタイトル』エンド「エンド名」にたどり着いた。／キャッチコピー／ブラウザゲーム ＋ ハッシュタグ ＋ URL
    // キャッチコピーとハッシュタグは data/credits.js の HAE.site で変えられる
    const shareText = () => {
      const end = currentBook.endingName ? "エンド「" + currentBook.endingName + "」" : (HAE.TIER_NAMES[currentBook.tier] || "");
      const site = HAE.site || {};
      const second = [site.catchcopy, site.kind].filter(Boolean).join("／");
      return "『きっと最後はハッピーエンド』" + end + "にたどり着いた。" + (second ? "\n" + second : "");
    };
    const tag = () => (HAE.site && HAE.site.hashtag) || "きっと最後は";
    // X: 投稿画面を開く（ハッシュタグと URL は X の欄に分けて渡す）
    $("btn-book-x").addEventListener("click", () => {
      if (!currentBook || !currentBook.tier) return;
      const q = new URLSearchParams({ text: shareText(), hashtags: tag() });
      if (shareUrl()) q.set("url", shareUrl());
      window.open("https://x.com/intent/post?" + q.toString(), "_blank", "noopener");
    });
    $("btn-book-save").addEventListener("click", () => {
      if (!currentBook) return;
      const blob = new Blob([HAE.bookText(currentBook)], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "きっと最後はハッピーエンド_" + (currentBook.starName || "日記") + ".txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    // 入口の一枚。ここでのクリック（またはキー操作）が、ブラウザに音を許してもらうきっかけになる
    const openGate = () => {
      if (!$("screen-gate").classList.contains("active")) return;
      playTitleBgm();
      // 暗転させない: タイトルを下に出してから、入口だけを溶かす（ぼかした絵から、はっきりした絵へ）
      $("screen-gate").classList.add("leaving");
      $("screen-title").classList.add("from-gate");
      show("screen-title");
      setTimeout(() => $("screen-gate").classList.remove("leaving"), 900);
    };
    $("screen-gate").addEventListener("click", openGate); // 画面のどこを押してもひらく
    document.addEventListener("keydown", (e) => {
      if ($("screen-gate").classList.contains("active") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openGate(); }
    });

    show("screen-gate");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
