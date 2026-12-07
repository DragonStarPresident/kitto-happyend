// ルート（新システムの形式。旧 game/data/star_fantasy_adventure.js から移し替え）
HAE.register({
  "extend": "fantasy",
  "nodes": [
    {
      "id": "adventure3",
      "day": 3,
      "title": "冒険ルート 三日目",
      "slots": [
        "d3_3",
        {
          "pool": "event"
        },
        "d3_4",
        "d3_4_2"
      ],
      "next": [
        {
          "to": "adventure4"
        }
      ]
    },
    {
      "id": "adventure4",
      "day": 4,
      "title": "冒険ルート 四日目",
      "slots": [
        "d4_1",
        "d4_1_2",
        "d4_2",
        {
          "pool": "event"
        },
        "d4_3",
        "d4_3_2"
      ],
      "next": [
        {
          "to": "adventure5"
        }
      ]
    },
    {
      "id": "adventure5",
      "day": 5,
      "title": "冒険ルート 五日目",
      "slots": [
        "d5_1",
        "d5_2",
        {
          "pool": "normal"
        },
        {
          "pool": "event"
        },
        "d5_3"
      ],
      "next": [
        {
          "to": "adventure6"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "adventure6",
      "day": 6,
      "title": "冒険ルート 六日目",
      "slots": [
        "d6_0",
        "d6_1",
        "d6_2",
        {
          "pool": "event"
        },
        "d6_3"
      ],
      "next": [
        {
          "to": "adventure7"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "adventure7",
      "day": 7,
      "title": "冒険ルート 七日目",
      "slots": [
        "d7_1",
        "d7_2",
        {
          "pool": "event"
        },
        "d7_3"
      ],
      "next": [
        {
          "to": "adventure8"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "adventure8",
      "day": 8,
      "title": "冒険ルート 八日目",
      "slots": [
        "d8_1",
        "d8_2",
        "d8_3",
        "d8_4"
      ],
      "next": [
        {
          "to": "adventure9"
        }
      ]
    },
    {
      "id": "adventure9",
      "day": 9,
      "title": "冒険ルート 九日目",
      "slots": [
        "d9_1",
        "d9_2"
      ],
      "next": [
        {
          "to": "d10"
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "f3a_gate",
      "slot": "d3_3",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_town",
      "lines": [
        "北の門の前で、ヴェルトが、大きな背負い袋を二つ足元に置いて待っていた。",
        "「来てくれると思ったよっ」",
        "「今日は支度。明日の朝、出発さ。山の向こうの村までは、二日はかかるからね」",
        "ヴェルトは、市場で干し肉と、毛布と、凍らない油を買い込んだ。銀貨は、英雄の歌で稼いだものだった。",
        "「皮肉だろう？　英雄の歌のおかげで、英雄の歌から逃げられる」"
      ],
      "choice": {
        "options": [
          {
            "label": "「どうして、山の向こうへ？」",
            "text": "僕は「どうして、山の向こうへ？」と聞いた。",
            "effects": {
              "relation": {
                "velt": 5
              }
            },
            "lines": [
              "ヴェルトは、少しだけ空を見上げた。",
              "「山の向こうに、王様に見捨てられた村があるって、酒場で聞いたんだ。記章も、英雄の歌も、届かない村」",
              "「そこで、どんな歌が歌われてるのか、聴いてみたくなってね」"
            ]
          },
          {
            "label": "黙って、荷物を半分持つ",
            "text": "僕は、黙って荷物を半分持った。",
            "effects": {
              "relation": {
                "velt": 3
              },
              "track": {
                "velt": -4
              }
            },
            "lines": [
              "「おっ、話が早いっ」ヴェルトは、軽くなった方の袋を、嬉しそうに担いだ。"
            ]
          }
        ]
      }
    },
    {
      "id": "f3a_night",
      "slot": "d3_4",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "evening",
        "night"
      ],
      "bg": "rb_inn",
      "gives": [
        "s:f3a_night"
      ],
      "lines": [
        "夜、宿で、ヴェルトは羽根飾りの帽子の手入れをしていた。",
        "「サン。君は、僕の歌、好きかい？」"
      ],
      "choice": {
        "options": [
          {
            "label": "「英雄の歌は、あまり」",
            "text": "僕は「英雄の歌は、あまり」と正直に答えた。",
            "effects": {
              "relation": {
                "velt": 6
              },
              "track": {
                "velt": -5
              }
            },
            "lines": [
              "ヴェルトは、声を立てて笑った。",
              "「僕もさっ」"
            ]
          },
          {
            "label": "「声は、好きだよ」",
            "text": "僕は「声は、好きだよ」と答えた。",
            "effects": {
              "relation": {
                "velt": 4
              }
            },
            "lines": [
              "「声は、か」ヴェルトは、帽子の羽根を指でしごいた。「うん。それで十分さ」"
            ]
          }
        ]
      }
    },
    {
      "id": "f3a_night_2",
      "slot": "d3_4_2",
      "needs": [
        "s:f3a_night",
        "genre:adventure"
      ],
      "lines": [
        "今日はここまで。"
      ]
    },
    {
      "id": "f4a_road",
      "slot": "d4_1",
      "needs": [
        "genre:adventure"
      ],
      "gives": [
        "in_north",
        "s:f4a_road"
      ],
      "time": "morning",
      "bg": "rb_mountain",
      "lines": [
        "夜明け前に、町を出た。"
      ],
      "choice": {
        "options": [
          {
            "label": "門を出る前に、酒場のローズに挨拶していく",
            "text": "僕は、門を出る前に、酒場のローズに挨拶していった。",
            "focus": "rose",
            "neglect": "velt",
            "lines": [
              "ローズは、眠そうな顔で喇叭を磨いていた。「山はいいぞ。戦の匂いがしねぇ」",
              "それから、カウンターの下から、片手でギリギリ持てるくらいの黒い箱を出して、僕の胸に押しつけた。",
              "「持ってけ。昔もらったんだ。大切なモノだから失くすなって、何度も言われたモノでな」",
              "「なんでか知らねぇが、お前に持たせとけって、頭の奥で誰かが言うんだ」",
              "箱には細かい傷がたくさんあり、細い針金が飛び出ていた。側面には、細かい図形がびっしりと刻まれていた。",
              "ローズは、僕の背中を一度だけ強く叩いた。"
            ],
            "gives": [
              "got_box"
            ]
          },
          {
            "label": "森の小屋のレイに、行き先を伝えていく",
            "text": "僕は、森の小屋のレイに、行き先を伝えていった。",
            "focus": "rei",
            "neglect": "velt",
            "lines": [
              "レイは、扉の隙間から、乾かした薬草の束を押しつけてきた。「熱が出たら、これ。……ちゃんと帰ってきてね」"
            ]
          },
          {
            "label": "ヴェルトと、まっすぐ山へ向かう",
            "text": "僕は、ヴェルトと、まっすぐ山へ向かった。",
            "focus": "velt",
            "neglect": "rei"
          }
        ]
      },
      "move": "north"
    },
    {
      "id": "f4a_road_2",
      "slot": "d4_1_2",
      "needs": [
        "s:f4a_road",
        "genre:adventure"
      ],
      "lines": [
        "北の森を抜け、なだらかな丘を越えると、道は細くなり、やがて山道になった。",
        "振り返ると、石の壁に囲まれた町が、赤い旗ごと、小さく見えた。",
        "太鼓の音は、もう聞こえなかった。",
        "ヴェルトは、歩きながら、ずっと何かを口ずさんでいた。英雄の歌ではなかった。"
      ],
      "move": "north"
    },
    {
      "id": "f4a_score",
      "slot": "d4_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "day"
      ],
      "bg": "rb_mountain",
      "lines": [
        "昼、岩陰で休んでいると、ヴェルトが、懐から古い帳面を取り出した。",
        "楽譜帳だった。五本の線の上に、小さな音符が、几帳面に並んでいた。",
        "「旅の途中で、思いついた歌を書いてるんだ。……まぁ、ほとんど誰にも聴かせたことはないけどねっ」"
      ],
      "choice": {
        "options": [
          {
            "label": "「見せてもらってもいい？」",
            "text": "僕は「見せてもらってもいい？」と聞いた。",
            "gives": [
              "read_scorebook"
            ],
            "effects": {
              "relation": {
                "velt": 5
              }
            },
            "lines": [
              "ヴェルトは、少し照れくさそうに、帳面を渡してくれた。",
              "めくっていくと、どのページにも、同じ旋律が、少しずつ形を変えて書かれていた。",
              "「英雄の歌じゃない、僕の歌を作りたいんだ。……まだ、一曲もできあがってないけどねっ」",
              "何度も消して、書き直した跡があった。"
            ]
          },
          {
            "label": "「一曲、歌ってよ」",
            "text": "僕は「一曲、歌ってよ」と頼んだ。",
            "effects": {
              "relation": {
                "velt": 6
              },
              "track": {
                "velt": -6
              }
            },
            "lines": [
              "ヴェルトは、帳面の真ん中のページを開いて、小さな声で歌った。",
              "雪の山に吸い込まれていくような、静かな歌だった。",
              "歌い終えると、ヴェルトは帳面を閉じて、懐に戻した。"
            ]
          }
        ]
      },
      "move": "north"
    },
    {
      "id": "f4a_camp",
      "slot": "d4_3",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "evening",
        "night"
      ],
      "bg": "rb_mountain",
      "gives": [
        "s:f4a_camp"
      ],
      "lines": [
        "夕方、山小屋の跡で、火を焚いた。",
        "ヴェルトは、干し肉を火であぶりながら、町の話をした。",
        "「最初はね、悲しい歌を歌ってたんだ。誰も足を止めなかった」",
        "「英雄の歌を歌ったら、銀貨が飛んできた。それから、ずっとあれさ」",
        "「人が喜ぶ顔を見るのは、好きなんだ。……でも、あの歌で喜ぶ顔は、ちょっと怖い」"
      ],
      "choice": {
        "options": [
          {
            "label": "「最初の悲しい歌、聴いてみたい」",
            "text": "僕は「最初の悲しい歌、聴いてみたい」と言った。",
            "focus": "velt",
            "neglect": "sun",
            "lines": [
              "ヴェルトは、少し驚いて、それから焚き火に向かって、小さく歌った。",
              "誰も足を止めなかった歌は、焚き火の音とよく合っていた。"
            ]
          },
          {
            "label": "黙って、火を見ている",
            "text": "僕は、黙って火を見ていた。",
            "effects": {
              "track": {
                "sun": -4
              }
            },
            "lines": [
              "ヴェルトも、それきり黙った。火の粉が、星のない空へ上っていった。"
            ]
          }
        ]
      },
      "move": "north"
    },
    {
      "id": "f4a_camp_2",
      "slot": "d4_3_2",
      "needs": [
        "s:f4a_camp",
        "genre:adventure"
      ],
      "lines": [
        "今日はここまで。"
      ],
      "move": "north"
    },
    {
      "id": "f5a_dream",
      "slot": "d5_1",
      "needs": [
        "genre:adventure"
      ],
      "time": "morning",
      "lines": [
        "燃える街の夢を見た。",
        "大勢の人が、同じ言葉を叫びながら、通りを埋め尽くしていた。",
        "誰かが、どこからか、自分たちを正当化する合言葉を叫んだ。その声が届くたびに、人の波が大きくなっていった。",
        "そして、隣で誰かが、歌っていた。叫び声にかき消されないように。"
      ],
      "choice": {
        "options": [
          {
            "label": "忘れないうちに、夢を書き留める",
            "text": "僕は、忘れないうちに、夢のことを日記の端に書き留めた。",
            "gives": [
              "dream_fire"
            ],
            "effects": {
              "track": {
                "sun": 2
              }
            }
          },
          {
            "label": "冷たい雪で、顔を洗う",
            "text": "僕は、山小屋の外の雪で、顔を洗った。",
            "effects": {
              "track": {
                "sun": -4
              }
            },
            "lines": [
              "冷たさで、夢の輪郭は、すぐにどこかへ消えた。"
            ]
          }
        ]
      }
    },
    {
      "id": "f5a_village",
      "slot": "d5_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_village",
      "lines": [
        "昼過ぎ、峠を越えると、谷あいに、小さな村が見えた。",
        "旗は、なかった。壁に、肖像画もなかった。",
        "すれ違う村人の胸に、記章はひとつもなかった。",
        "村の老人が、僕たちを見て、「町から来たのか」と聞いた。",
        "「ここには、英霊はいない。いるのは、帰ってこなかった息子たちだけだ」",
        "「崩れた橋も、埋まった道も、もう何年も直しに来ない。地図からも、とうに消されとる」",
        "「王様がこの村を思い出すのは、兵が足りなくなった時だけだ」",
        "老人は、村はずれの、古い粉挽き小屋を貸してくれた。",
        "夕方、粉挽き小屋の裏で、ひとりの若者が、薪を割っていた。",
        "右腕の動きが、少しぎこちなかった。胸元に、記章を外したような糸の跡があった。"
      ],
      "choice": {
        "options": [
          {
            "label": "薪割りを手伝いながら、話しかける",
            "text": "僕は、薪割りを手伝いながら、若者に話しかけた。",
            "gives": [
              "met_deserter"
            ],
            "effects": {
              "track": {
                "world": -5
              }
            },
            "lines": [
              "若者は、しばらく黙っていた。それから、小さな声で言った。",
              "「……国境の砦から、逃げてきたんだ」",
              "「突撃の喇叭が鳴って、みんな走り出した。俺も走った。走って、走って、反対側に走ってた」",
              "「臆病者だろ」",
              "若者は、自分の胸の、記章のない糸の跡を、指でなぞった。"
            ]
          },
          {
            "label": "邪魔をしないよう、通り過ぎる",
            "text": "僕は、邪魔をしないよう、通り過ぎた。",
            "effects": {
              "track": {
                "sun": -2
              }
            },
            "lines": [
              "背中で、斧の音が、少しだけ乱れた。"
            ]
          }
        ]
      }
    },
    {
      "id": "f5a_night",
      "slot": "d5_3",
      "needs": [
        "genre:adventure"
      ],
      "time": "night",
      "bg": "rb_village",
      "lines": [
        "夜、粉挽き小屋に、村人たちが集まってきた。",
        "誰かが古い弦楽器を持ち出し、誰かが鍋を叩いた。",
        "歌われていたのは、雪解けの歌や、羊の数え歌や、意味のわからない早口の歌だった。",
        "ヴェルトは、最初は帽子を目深にかぶって聴いていた。",
        "それから、いつの間にか、鍋を叩く役を代わっていた。",
        "今日はここまで。"
      ]
    },
    {
      "id": "f6a_morning",
      "slot": "d6_1",
      "needs": [
        "genre:adventure"
      ],
      "time": "morning",
      "bg": "rb_village",
      "lines": [
        "朝、村の入口に、太鼓の音が上がってきた。",
        "赤い旗を掲げた一団だった。兵を募る役人と、太鼓叩きと、数人の兵士。",
        "役人は、広場の真ん中で、紙を読み上げた。",
        "「王の名において、十六から四十の男子は、すべて国境の守りにつくべし！」",
        "村人たちは、黙っていた。誰も、拳を突き上げなかった。",
        {
          "text": "粉挽き小屋の裏で、脱走兵の若者が、薪を割る手を止めていた。",
          "needs": [
            "met_deserter"
          ]
        }
      ]
    },
    {
      "id": "f6a_tp2",
      "slot": "d6_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_village",
      "lines": [
        "役人が、広場の隅のヴェルトに目を止めた。",
        "「その羽根飾り……お前、町の吟遊詩人だな。英雄の歌の」",
        "「ちょうどいい。この田舎者どもに、聴かせてやれ。歌を聴けば、腰の重い連中も立ち上がる」",
        "兵士たちが、ヴェルトの両側に立った。",
        "ヴェルトは、帽子のつばに手をやって、ちらりと僕を見た。",
        "いつもの笑顔だった。でも、指先が、少しだけ震えていた。"
      ],
      "choice": {
        "options": [
          {
            "label": "「ヴェルト、君の歌を歌ってくれ」",
            "text": "僕は「ヴェルト、君の歌を歌ってくれ」と言った。英雄の歌ではなく、と。",
            "gives": [
              "own_song"
            ],
            "effects": {
              "track": {
                "velt": -20,
                "world": -12,
                "sun": 7
              },
              "relation": {
                "velt": 12
              }
            },
            "lines": [
              "ヴェルトは、一瞬だけ目を丸くした。",
              "それから、帽子を取って、優雅にお辞儀をした。",
              "歌い始めたのは、焚き火の前で聴いた、誰も足を止めなかった歌だった。",
              "役人の顔が、みるみる赤くなった。「英雄の歌を歌えと言っている！」",
              "ヴェルトは、歌い続けた。",
              "村の老人が、帽子を取った。それから、薪割りの若者が。それから、村じゅうが。",
              "兵士のひとりが、旗を下ろした。故郷に、似た歌があると言った。",
              "役人は、僕を突き飛ばし、ヴェルトの帽子を雪に叩き落として、村を出ていった。",
              "募兵の名簿は、白紙のままだった。"
            ]
          },
          {
            "label": "英雄の歌を歌わせて、その場を収める",
            "text": "僕は、ヴェルトに小さく頷いた。今は、英雄の歌を歌ってやり過ごそう、と。",
            "gives": [
              "hero_song"
            ],
            "effects": {
              "track": {
                "velt": 15,
                "world": 12,
                "sun": -4
              },
              "relation": {
                "velt": -6
              }
            },
            "lines": [
              "ヴェルトは、いつものように帽子を取って、英雄の歌を歌った。",
              "勇敢な若者が、南の敵を討ち、命と引き換えに国を救う物語。",
              "村の若者が何人か、歌の途中で、拳を握りしめるのが見えた。",
              "歌が終わると、役人は満足げに名簿を広げた。名前が、三つ書き込まれた。",
              "ヴェルトは、その夜、一言も喋らなかった。"
            ]
          },
          {
            "label": "騒ぎのすきに、脱走兵を裏山へ逃がす",
            "text": "僕は、役人たちの目がヴェルトに向いているすきに、粉挽き小屋の裏へ走った。",
            "needs": [
              "met_deserter"
            ],
            "gives": [
              "hid_deserter"
            ],
            "effects": {
              "track": {
                "velt": 10,
                "world": -6,
                "sun": 4
              }
            },
            "lines": [
              "脱走兵の若者の腕を引いて、裏山の岩陰へ連れていった。",
              "「なんで、俺なんかを」",
              "答える代わりに、毛布を一枚押しつけた。",
              "広場の方から、ヴェルトの英雄の歌が聞こえてきた。いつもより、少しだけ声がかすれていた。",
              "僕のために、時間を稼いでくれていたのだ。"
            ]
          }
        ]
      }
    },
    {
      "id": "f6a_night",
      "slot": "d6_3",
      "needs": [
        "genre:adventure"
      ],
      "time": "night",
      "bg": "rb_village",
      "lines": [
        {
          "text": "夜、ヴェルトは、雪で濡れた帽子を暖炉の前で乾かしながら、ずっと鼻歌を歌っていた。",
          "needs": [
            "own_song",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "「……気持ちよかったなぁ」ヴェルトは、羽根飾りの折れた帽子を見て、笑った。",
          "needs": [
            "own_song",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "夜、ヴェルトは、暖炉の前で膝を抱えていた。名簿に書かれた三つの名前を、何度も小さく呟いていた。",
          "needs": [
            "hero_song",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "夜、裏山の若者に、こっそりスープを運んだ。広場では、ヴェルトが、まだ役人たちに歌わされていた。",
          "needs": [
            "hid_deserter",
            "met:velt",
            "!gone:velt"
          ]
        },
        "今日はここまで。"
      ]
    },
    {
      "id": "f7a_dream",
      "slot": "d7_1",
      "needs": [
        "genre:adventure"
      ],
      "time": "morning",
      "lines": [
        "夢を見た。",
        "油の匂いのする、散らかった部屋だった。",
        "大きな白い機械の前で、背の高い男が、工具を咥えたまま、配線をいじっていた。",
        "「サン、ここの数字、もう一回読んで」",
        "男の声は、よく通る、明るい声だった。",
        "目が覚めると、粉挽き小屋の天井が見えた。隣の寝台で、ヴェルトが、工具ではなく羽根飾りを抱えて眠っていた。"
      ]
    },
    {
      "id": "f7a_confess",
      "slot": "d7_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_mountain",
      "lines": [
        "昼、ヴェルトと二人で、村の裏の尾根に登った。",
        "眼下に、雪の谷と、遠くの白い平原が広がっていた。平原のずっと向こうに、赤い旗の町が、豆粒のように見えた。",
        "「サン。今朝、変な夢を見なかったかい？」",
        "ヴェルトが、こちらを見ずに言った。"
      ],
      "choice": {
        "options": [
          {
            "label": "「白い機械の前で、君が工具を咥えてた」",
            "text": "僕は「白い機械の前で、君が工具を咥えてた」と答えた。",
            "when": {
              "relation": {
                "velt": {
                  "gte": 25
                }
              }
            },
            "gives": [
              "remembered_velt"
            ],
            "effects": {
              "relation": {
                "velt": 8
              },
              "track": {
                "velt": -10
              }
            },
            "lines": [
              "ヴェルトは、長いあいだ黙っていた。",
              "それから、羽根飾りの帽子を脱いで、膝の上に置いた。",
              "「……僕はね、本当は、歌うたいじゃないんだ」",
              "「地球で、君と一緒に、ある機械を作ってた。技術者だったんだよ。君が考えて、僕が作る」",
              "「旅に出てから、星を渡るたびに、少しずつ、自分が何者かを忘れていった。最後に残ったのが、歌だった」",
              "「歌えば、誰かが喜んでくれる。喜んでもらえれば、ここにいていい気がした。……それだけさっ」",
              "いつもの語尾だった。でも、声は、少しも明るくなかった。",
              "夢の中の、工具を咥えた男の顔が、目の前のヴェルトの顔と、ぴたりと重なった。"
            ]
          },
          {
            "label": "「白い機械の前で、君が工具を咥えてた」",
            "text": "僕は「白い機械の前で、君が工具を咥えてた」と答えた。",
            "when": {
              "relation": {
                "velt": {
                  "lt": 25
                }
              }
            },
            "effects": {
              "relation": {
                "velt": 3
              },
              "track": {
                "velt": 4
              }
            },
            "lines": [
              "ヴェルトは、少しだけ笑った。",
              "「工具？　僕が？　似合わないなぁっ」",
              "そう言って、ヴェルトは帽子を深くかぶり直した。その下の顔は、見えなかった。"
            ]
          },
          {
            "label": "「何も見てないよ」",
            "text": "僕は「何も見てないよ」と答えた。",
            "effects": {
              "track": {
                "sun": -3,
                "velt": 3
              }
            },
            "lines": [
              "「そっか。ならいいんだっ」",
              "ヴェルトは、尾根の向こうの、白い平原を見ていた。"
            ]
          }
        ]
      }
    },
    {
      "id": "f7a_night",
      "slot": "d7_3",
      "needs": [
        "genre:adventure"
      ],
      "time": "night",
      "bg": "rb_village",
      "lines": [
        {
          "text": "夜、ヴェルトは、楽譜帳を開いて、新しい歌を書いていた。",
          "needs": [
            "remembered_velt",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "「明日、森へ帰ろう。……あの白い機械のところへ」",
          "needs": [
            "remembered_velt"
          ]
        },
        {
          "text": "夜、ヴェルトは、粉挽き小屋の窓から、ずっと南の空を見ていた。",
          "needs": [
            "!remembered_velt",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "「明日、森へ帰ろう。……なんだか、そうしなきゃいけない気がするんだ」",
          "needs": [
            "!remembered_velt"
          ]
        },
        "今日はここまで。"
      ]
    },
    {
      "id": "f8a_down",
      "slot": "d8_1",
      "needs": [
        "genre:adventure"
      ],
      "time": "morning",
      "bg": "rb_mountain",
      "lines": [
        "夜明け前に、村を発った。",
        "村の老人が、峠まで見送ってくれた。",
        {
          "text": "「歌を、ありがとう」老人は、ヴェルトの手を握った。",
          "needs": [
            "own_song",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "老人は、何も言わなかった。名簿に名前を書かれた三人の家の前を通る時、ヴェルトは、帽子を深くかぶった。",
          "needs": [
            "hero_song",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "裏山の岩陰から、脱走兵の若者が、毛布を振っていた。",
          "needs": [
            "hid_deserter"
          ]
        }
      ]
    },
    {
      "id": "f8a_column",
      "slot": "d8_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_mountain",
      "lines": [
        "峠を下る途中、谷底の道を、長い列が進んでいくのが見えた。",
        "赤い記章の列だった。麓の村々から集められた若者たちが、太鼓に合わせて、南へ、南へと歩いていた。",
        {
          "text": "列の中に、名簿に名前を書かれた、あの村の三人がいた。",
          "needs": [
            "hero_song"
          ]
        },
        "沿道で、誰かが叫んだ。",
        "「英霊の誇り高き散り様を見よ！」",
        "「信念は我らにあり！！」",
        "列の若者たちが、声を揃えて答えた。"
      ],
      "choice": {
        "options": [
          {
            "label": "目を逸らさずに、列を見つめる",
            "text": "僕は、目を逸らさずに、列を見つめた。",
            "needs": [
              "dream_fire"
            ],
            "gives": [
              "remembered_earth"
            ],
            "effects": {
              "track": {
                "sun": 4
              }
            },
            "lines": [
              "その時、思い出したことがあった。",
              "燃える街の夢。あれは、ただの夢ではなかった。",
              "はじめは、画面の向こうの出来事だった。",
              "先進国の大きな都市で、群衆が通りを埋め尽くしていた。デモの顔をした暴力。民衆の顔をした暴徒。",
              "有力者たちは、どこからともなく、その暴力の支持を表明した。",
              "自分で考えることをやめた人たちは、自分より正しそうな誰かの声に、どこまでもついていった。",
              "やがて煙は、僕たちの暮らす街にも届いた。",
              "そうして、僕たちの生まれた場所は……地球は、地獄になってしまったのだ。",
              "夢の中で、叫び声にかき消されないように歌っていたのは、ヴェルトだった。",
              "思い出した。思い出せてよかった。"
            ]
          },
          {
            "label": "目を逸らさずに、列を見つめる",
            "text": "僕は、目を逸らさずに、列を見つめた。",
            "needs": [
              "!dream_fire"
            ],
            "effects": {
              "track": {
                "sun": 3
              }
            },
            "lines": [
              "どこかで、こんな光景を見たことがある気がした。",
              "けれど、それがどこだったのか、もう少しのところで、霧の向こうに消えてしまった。"
            ]
          },
          {
            "label": "ヴェルトの腕を引いて、岩陰に隠れる",
            "text": "僕は、ヴェルトの腕を引いて、岩陰に隠れた。",
            "focus": "velt",
            "neglect": "sun",
            "lines": [
              "ヴェルトは、両手で耳を塞いでいた。",
              "太鼓の音が遠ざかるまで、僕たちはそうしていた。"
            ]
          }
        ]
      }
    },
    {
      "id": "f8a_forest",
      "slot": "d8_3",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_forest",
      "lines": [
        "夕方、北の森に着いた。",
        "雪の残る針葉樹の森は、一日目と同じように、静かだった。",
        {
          "text": "森の小屋の前で、レイが、籠を抱えて立っていた。",
          "needs": [
            "!gone:rei",
            "met:rei"
          ]
        },
        {
          "text": "「……おかえり。遅いよ」",
          "needs": [
            "!gone:rei",
            "met:rei"
          ]
        },
        {
          "text": "レイは、ヴェルトの折れた羽根飾りを見て、何かを察したように、小さく笑った。",
          "needs": [
            "!gone:rei",
            "own_song",
            "met:rei",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "小屋の中では、ローズが、勝手に暖炉の前を占領していた。",
          "needs": [
            "!gone:rose",
            "met:rose"
          ],
          "when": {
            "track": {
              "rose": {
                "lte": 79
              }
            }
          }
        },
        {
          "text": "「よぉ。町は、まだ騒がしいが、開戦の布告は出てねぇ。……王様、腰が重いらしい」",
          "needs": [
            "!gone:rose",
            "!war",
            "met:rose"
          ],
          "when": {
            "track": {
              "rose": {
                "lte": 79
              }
            }
          }
        },
        {
          "text": "「開戦だ。止めらんなかった」ローズは、喇叭を膝に置いたまま言った。",
          "needs": [
            "!gone:rose",
            "war",
            "met:rose"
          ],
          "when": {
            "track": {
              "rose": {
                "lte": 79
              }
            }
          }
        },
        {
          "text": "ローズは、まだ町にいるらしかった。小屋の暖炉の前は、空いたままだった。",
          "needs": [
            "!gone:rose",
            "met:rose"
          ],
          "when": {
            "track": {
              "rose": {
                "gte": 80
              }
            }
          }
        }
      ],
      "move": "forest"
    },
    {
      "id": "f8a_night",
      "slot": "d8_4",
      "needs": [
        "genre:adventure"
      ],
      "time": "night",
      "bg": "rb_hut",
      "lines": [
        {
          "text": "しっかりと書き留めたことだ。今日は寝て、明日に備えることにしよう。",
          "needs": [
            "remembered_earth"
          ]
        },
        {
          "text": "きっと大丈夫。全部思い出して、みんなで帰る道は見つかる。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "今日は、もう寝よう。明日のことは、明日考える。",
          "needs": [
            "!remembered_earth"
          ]
        }
      ],
      "move": "forest"
    },
    {
      "id": "f9a_machine",
      "slot": "d9_1",
      "needs": [
        "genre:adventure"
      ],
      "gives": [
        "saw_machine"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_machine",
      "lines": [
        {
          "text": "朝、ヴェルトに連れられて、一日目に目を覚ました森の奥へ向かった。",
          "needs": [
            "!gone:velt",
            "met:velt"
          ]
        },
        {
          "text": "朝、ひとりで、一日目に目を覚ました森の奥へ向かった。",
          "needs": [
            "gone:velt",
            "met:velt"
          ]
        },
        {
          "text": "懐には、ローズに預けられた黒い箱を入れて。",
          "needs": [
            "gone:velt",
            "met:velt",
            "got_box",
            "met:rose"
          ]
        },
        "木々の間に、あの白くて大きな箱が立っていた。",
        {
          "text": "一日目、近づこうとして、なぜか足が止まった、あの箱だった。",
          "needs": [
            "neared_cupboard"
          ]
        },
        "古い戸棚だと思っていた、白い箱。近くで見ると、それは大きな冷蔵庫のような機械だった。",
        "雪を払うと、白い扉に、小さな窓がひとつ。側面からは、太い管が何本も伸びていた。",
        {
          "text": "「……これだ。夢で、僕が工具を咥えてたやつだ」ヴェルトが、機械の扉に手を当てた。",
          "needs": [
            "!gone:velt",
            "remembered_velt",
            "met:velt"
          ]
        },
        "機械の側面に、手のひらを当てた。",
        {
          "text": "そうだった。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "この旅は、いわば時間旅行なのだ。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "時間とは、高度知的生命体である僕らのような人間によって定義される。場所も同様に。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "つまり時間と場所は、人間が観測していない場合、存在しないことになる。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "これを元に提唱された大規模タイムトラベル理論。そしてそれからたった一年で開発されたのが、タイムマシン初号機だ。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "僕が考え、ヴェルトと協力して作ったのだ。",
          "needs": [
            "remembered_earth",
            "remembered_velt",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "地獄と化した地球の、あまりに細い逆転の道を求めて、",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "広大な宇宙の広大な時間軸において、人間が存在する場所と時間を、ランダムに飛び回っていたのだ。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "詰まるところ、この初号機が不完全ゆえに、記憶を失ってしまうのだろう。",
          "needs": [
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "この機械に乗って、僕たちは来たのだ。それだけは、わかった。",
          "needs": [
            "!remembered_earth"
          ]
        },
        {
          "text": "けれど、それ以上のことは、霧の向こうにあった。",
          "needs": [
            "!remembered_earth"
          ]
        },
        {
          "text": "この機械が何のためのものなのか、もう少しで思い出せそうなのに、最後の一枚が足りなかった。",
          "needs": [
            "remembered_earth",
            "!remembered_velt"
          ]
        }
      ],
      "move": "forest",
      "past": [
        "rose"
      ]
    },
    {
      "id": "f9a_final",
      "slot": "d9_2",
      "needs": [
        "genre:adventure"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_machine",
      "lines": [
        {
          "text": "懐から、ローズに預けられた黒い箱を取り出した。",
          "needs": [
            "got_box",
            "met:rose"
          ]
        },
        {
          "text": "側面の線と円と記号は、やはり、ただの模様にしか見えなかった。読めそうなのに、何かが足りなかった。",
          "needs": [
            "got_box",
            "!remembered_earth|!remembered_velt"
          ]
        },
        {
          "text": "側面にびっしりと刻まれた、線と円と記号。今なら、読めた。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "これは、初号機の不具合の原因と、それを直すための図だった。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "この黒い箱は、ただの通信機ではなかった。二つで一組の、初号機の足りない部品だったのだ。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt"
          ]
        },
        {
          "text": "前の僕は、忘れてしまう前に、それをローズに預けたのだ。自分が忘れても、ローズなら、必ず守ってくれると信じて。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose"
          ]
        },
        {
          "text": "その時、森の入り口から、ローズが雪を踏んで歩いてきた。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「……やっぱり、ここか。頭の奥で、誰かがうるせぇんだ」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "ローズは、懐から、もうひとつの黒い箱を取り出した。「こいつと、一組なんだろ」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "ローズは、喇叭を背負い直した。「……俺も乗るぜ。理由は知らねぇが、そこが俺の席だ」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose",
            "!gone:rose"
          ],
          "gives": [
            "joins:rose"
          ]
        },
        {
          "text": "二つ目の箱は、ローズと一緒に、もうどこにもなかった。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "gone:rose",
            "met:rose"
          ]
        },
        {
          "text": "「……君が考えて、僕が作る。だろう？」ヴェルトが、袖をまくった。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_velt",
            "met:rose",
            "!gone:rose",
            "!gone:velt",
            "met:velt"
          ]
        }
      ],
      "choice": {
        "options": [
          {
            "id": "upgrade",
            "label": "二つの黒い箱で、初号機を直す",
            "text": "僕は、二つの黒い箱を元に、初号機のバージョンアップを完了させた。",
            "needs": [
              "!war",
              "!gone:rose",
              "got_box",
              "remembered_earth",
              "remembered_velt"
            ],
            "true": true,
            "lines": [
              {
                "text": "僕が図を読み、ヴェルトが手を動かした。工具を咥えたヴェルトは、夢の中と同じ顔をしていた。",
                "needs": [
                  "!gone:velt",
                  "met:velt"
                ]
              },
              "二つの黒い箱を開き、細かな中身を、初号機の心臓部に組み込んだ。",
              {
                "text": "レイは工具を手渡し、ローズは、森の入り口で見張りを続けてくれた。",
                "needs": [
                  "!gone:rei",
                  "!gone:rose",
                  "met:rei",
                  "met:rose"
                ]
              },
              "初号機の小さな窓に、青い光が灯った。",
              {
                "text": "「……できたっ」ヴェルトが、工具を放り投げて、歌い出した。英雄の歌ではない、自分の歌を。",
                "needs": [
                  "!gone:velt",
                  "met:velt"
                ]
              }
            ]
          },
          {
            "id": "rewind",
            "label": "初号機を直し、開戦の前の朝へ戻る",
            "text": "僕は、二つの黒い箱で初号機を直し、開戦の布告が出る前の朝へ、針を戻した。",
            "needs": [
              "war",
              "!gone:rose",
              "got_box",
              "remembered_earth",
              "remembered_velt"
            ],
            "true": true,
            "resolves": [
              "war"
            ],
            "lines": [
              "白い光の中で、ヴェルトの歌が聞こえた。英雄の歌ではない、自分の歌だった。"
            ]
          },
          {
            "id": "go_on",
            "label": "直すのはあきらめ、旅を続ける",
            "text": "僕は、直すのをあきらめた。今の僕には、まだ何かが足りない。",
            "lines": [
              {
                "text": "「さあ、次の星だっ」ヴェルトの声は、いつもより、少しだけ小さかった。",
                "needs": [
                  "!gone:velt",
                  "met:velt"
                ]
              }
            ]
          }
        ],
        "final": true
      },
      "move": "forest",
      "past": [
        "rose"
      ]
    },
    {
      "id": "epi_velt_2",
      "pool": "epilogue",
      "char": "velt",
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "needs": [
        "own_song",
        "upgraded"
      ],
      "lines": [
        "ヴェルトは、扉を閉める前に、折れた羽根飾りを雪の上に挿して、「ありがとう」と言った。誰に言ったのかは、聞かなかった。"
      ],
      "order": 2
    },
    {
      "id": "f6a_boxdream",
      "slot": "d6_0",
      "needs": [
        "genre:adventure",
        "got_box"
      ],
      "gives": [
        "dream_box"
      ],
      "time": "morning",
      "lines": [
        "明け方、短い夢を見た。",
        "薄暗い部屋で、僕は机に向かっていた。",
        "机の上には、黒い箱が二つ。",
        "「二つで一組だ。いつか、離れていても話せるように」",
        "そう言って、僕は大きな手に、二つとも渡していた。",
        "「あぁ、ライダースや黒のハットがあれば完璧なんだが」",
        "そう言ってニヤリと笑った彼の顔は、はっきりと思い出せなかった。",
        "目が覚めて、枕元の黒い箱に触れた。箱は、ひとつしかなかった。"
      ]
    }
  ]
});
