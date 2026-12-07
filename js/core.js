// 共通の名前空間と小さな道具（新システム 2026-11-12〜）
// ゲーム本体は file:// でも動くよう、ES Modules を使わずグローバル名前空間 HAE に集約する。
//
// 物語の考え方（docs/新システム設計.md）
//   筋書きの木（nodes） … 物語の段階と、その分かれ道。どの段階にいるかで、書ける節の候補が決まる
//   節（sections）      … それだけで意味の閉じた文章の塊。中の行は常に全部出る
//   事実台帳（facts）    … 日記に書いたことから確定した事実。消えない。節は台帳と食い違うなら書かれない
(function () {
  const HAE = (window.HAE = window.HAE || {});

  HAE.SAVE_VERSION = 4; // 保存形式の版。変えたら古い途中保存は読まない
  HAE.stars = {};
  HAE.common = null;

  // データファイルから呼ばれる登録関数
  //   { star: "modern", ... }   … 星の土台
  //   { extend: "modern", nodes: [...], sections: [...] } … ルートごとのファイルが、木の枝と節を足す
  HAE.register = function (data) {
    if (data.extend) {
      const base = HAE.stars[data.extend];
      if (!base) throw new Error("extend: 星 " + data.extend + " が先に読み込まれていない");
      base.nodes = (base.nodes || []).concat(data.nodes || []);
      base.sections = (base.sections || []).concat(data.sections || []);
      return;
    }
    if (data.star) { data.nodes = data.nodes || []; data.sections = data.sections || []; HAE.stars[data.star] = data; }
    else if (data.common) HAE.common = data;
  };

  // 主要人物とトラック
  HAE.CHARS = ["rei", "velt", "rose"];
  HAE.TRACKS = ["sun", "rei", "velt", "rose", "world"];
  HAE.NAMES = { sun: "サン", rei: "レイ", velt: "ヴェルト", rose: "ローズ", world: "世界" };
  HAE.GENRE_NAMES = { war: "戦争物", romance: "恋愛物", adventure: "冒険譚" };
  HAE.TIER_NAMES = { happy: "ハッピーエンド", bitter: "ビターエンド", bad: "バッドエンド", cut: "途切れた日記" };

  // 乱数
  HAE.rand = function (min, max) { return min + Math.floor(Math.random() * (max - min + 1)); };
  HAE.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  HAE.weighted = function (items, weightOf) {
    const total = items.reduce((s, it) => s + Math.max(0, weightOf(it)), 0);
    if (total <= 0) return null;
    let r = Math.random() * total;
    for (const it of items) { r -= Math.max(0, weightOf(it)); if (r < 0) return it; }
    return items[items.length - 1];
  };
  HAE.clone = (o) => JSON.parse(JSON.stringify(o));

  // ---------- 事実 ----------
  // 事実は文字列。決まった形のもの:
  //   know:rei  名前を知った / met:rei  会った（会えば名前も知る）/ gone:rei  死んだ・去った（破滅）
  //   absent:rose  この周には登場しない / war  世界の危機（開戦・暴動）が起きた
  //   genre:war  ジャンル / tier:happy  結末の種類（結末を選ぶ時だけ）
  //   それ以外は自由に名付ける（例: rei_named_velt … レイがヴェルトの名前を口にした）

  // needs の判定。要素は
  //   "fact"   … 台帳にある
  //   "!fact"  … 台帳にない
  //   "a|b"    … どれか一つがある（"!a|b" のように否定も混ぜられる）
  function one(facts, f) { return f[0] === "!" ? !facts[f.slice(1)] : !!facts[f]; }
  HAE.needsOk = function (needs, facts) {
    return (needs || []).every((n) => n.split("|").some((f) => one(facts, f.trim())));
  };
  // needs に出てくる事実の名前（検証用）
  HAE.factsOfNeeds = function (needs) {
    const out = [];
    (needs || []).forEach((n) => n.split("|").forEach((f) => { f = f.trim(); out.push(f[0] === "!" ? f.slice(1) : f); }));
    return out;
  };

  // 数値の条件 when: { track: { rei: { gte: 60 } }, relation: {...}, day: {...}, tier, decision, genre, count }
  function cmp(v, rule) {
    if (typeof rule === "number") return v === rule;
    if (rule.gte !== undefined && !(v >= rule.gte)) return false;
    if (rule.gt !== undefined && !(v > rule.gt)) return false;
    if (rule.lte !== undefined && !(v <= rule.lte)) return false;
    if (rule.lt !== undefined && !(v < rule.lt)) return false;
    return true;
  }
  const inList = (rule, v) => (Array.isArray(rule) ? rule.includes(v) : rule === v);
  HAE.whenOk = function (when, s) {
    if (!when) return true;
    if (when.track) for (const k in when.track) if (!cmp(s.tracks[k], when.track[k])) return false;
    if (when.relation) for (const k in when.relation) if (!cmp(s.relation[k], when.relation[k])) return false;
    if (when.day && !cmp(s.day, when.day)) return false;
    if (when.tier && !inList(when.tier, s.tier)) return false;
    if (when.decision && !inList(when.decision, s.decision)) return false;
    if (when.notDecision && inList(when.notDecision, s.decision)) return false;
    if (when.genre && !inList(when.genre, s.genre)) return false;
    // count: { of: [...], gte, lte } … 指定した事実のうち、いくつ台帳にあるか
    if (when.count) {
      const n = (when.count.of || []).filter((f) => s.facts[f]).length;
      if (when.count.gte !== undefined && n < when.count.gte) return false;
      if (when.count.lte !== undefined && n > when.count.lte) return false;
    }
    return true;
  };

  // ---------- 本文の名前 ----------
  // カタカナ語の一部は除外（例:「プレイ」「トレイ」のレイ）
  const NAME_RE = {
    rei: /(?<![ァ-ヶー])レイ(?![ァ-ヶー])/,
    velt: /(?<![ァ-ヶー])ヴェルト(?![ァ-ヶー])/,
    rose: /(?<![ァ-ヶー])ローズ(?![ァ-ヶー])/,
  };
  HAE.namesIn = function (text) {
    const out = [];
    for (const c in NAME_RE) if (NAME_RE[c].test(text || "")) out.push(c);
    return out;
  };

  // 行から文字列を取り出す（pick の候補も含める）
  //   行は "文字列" か { text, needs, when }（条件つきの行）か { pick: [...] } など
  //   onlyPlain: 条件のない行だけ（節の暗黙の前提は、必ず出る行からだけ決める）
  const condOf = (l) => l && typeof l === "object" && (l.needs || l.when);
  HAE.textsOfLines = function (lines, onlyPlain) {
    const out = [];
    (lines || []).forEach((l) => {
      if (onlyPlain && condOf(l)) return;
      if (typeof l === "string") out.push(l);
      else if (l && l.pick) l.pick.forEach((p) => { if (typeof p === "string") out.push(p); else if (!onlyPlain || !condOf(p)) out.push(p.text); });
      else if (l && typeof l.text === "string") out.push(l.text);
      else if (l && typeof l.write === "string") out.push(l.write);
    });
    return out;
  };

  // 名前から自動で決まる前提（暗黙の needs）。書く前の判定に使い、書いた後に行を消すことはしない
  //   本文に X の名前が出る … X の名前を知っている（その単位で知る・会うなら不要）。X が去っていない（past に X があれば不要）
  //   その単位で X に会う    … X がこの周に登場する
  HAE.implicitNeeds = function (unit, texts, inherited) {
    const gives = (unit.gives || []).concat(inherited && inherited.gives || []);
    const past = (unit.past || []).concat(inherited && inherited.past || []);
    const out = [];
    const names = new Set();
    texts.forEach((t) => HAE.namesIn(t).forEach((c) => names.add(c)));
    if (unit.target && HAE.CHARS.includes(unit.target)) names.add(unit.target);
    names.forEach((c) => {
      if (!gives.includes("know:" + c) && !gives.includes("met:" + c)) out.push("know:" + c);
      if (!past.includes(c)) out.push("!gone:" + c);
    });
    HAE.CHARS.forEach((c) => { if ((unit.gives || []).includes("met:" + c)) out.push("!absent:" + c); });
    return out;
  };
})();
