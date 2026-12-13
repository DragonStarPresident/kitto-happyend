// エンドクレジットと公開設定。名前や公開先が決まったら、ここだけ書き換えればよい
HAE.credits = {
  // 上から順に流れる。names は複数書ける
  sections: [
    { role: "企画・原案", names: ["ドクター"] },
    { role: "シナリオ", names: ["ドクター", "Claude"] },
    { role: "プログラム", names: ["Claude"] },
    { role: "イラスト", names: ["ドクター"] },
    { role: "音楽", names: ["Created with Suno AI"] },
    { role: "テストプレー", names: ["ドクター"] },
    { role: "制作", names: ["株式会社DragonStar"] },
    { role: "X", names: ["@beachside_dr"], url: "https://x.com/beachside_dr" },
  ],
  // 最後に一行だけ出す言葉
  thanks: "そして、この日記を最後まで読んでくれた、あなたへ。",
};

// 公開先の URL。決まったら書く（共有の投稿にこの URL が付く）。空のままなら、遊んでいるページの URL を使う
HAE.site = {
  url: "https://dragonstarpresident.github.io/kitto-happyend/",
  // Xでポストした時の投稿文。1行目はエンド名、2行目は「キャッチコピー／種類」、その後にハッシュタグとURL
  catchcopy: "数億通りの中のあなただけの物語で、ハッピーエンドを目指せ。",
  kind: "ブラウザゲーム",
  hashtag: "きっと最後は",
};
