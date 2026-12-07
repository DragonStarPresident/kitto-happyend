// 物語エンジン（新システム 2026-11-12〜）。DOM には触れない（検証・難易度の道具から同じコードを使うため）。
//
// 三つの柱（docs/新システム設計.md）
//   筋書きの木 … 星ごとの nodes。物語の段階（日・ルート・山場）と、その先の分かれ道。どこにいるかで、書ける節の候補が決まる
//   節         … sections。それだけで意味の閉じた文章の塊。中の行は常に全部出る（行ごとに消すことはしない）
//   事実台帳   … run.s.facts。書いた節が確定させた事実。消えない。節は台帳と食い違うなら、最初から書かない
//
// run（1周分の全状態）は JSON にそのまま保存できる形だけで構成する。
//   run.s      … 物語の状態（事実台帳、トラック、関係度、今いる段階など）
//   run.queue  … これから処理する手順。枠（slot）は到達した時点で中身を選ぶ
//   run.log    … 書かれた日記（本になる）
(function () {
  const HAE = window.HAE;
  const R = HAE.rand;

  const STD = {
    event: [10, 20],
    focus: [15, 25], focusRel: [5, 15],
    neglect: [5, 10], neglectRel: [0, 5],
    init: [10, 30],
    tone: { uneasy: 70, broken: 90 },
    hostile: -30,
    romance: 40,
    ownWorldBond: 10,     // 「自分たちだけの世界」に着くのに要る、3人それぞれとの絆
    ownWorldSun: 65,      // サンの心がこれ未満（擦り切れていない）
    ownWorldChance: 0.1,  // その上での確率
    warGenre: 70,
    minStarShare: 0.15,
    absentChance: 0.2,
    omensPerDay: 2,
  };
  HAE.STD = STD;

  const DEFAULT_PROMPT = "僕は……";
  const DEFAULT_PREFIX = "僕は、";
  const TIMES = ["morning", "day", "evening", "night"];

  // ---------- 状態 ----------

  function newState() {
    const tracks = {};
    HAE.TRACKS.forEach((t) => (tracks[t] = 0));
    return {
      star: null, day: 0, clock: 0, at: null, node: null,
      tracks, relation: { rei: 0, velt: 0, rose: 0 },
      facts: {}, used: {}, omened: {},
      genre: null, partner: null, tier: null, decision: null, trueChoice: false, resolved: [],
      answers: [],
    };
  }

  const star = (run) => HAE.stars[run.s.star];
  const give = (s, f) => {
    s.facts[f] = true;
    if (f.startsWith("met:")) s.facts["know:" + f.slice(4)] = true;
    // 最初の死か危機が起きた日（エンドの「崩れ始め」）
    if ((f.startsWith("gone:") || f === "war") && !s.fallDay) s.fallDay = s.day || 1;
  };

  function active(s, t) {
    if (t === "world") return !s.facts.war;
    if (t === "sun") return true;
    return !!s.facts["met:" + t] && !s.facts["gone:" + t] && !s.facts["absent:" + t];
  }
  function addTrack(s, t, d) {
    if (!HAE.TRACKS.includes(t) || !active(s, t)) return;
    s.tracks[t] = Math.max(0, Math.min(100, s.tracks[t] + d));
  }
  function addRel(s, c, d) {
    if (!HAE.CHARS.includes(c) || !active(s, c)) return;
    s.relation[c] = Math.max(-100, Math.min(100, s.relation[c] + d));
  }

  HAE.tone = function (s) {
    const vals = HAE.TRACKS.filter((t) => active(s, t)).map((t) => s.tracks[t]);
    const max = Math.max(0, ...vals);
    if (max >= STD.tone.broken) return "broken";
    if (max >= STD.tone.uneasy) return "uneasy";
    return "normal";
  };

  // ---------- 節と選択肢の判定 ----------

  // 節の本文（選択肢の文を除く）と、選択肢ごとの本文
  // 暗黙の前提は、必ず出る行（条件のない行）から決める。条件つきの行の名前は、その行の needs で書き手が保証する（検証ツールが確かめる）
  function sectionTexts(sec) { return HAE.textsOfLines(sec.lines, true).concat(sec.choice && sec.choice.prompt ? [sec.choice.prompt] : []); }
  function optionTexts(o) { return [o.label || "", o.text || ""].concat(HAE.textsOfLines(o.lines, true)); }

  // 暗黙の前提は一度だけ計算して覚えておく（データは読み込み後に変わらない）
  const cache = new WeakMap();
  function allNeeds(unit, texts, inherited) {
    let c = cache.get(unit);
    if (!c) { c = (unit.needs || []).concat(HAE.implicitNeeds(unit, texts, inherited)); cache.set(unit, c); }
    return c;
  }
  HAE.sectionNeeds = (sec) => allNeeds(sec, sectionTexts(sec));
  HAE.optionNeeds = (o, sec) => allNeeds(o, optionTexts(o), { gives: sec.gives, past: sec.past });

  const timeIdx = (t) => TIMES.indexOf(t);
  function timeOk(sec, s) {
    // 時刻の決まっていない出来事・通常の場面は、夜の場面の後には出さない（夜の後に昼の話が来ないように）
    if (!sec.time) return !(sec.pool === "event" || sec.pool === "normal") || s.clock < timeIdx("night");
    const list = [].concat(sec.time);
    return list.some((t) => timeIdx(t) >= s.clock);
  }
  function atOk(sec, s) {
    if (!sec.at) return true;
    return [].concat(sec.at).includes(s.at);
  }

  function optionOk(run, sec, o) {
    const s = run.s;
    return HAE.needsOk(HAE.optionNeeds(o, sec), s.facts) && HAE.whenOk(o.when, s);
  }
  function validOptions(run, sec) {
    if (!sec.choice) return [];
    return sec.choice.options.map((o, i) => (optionOk(run, sec, o) ? i : -1)).filter((i) => i >= 0);
  }

  // 節が今書けるか。書けないものは、最初から候補に入らない
  function sectionOk(run, sec, vars) {
    const s = run.s;
    if (s.used[sec.id] && !sec.repeatable) return false;
    if (!HAE.needsOk(HAE.sectionNeeds(sec), s.facts)) return false;
    if (!HAE.whenOk(sec.when, s)) return false;
    if (!timeOk(sec, s) || !atOk(sec, s)) return false;
    if (sec.days && (s.day < sec.days[0] || s.day > sec.days[1])) return false;
    if (sec.target && sec.target !== "random" && !active(s, sec.target)) return false;
    if (sec.choice && !validOptions(run, sec).length) return false;
    return true;
  }
  HAE.sectionOk = sectionOk;

  function pickSection(run, list) {
    const ok = list.filter((sec) => sectionOk(run, sec));
    return HAE.weighted(ok, (sec) => (sec.weight === undefined ? 10 : sec.weight));
  }

  // ---------- 節を書く ----------

  function fmt(text, vars) {
    return String(text).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m));
  }

  // 行を、画面に出す手順に変える
  //   "文字列" / { pick: [...] } … 1行
  //   { write: "問い", placeholder } … プレイヤーが日記に書き込む
  //   { date: "地球一日目" } / { blank: 5 } / { end: true } / { epilogue: true }
  function lineSteps(run, lines, vars) {
    const s = run.s;
    const tone = HAE.tone(s);
    const ok = (l) => HAE.needsOk(l.needs, s.facts) && HAE.whenOk(l.when, s);
    const out = [];
    (lines || []).forEach((l) => {
      if (typeof l === "string") { out.push({ k: "line", text: fmt(l, vars), tone }); return; }
      if (!l || !ok(l)) return;
      if (l.pick) {
        const items = l.pick.filter((p) => typeof p === "string" || ok(p)).map((p) => (typeof p === "string" ? p : p.text));
        if (items.length) out.push({ k: "line", text: fmt(HAE.pick(items), vars), tone });
        return;
      }
      if (l.write !== undefined) { out.push({ k: "write", prompt: l.write, placeholder: l.placeholder || "" }); return; }
      if (l.date !== undefined) { out.push({ k: "date", text: l.date }); return; }
      if (l.blank !== undefined) { out.push({ k: "blank", n: l.blank }); return; }
      if (l.end) { out.push({ k: "line", text: "The End", tone: "normal", style: "end" }); return; }
      if (l.epilogue) { out.push({ k: "epimark" }); return; }
      if (typeof l.text === "string") {
        out.push({ k: "line", text: fmt(l.text, vars), tone });
        (l.gives || []).forEach((f) => give(s, f)); // 行ごとの確定（その行が書かれた時だけ）
      }
    });
    return out;
  }

  function applyEffects(run, unit, vars) {
    const s = run.s;
    (unit.gives || []).forEach((f) => give(s, f));
    if (unit.move) s.at = unit.move;
    if (unit.bg) { run.bg = unit.bg; run.bgChanged = true; }
    if (unit.effects) {
      const e = unit.effects;
      if (e.track) for (const k in e.track) addTrack(s, k, e.track[k]);
      if (e.relation) for (const k in e.relation) addRel(s, k, e.relation[k]);
    } else {
      if (unit.focus) {
        addTrack(s, unit.focus, -R(STD.focus[0], STD.focus[1]));
        addRel(s, unit.focus, R(STD.focusRel[0], STD.focusRel[1]));
      }
      [].concat(unit.neglect || []).forEach((n) => {
        addTrack(s, n, R(STD.neglect[0], STD.neglect[1]));
        addRel(s, n, -R(STD.neglectRel[0], STD.neglectRel[1]));
      });
    }
  }

  // 節を書く手順。vars は差し込み（出来事の {target} など）
  function writeSection(run, sec, vars) {
    const s = run.s;
    s.used[sec.id] = (s.used[sec.id] || 0) + 1;
    if (sec.time) {
      const t = [].concat(sec.time).map(timeIdx).filter((i) => i >= s.clock).sort((a, b) => a - b)[0];
      if (t !== undefined) s.clock = t;
    }
    applyEffects(run, sec, vars);
    if (sec.target && sec.pool === "event") addTrack(s, vars.targetId, R(STD.event[0], STD.event[1]));
    const out = lineSteps(run, sec.lines, vars);
    if (HAE.debug && HAE.debug.tag) out.forEach((x) => (x.src = sec.id + (sec.pool ? "@" + sec.pool : "")));
    if (sec.choice) {
      const opts = validOptions(run, sec);
      out.push({
        k: "choice", sec: sec.id, opts,
        prompt: sec.choice.prompt || DEFAULT_PROMPT,
        options: opts.map((i) => ({ label: sec.choice.options[i].label })),
        ctx: { final: !!sec.choice.final },
      });
    }
    return out;
  }

  function sectionById(run, id) { return (star(run).sections || []).find((x) => x.id === id); }

  // ---------- 筋書きの木 ----------

  function nodeById(run, id) {
    const n = (star(run).nodes || []).find((x) => x.id === id);
    if (!n) throw new Error("筋書きの木に段階 " + id + " がない");
    return n;
  }

  // 段階に入る。日が変われば、日付・絵・夜の間の悪化
  function enterNode(run, id) {
    const s = run.s;
    const node = nodeById(run, id);
    s.node = id;
    const q = [];
    let dayStart = false;
    if (node.day && node.day !== s.day) {
      if (s.day >= 1) nightly(run, node.day);
      s.day = node.day;
      s.clock = 0;
      s.omensToday = 0;
      q.push({ k: "date", text: HAE.common.dayNames[node.day - 1] || node.day + "日目" });
      q.push({ k: "image", src: "assets/diary/" + s.star + "_d" + node.day + ".jpg", day: node.day });
      s.omenPending = false;
      dayStart = node.day >= 2;
    }
    // 予兆の位置: 日付の直後（その日の最初の場面より前）。場面と場面のつながりの間に割り込まないようにするため。omenAt で段階ごとに変えられる
    const slots = node.slots || [];
    const omenAt = dayStart ? (node.omenAt !== undefined ? node.omenAt : 0) : -1;
    // 死・危機（トラックが100に達したこと）は、日付の直後に書く。前の日の出来事の結果として。
    // 場面の途中や、場面と場面のつながりの間には割り込ませない
    if (dayStart) q.push({ k: "check" });
    slots.forEach((sl, i) => { if (i === omenAt) q.push({ k: "omens" }); q.push({ k: "slot", node: id, i }); });
    if (omenAt >= slots.length) q.push({ k: "omens" });
    q.push({ k: "nodeEnd", node: id });
    return q;
  }

  function nightly(run, newDay) {
    const st = star(run);
    if (newDay > (st.finalDay || 9)) return;
    const rates = st.autoRates || {};
    HAE.TRACKS.forEach((t) => {
      const r = rates[t] || (t === "sun" ? [2, 5] : [4, 8]);
      addTrack(run.s, t, R(r[0], r[1]));
    });
  }

  // 枠: 文字列なら、その名前の節の候補から選ぶ。{ pool: "event" | "normal" } なら共通の候補から
  function fillSlot(run, nodeId, i) {
    const node = nodeById(run, nodeId);
    const spec = node.slots[i];
    const st = star(run);
    const name = typeof spec === "string" ? spec.replace(/!$/, "") : null;
    let list, vars = {};
    if (name) list = st.sections.filter((x) => x.slot === name);
    else list = st.sections.filter((x) => x.pool === spec.pool);
    if (spec.pool === "event") {
      // 出来事: 対象が random のものは、今いる主要人物から一人選んでおく
      const cands = list.filter((x) => sectionOk(run, x) && (x.target !== "random" || randomTarget(run)));
      const sec = HAE.weighted(cands, (x) => (x.weight === undefined ? 10 : x.weight));
      if (!sec) return [];
      const tid = sec.target === "random" ? randomTarget(run) : sec.target;
      vars = { target: HAE.NAMES[tid], targetId: tid };
      return writeSection(run, sec, vars);
    }
    const sec = pickSection(run, list);
    if (HAE.debug && HAE.debug.slot) HAE.debug.slot(nodeId, name, !!sec, run);
    if (!sec) {
      // 必須の枠（名前の末尾が !）が埋まらない … 検証ツールに知らせる（遊んでいる時は、その枠を飛ばすだけ）
      if (typeof spec === "string" && spec.endsWith("!") && HAE.debug) HAE.debug.mustEmpty(name, run);
      return [];
    }
    return writeSection(run, sec, vars);
  }
  function randomTarget(run) {
    const pool = HAE.CHARS.filter((c) => active(run.s, c));
    return pool.length ? HAE.pick(pool) : null;
  }

  function omens(run) {
    const s = run.s;
    const st = star(run);
    const out = [];
    let n = 0;
    HAE.TRACKS.forEach((t) => {
      if (!active(s, t) || n >= STD.omensPerDay) return;
      const lvl = s.tracks[t] >= 80 ? 80 : s.tracks[t] >= 60 ? 60 : 0;
      if (!lvl || s.omened[t + lvl]) return;
      const sec = pickSection(run, st.sections.filter((x) => x.pool === "omen" && x.target === t && x.level === lvl));
      if (!sec) return;
      s.omened[t + lvl] = true;
      n++;
      writeSection(run, sec, {}).forEach((x) => { if (x.k !== "check") out.push(x); });
    });
    return out;
  }

  // 段階の終わり: 木の分かれ道をたどる
  function nodeEnd(run, id) {
    const s = run.s;
    const node = nodeById(run, id);
    if (node.end) return [{ k: "check" }, { k: "ending" }];
    const nx = (node.next || []).find((e) => HAE.needsOk(e.needs, s.facts) && HAE.whenOk(e.when, s));
    if (!nx) throw new Error("段階 " + id + " の先が見つからない（分かれ道の条件がどれも当てはまらない）");
    return enterNode(run, nx.to);
  }

  // ---------- 死・危機 ----------

  function checkDeath(run) {
    const s = run.s;
    const st = star(run);
    const out = [];
    for (const t of HAE.TRACKS) {
      if (!active(s, t) || s.tracks[t] < 100) continue;
      if (t === "sun") continue; // サンは、どのルートでも最後まで生き残る（心が擦り切れるだけ）
      const pool = t === "world" ? "war" : "death";
      const sec = pickSection(run, st.sections.filter((x) => x.pool === pool && (t === "world" || x.target === t)));
      give(s, t === "world" ? "war" : "gone:" + t);
      if (sec) writeSection(run, sec, {}).forEach((x) => { if (x.k !== "check") out.push(x); });
    }
    return out;
  }

  // ---------- 結末 ----------

  function decideGenre(s) {
    if (s.facts.war || s.tracks.world >= STD.warGenre) return { genre: "war", partner: null };
    let best = null;
    HAE.CHARS.forEach((c) => {
      if (!active(s, c)) return;
      if (s.relation[c] >= STD.romance && (!best || s.relation[c] > s.relation[best])) best = c;
    });
    if (best) return { genre: "romance", partner: best };
    return { genre: "adventure", partner: null };
  }

  function decideTier(s) {
    const res = s.resolved || [];
    const deaths = HAE.CHARS.some((c) => s.facts["gone:" + c]) && !res.includes("death");
    const war = s.facts.war && !res.includes("war");
    if (deaths || war) return "bad";
    const hostile = HAE.CHARS.some((c) => active(s, c) && s.relation[c] <= STD.hostile);
    if (!s.trueChoice) return "bitter";
    give(s, "upgraded");
    // ハッピーエンドは、4人そろって星を出ること。星に残る仲間（together）が乗り込んでいなければビター
    const st = HAE.stars[s.star] || {};
    const behind = (st.together || ["rose"]).filter((c) => s.facts["met:" + c] && !s.facts["absent:" + c] && !s.facts["joins:" + c]);
    behind.forEach((c) => give(s, "left_behind:" + c));
    if (!hostile && !behind.length) {
      // ごくまれに、改良した機械は地球ではなく「自分たちだけの世界」に着く
      // 条件: 3人全員と絆を結び、誰も死の淵（80）まで追い込まず、サンの心も擦り切らせなかった周。その上で、低い確率
      const bonded = HAE.CHARS.every((c) => s.relation[c] >= STD.ownWorldBond);
      const safe = !HAE.CHARS.some((c) => s.omened[c + "80"]);
      const calm = s.tracks.sun < STD.ownWorldSun;
      if (bonded && safe && calm && Math.random() < STD.ownWorldChance) give(s, "own_world");
      return "happy";
    }
    return "bitter";
  }

  // ---------- エンドの名前 ----------
  // 星/ルート/段階/… の鍵を作る。一覧にない組み合わせは、崩れ始め・サンの心・地球の記憶の順に条件を外して、いちばん近いエンドにする
  HAE.endingKey = function (s) {
    const f = s.facts, res = s.resolved || [];
    const base = s.star + "/" + s.genre + "/";
    const E = HAE.endings || {};
    if (s.tier === "happy") return base + "happy/" + (f.own_world ? "own" : "earth");
    if (s.tier === "bitter") {
      let k;
      if (s.decision === "stay") k = "stay";
      else if (s.trueChoice) k = "behind";
      else if (!(f.got_magazine || f.got_box || f.got_board)) k = "nokey";
      else if (!f.remembered_earth) k = "nomem";
      else k = "goon";
      const order = [k, "goon", "nomem", "nokey", "behind", "stay"];
      return base + "bitter/" + (order.find((x) => E[base + "bitter/" + x]) || k);
    }
    const dead = res.includes("death") ? [] : HAE.CHARS.filter((c) => f["gone:" + c]);
    const war = f.war && !res.includes("war");
    const M = !!f.remembered_earth;
    const cause = s.decision === "stay" ? "stay" : (s.decision === "go_on" && M) ? "loop" : war ? "crisis" : "loss";
    const d = s.fallDay || 0;
    const phase = !(dead.length || war) ? "none" : d <= 5 ? "early" : d <= 7 ? "mid" : "late";
    const sun = s.tracks.sun >= 100 ? "broken" : s.tracks.sun >= 65 ? "worn" : "calm";
    const head = base + "bad/" + cause + "/" + (dead.join("+") || "none") + "/";
    const tries = [[phase, sun, M]];
    ["early", "mid", "late", "none"].forEach((p) => tries.push([p, sun, M]));
    ["calm", "worn", "broken"].forEach((u) => ["late", "mid", "early", "none"].forEach((p) => tries.push([p, u, M])));
    ["calm", "worn", "broken"].forEach((u) => ["late", "mid", "early", "none"].forEach((p) => tries.push([p, u, !M])));
    for (const [p, u, m] of tries) { const k = head + p + "/" + u + "/" + (m ? "M" : "noM"); if (E[k]) return k; }
    // それでもなければ、同じ終わり方で、失った仲間がいちばん近いもの
    const alt = Object.keys(E).filter((k) => k.startsWith(base + "bad/" + cause + "/"));
    return alt.find((k) => dead.every((c) => k.split("/")[4].includes(c))) || alt[0] || head;
  };

  const GENRE_LABEL = { war: "戦争編", romance: "恋愛編", adventure: "冒険編" };
  const GENRE_LABEL_STAR = { modern: { war: "暴動編" }, sf: { war: "反乱編" } };
  HAE.genreLabel = function (star, genre) { return ((GENRE_LABEL_STAR[star] || {})[genre]) || GENRE_LABEL[genre] || ""; };
  // 「恋愛編／ハッピーエンド「愛は勝つ」」
  HAE.endingTitle = function (book) {
    const t = HAE.genreLabel(book.star, book.genre) + "／" + (HAE.TIER_NAMES[book.tier] || "");
    return book.endingName ? t + "「" + book.endingName + "」" : t;
  };

  function endingSteps(run) {
    const s = run.s;
    const st = star(run);
    if (!s.genre) { const g = decideGenre(s); s.genre = g.genre; s.partner = g.partner; give(s, "genre:" + s.genre); }
    s.tier = decideTier(s);
    give(s, "tier:" + s.tier);
    s.endingKey = HAE.endingKey(s);
    s.endingName = (HAE.endings || {})[s.endingKey] || "";
    // エンドごとの結末の文（finale）があればそれを、なければ従来の結末の節を使う
    const fin = st.sections.find((x) => x.pool === "finale" && x.key === s.endingKey);
    const sec = fin || pickSection(run, st.sections.filter((x) => x.pool === "ending"));
    let out = [];
    if (sec) { s.used[sec.id] = 1; applyEffects(run, sec, {}); out = lineSteps(run, sec.lines, {}); }
    // 後日談: 人物ごとに、上から最初に書けるもの
    let epi = [];
    HAE.CHARS.forEach((c) => {
      if (s.facts["absent:" + c] || !s.facts["met:" + c]) return;
      // order の小さいものほど優先（ルートのファイルが、土台より先に当てはまる後日談を足せるように）
      const hit = st.sections.filter((x) => x.pool === "epilogue" && x.char === c)
        .sort((a, b) => (a.order === undefined ? 100 : a.order) - (b.order === undefined ? 100 : b.order))
        .find((x) => sectionOk(run, x));
      if (hit) { s.used[hit.id] = 1; epi = epi.concat(lineSteps(run, hit.lines, {})); }
    });
    const at = out.findIndex((x) => x.k === "epimark");
    if (at >= 0) out.splice(at, 1, ...epi);
    else out = epi.concat(out);
    out.push({ k: "finish" });
    return out;
  }

  // ---------- 1周の始まり ----------

  HAE.newRun = function (answers) {
    const run = { v: HAE.SAVE_VERSION, s: newState(), queue: [], log: [], phase: "day", startedAt: Date.now() };
    run.s.answers = (answers || []).map((o) => ({ weights: o.weights, mods: o.mods, flag: o.flag, absence: o.absence }));
    lottery(run);
    return run;
  };

  HAE.randomAnswers = function () {
    return (HAE.common.questions || []).map((q) => HAE.pick(q.options));
  };

  function lottery(run) {
    const s = run.s;
    const ids = Object.keys(HAE.stars);
    const w = {};
    ids.forEach((id) => (w[id] = 1));
    s.answers.forEach((a) => { if (a.weights) for (const k in a.weights) if (w[k] !== undefined) w[k] += a.weights[k]; });
    const total = ids.reduce((x, id) => x + w[id], 0);
    const share = ids.map((id) => ({ id, p: w[id] / total }));
    if (ids.length > 1) share.forEach((x) => (x.p = Math.max(x.p, STD.minStarShare)));
    s.star = HAE.weighted(share, (x) => x.p).id;
    const st = HAE.stars[s.star];

    let absentChance = STD.absentChance;
    s.answers.forEach((a) => { if (a.absence) absentChance += a.absence; });
    const pool = (st.absentCandidates || []).filter((c) => HAE.CHARS.includes(c));
    if (pool.length && Math.random() < absentChance) give(s, "absent:" + HAE.pick(pool));

    HAE.TRACKS.forEach((t) => (s.tracks[t] = R(STD.init[0], STD.init[1])));
    s.answers.forEach((a) => {
      if (a.mods) for (const k in a.mods) s.tracks[k] = Math.max(0, Math.min(100, s.tracks[k] + a.mods[k]));
      if (a.flag) give(s, a.flag);
    });
    run.queue = enterNode(run, st.start);
  }

  // ---------- 選ぶ・書き込む ----------

  HAE.choose = function (run, step, index) {
    const s = run.s;
    const sec = sectionById(run, step.sec);
    const o = sec.choice.options[step.opts[index]];
    const text = o.text || (sec.choice.prefix || DEFAULT_PREFIX) + o.label;
    run.log.push({ k: "line", text, chosen: true });
    applyEffects(run, o, {});
    if (o.genre && !s.genre) {
      s.genre = o.genre;
      s.partner = o.genre === "romance" ? (o.partner || o.focus || null) : null;
      give(s, "genre:" + o.genre);
      if (s.partner) give(s, "partner:" + s.partner);
    }
    if (sec.choice.final) {
      s.decision = o.id || null;
      s.trueChoice = !!o.true;
      s.resolved = o.resolves || [];
    }
    run.queue = lineSteps(run, o.lines, {}).concat(run.queue);
    return text;
  };

  HAE.write = function (run, text) {
    const lines = String(text || "").replace(/\r/g, "").split("\n").map((t) => t.trim()).filter(Boolean);
    if (!lines.length) lines.push("……");
    lines.forEach((t) => run.log.push({ k: "line", text: t, written: true }));
    return lines;
  };

  // ---------- その日の絵（背景＋その日に出てきた人のシルエット） ----------
  // 絵は日付の直後に置き、その日の文が進むにつれて描き足していく（背景はその日最初に決まった場所、人は登場した順）
  const PIC_PEOPLE = [["rei", "レイ"], ["velt", "ヴェルト"], ["rose", "ローズ"]];
  const PIC_MACHINE = /タイムマシン|初号機|白い機械|冷蔵庫のような/;
  function currentPic(run) {
    for (let i = run.log.length - 1; i >= 0; i--) {
      const e = run.log[i];
      if (e.k === "image") return e;
      if (e.k === "date") return null;
    }
    return null;
  }
  function updatePic(run, text) {
    const pic = currentPic(run);
    if (!pic) return;
    if (run.bgChanged) {
      if (!pic.bgFixed) { pic.bg = run.bg; pic.bgFixed = true; pic.rev++; }
      run.bgChanged = false;
    }
    if (pic.day >= 10) return; // 十日目（結末）は描き足さない
    PIC_PEOPLE.forEach(([id, name]) => {
      if (pic.chars.includes(id) || !text.includes(name)) return;
      if (run.s.facts["gone:" + id] || run.s.facts["absent:" + id]) return;
      pic.chars.push(id); pic.rev++;
    });
    if (!pic.machine && PIC_MACHINE.test(text)) { pic.machine = true; pic.rev++; }
  }
  HAE.updatePic = updatePic;

  // ---------- 進行 ----------

  // 次に画面へ出すもの（date / line / image / blank / write / choice / finish）を返す
  HAE.next = function (run) {
    for (let guard = 0; guard < 1000; guard++) {
      const st = run.queue.shift();
      if (!st) return null;
      switch (st.k) {
        case "date": run.log.push({ k: "date", text: st.text }); return st;
        case "line":
          run.log.push(st.style ? { k: "line", text: st.text, tone: st.tone, style: st.style } : { k: "line", text: st.text, tone: st.tone });
          updatePic(run, st.text);
          return st;
        case "image": {
          const pic = { k: "image", src: st.src, day: st.day, star: run.s.star, bg: run.bg || null, chars: [], machine: false, rev: 0 };
          run.bgChanged = false;
          run.log.push(pic);
          return pic;
        }
        case "blank": run.log.push({ k: "blank", n: st.n }); return st;
        case "write": run.pending = st; return st;
        case "choice": run.pending = st; return st;
        case "slot": run.queue = fillSlot(run, st.node, st.i).concat(run.queue); break;
        case "omens": run.queue = omens(run).concat(run.queue); break;
        case "check": run.queue = checkDeath(run).concat(run.queue); break;
        case "nodeEnd": run.queue = nodeEnd(run, st.node).concat(run.queue); break;
        case "ending": run.queue = endingSteps(run); break;
        case "epimark": break;
        case "cut":
          run.queue = [];
          run.s.tier = "cut";
          if (!run.s.genre) { const g = decideGenre(run.s); run.s.genre = g.genre; run.s.partner = g.partner; }
          run.log.push({ k: "cut" });
          run.phase = "done";
          return { k: "finish", cut: true };
        case "finish": run.phase = "done"; return st;
      }
    }
    return null;
  };

  // ---------- 本 ----------

  HAE.makeBook = function (run) {
    const s = run.s;
    const st = HAE.stars[s.star] || {};
    return { id: run.startedAt, finishedAt: Date.now(), star: s.star, starName: st.name || s.star, genre: s.genre, tier: s.tier, endingKey: s.endingKey, endingName: s.endingName, log: run.log };
  };

  HAE.bookText = function (book) {
    const head = ["きっと最後はハッピーエンド", book.starName + "の日記　" + HAE.endingTitle(book), ""];
    const body = [];
    book.log.forEach((e) => {
      if (e.k === "date") body.push("", "　" + e.text);
      else if (e.k === "line") body.push(e.text.replace(/~~(.+?)~~/g, "$1"));
      else if (e.k === "cut") body.push("", "（ここから先のページは、白紙のままだった）");
      else if (e.k === "blank") body.push("", "（白紙のページが続いている）");
    });
    return head.concat(body).join("\n");
  };
})();
