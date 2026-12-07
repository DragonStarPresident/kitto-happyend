// 日記帳の描画、文字送り、選択ウィンドウ
(function () {
  const HAE = window.HAE;
  const $ = (id) => document.getElementById(id);

  const R = (HAE.view = {
    typing: null,     // 書き途中の行 { el, text, i, timer, done }
    busy: false,
  });

  // ~~消し線~~ を span にする（崩壊寸前の文体用）
  function setText(el, text, upto) {
    const t = upto === undefined ? text : text.slice(0, upto);
    // 書き途中でも記法が崩れないよう、表示中の文字列だけを変換する
    const html = t
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/~~(.+?)~~/g, '<span class="strike">$1</span>')
      .replace(/~~/g, "");
    el.innerHTML = html;
  }

  function charDelay() {
    const sp = HAE.store.settings().speed; // 0..100
    if (sp >= 100) return 0;
    return Math.round(80 - sp * 0.75); // 80ms〜5ms
  }

  R.clearPage = function (animate) {
    const page = $("page");
    page.innerHTML = "";
    if (animate) {
      page.classList.remove("turn"); void page.offsetWidth; page.classList.add("turn");
    }
  };

  // ページの書ける下端。余裕を見て、最後の1行分は空けておく。
  // reserve を渡すと、画面下から reserve px（選択ウィンドウなど）にかからない位置までに限る
  function bottomLimit(reserve) {
    const page = $("page");
    const pr = page.getBoundingClientRect();
    const cs = getComputedStyle(page);
    const lh = parseFloat(cs.lineHeight) || 34;
    let limit = pr.bottom - parseFloat(cs.paddingBottom || 0) - lh;
    if (reserve) limit = Math.min(limit, window.innerHeight - reserve - 16);
    return limit;
  }

  // まだ読まれていない行がページにある間は、ページをめくらない。めくる時は、必ずクリックを待つ
  R.unread = false;
  R.turnWaiter = null;
  R.waitTurn = function () {
    return new Promise((resolve) => { R.turnWaiter = resolve; R.showNext(true); });
  };
  // クリックで呼ばれる。めくり待ちなら、それを解いて true を返す
  R.releaseTurn = function () {
    R.unread = false;
    if (!R.turnWaiter) return false;
    const r = R.turnWaiter; R.turnWaiter = null; R.showNext(false); r();
    return true;
  };
  R.turnPage = async function (animate) {
    if (R.unread && $("page").children.length) await R.waitTurn();
    R.clearPage(animate);
  };

  // 1行追加。書き始める前に、全文がページに収まるかを確かめ、収まらなければ（クリックを待って）先にページをめくる
  // （書いた行を後から次のページへ移すことはしない）
  R.addLine = async function (text, cls, instant, reserve) {
    const page = $("page");
    const p = document.createElement("p");
    p.className = "ln" + (cls ? " " + cls : "");
    page.appendChild(p);
    setText(p, text);
    if (page.children.length > 1 && p.getBoundingClientRect().bottom > bottomLimit(reserve)) {
      page.removeChild(p);
      if (instant) R.clearPage(false); // 保存からの描き直しは、待たずにめくる
      else await R.turnPage(true);
      page.appendChild(p);
    }
    R.unread = true;
    if (instant || charDelay() === 0) { setText(p, text); return p; }
    return new Promise((resolve) => {
      let i = 0;
      setText(p, "");
      const delay = charDelay();
      const job = { el: p, text, done: false, finish: null };
      job.finish = () => {
        if (job.done) return;
        job.done = true; clearInterval(job.timer);
        setText(p, text); R.typing = null; resolve(p);
      };
      job.timer = setInterval(() => {
        i++;
        // 記法の途中で止まらないよう、~~ の内側では先へ進める
        setText(p, text, i);
        if (i >= text.length) job.finish();
      }, delay);
      R.typing = job;
    });
  };

  // 日記の右下の「N日目」
  R.setDay = function (text) { const el = $("day-label"); if (el) el.textContent = text || ""; };

  // その日の絵。背景に、その日に出てきた人のシルエット（と、タイムマシン）を重ねて描く
  // 描き足しは engine の updatePic が entry を書き換え、refreshPic で描き直す
  const CHARA_H = { velt: 686, rose: 704, rei: 627 };
  const PIC_POS = { 1: [50], 2: [34, 66], 3: [22, 50, 78] };
  R.drawPic = function (box, entry) {
    box.innerHTML = "";
    box.classList.remove("placeholder");
    const st = HAE.stars[entry.star];
    const palette = (st && st.palette) || ["#1c2335", "#0f1420"];
    box.style.backgroundImage = (entry.bg ? 'url("assets/bg/' + (BG_ALIAS[entry.bg] || entry.bg) + '.jpg"), ' : "") +
      "radial-gradient(ellipse at 50% 30%, " + palette[0] + ", " + palette[1] + " 80%)";
    if (entry.machine) {
      const m = document.createElement("img");
      m.className = "pic-machine"; m.alt = ""; m.src = "assets/chara/machine.png";
      box.appendChild(m);
    }
    const haze = document.createElement("div");
    haze.className = "pic-haze";
    box.insertBefore(haze, box.firstChild);
    const chars = entry.chars || [];
    const pos = PIC_POS[Math.min(chars.length, 3)] || [];
    chars.slice(0, 3).forEach((id, i) => {
      const c = document.createElement("img");
      c.className = "pic-chara"; c.alt = ""; c.src = "assets/chara/" + id + ".png";
      c.style.height = Math.round((CHARA_H[id] || 700) / 720 * 96) + "%"; // 元の絵（720px）の中での背丈の比をそのまま使う
      c.style.left = (entry.machine ? Math.max(pos[i], 40) + i * 4 : pos[i]) + "%";
      box.appendChild(c);
    });
    box._rev = entry.rev;
  };

  R.makePic = function (entry) {
    const box = document.createElement("div");
    box.className = "pic composed";
    box.setAttribute("aria-label", (HAE.common.dayNames[(entry.day || 1) - 1] || "") + "の絵");
    R.drawPic(box, entry);
    return box;
  };

  R.addImage = function (entry) {
    const box = R.makePic(entry);
    R.livePic = { box, entry };
    $("page").appendChild(box);
  };

  R.refreshPic = function () {
    const lp = R.livePic;
    if (lp && lp.box.isConnected && lp.box._rev !== lp.entry.rev) R.drawPic(lp.box, lp.entry);
  };

  R.skipTyping = function () {
    if (R.typing) { R.typing.finish(); return true; }
    return false;
  };

  // プレイヤーの書き込み欄。書いた文字列で resolve する
  R.write = function (step) {
    return new Promise((resolve) => {
      const ta = $("write-text");
      const max = step.max || 200;
      ta.value = "";
      ta.maxLength = max;
      ta.placeholder = step.placeholder || "";
      const count = () => ($("write-count").textContent = ta.value.length + " / " + max);
      ta.oninput = count; count();
      $("write").hidden = false;
      setTimeout(() => ta.focus(), 50);
      $("write-ok").onclick = (ev) => {
        ev.stopPropagation();
        $("write").hidden = true;
        resolve(ta.value);
      };
    });
  };

  // 白紙のページが何枚もめくられる
  R.blankPages = async function (n) {
    const ep = R.epoch;
    if (R.unread && $("page").children.length) await R.waitTurn();
    R.setDay("");
    for (let i = 0; i < n; i++) {
      if (ep !== R.epoch) return; // 一つ前の選択肢に戻った
      R.clearPage(true);
      await new Promise((r) => setTimeout(r, i < 2 ? 520 : 300));
    }
  };

  // 書き込み欄などを開く前に、隠れる位置まで書かれていたらページをめくる
  R.ensureSpace = async function (reserve) {
    const page = $("page");
    const last = page.lastElementChild;
    if (last && last.getBoundingClientRect().bottom > bottomLimit(reserve)) await R.turnPage(true);
  };

  R.showNext = function (on) { $("next-mark").classList.toggle("show", !!on); };

  // 選択ウィンドウ。選ばれた番号で resolve する
  R.choose = function (options) {
    return new Promise((resolve) => {
      const box = $("choice-options");
      box.innerHTML = "";
      options.forEach((o, i) => {
        const b = document.createElement("button");
        b.className = "choice-opt";
        b.textContent = o.label;
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          $("choice").hidden = true;
          resolve(i);
        });
        box.appendChild(b);
      });
      $("choice").hidden = false;
      const first = box.querySelector("button");
      if (first) first.focus({ preventScroll: true });
    });
  };

  // 背景の使い回し（場面の bg 名 → assets/bg のファイル名）。専用の絵ができたら、ここから外してファイルを置く
  const BG_ALIAS = {
    rb_machine: "rb_forest", rb_barracks: "rb_fort", rb_village: "rb_mountain", rb_road: "rb_mountain",
    rb_ward: "rb_town", rb_war: "unrest",
    rb_inn: "rb_town", rb_plain: "rb_mountain",
    sf_farm: "sf_rim",
    chiktak_riot: "chiktak_street", chiktak_machine: "chiktak_street", chiktak_hotel: "unrest", chiktak_lowtown: "chiktak_jazzbar",
  };

  // 背景（画像があれば使い、なければ星ごとの色で代用）
  R.setBg = function (bgId, starId) {
    const el = $("bg");
    const st = HAE.stars[starId];
    const palette = (st && st.palette) || ["#1c2335", "#0f1420"];
    const grad = "radial-gradient(ellipse at 50% 30%, " + palette[0] + ", " + palette[1] + " 70%)";
    if (!bgId) { el.style.backgroundImage = grad; return; }
    const url = "assets/bg/" + (BG_ALIAS[bgId] || bgId) + ".jpg";
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = 'url("' + url + '"), ' + grad; };
    img.onerror = () => { el.style.backgroundImage = grad; };
    img.src = url;
  };

  // 本の描画
  R.renderBook = function (book) {
    $("book-title").textContent = book.starName + "の日記";
    $("book-meta").textContent = book.tier ? HAE.endingTitle(book) : "書きかけ";
    const body = $("book-body");
    body.innerHTML = "";
    book.log.forEach((e) => {
      const p = document.createElement("p");
      if (e.k === "image") { body.appendChild(R.makePic(e)); return; }
      if (e.k === "date") { p.className = "date"; p.textContent = e.text; }
      else if (e.k === "line") { setText(p, e.text); if (e.written) p.className = "written"; if (e.style === "end") p.className = "theend"; }
      else if (e.k === "blank") { p.className = "blank-pages"; p.textContent = "（白紙のページが続いている）"; }
      else if (e.k === "cut") { p.className = "blank-pages"; p.textContent = "（ここから先のページは、白紙のままだった）"; }
      body.appendChild(p);
    });
    body.scrollTop = 0;
  };

  R.toast = function (msg) {
    const t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(R._toast);
    R._toast = setTimeout(() => (t.hidden = true), 1800);
  };
})();
