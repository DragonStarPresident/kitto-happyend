// ルート（新システムの形式。旧 game/data/star_fantasy_romance.js から移し替え）
HAE.register({
  "extend": "fantasy",
  "nodes": [
    {
      "id": "romance3",
      "day": 3,
      "title": "恋愛ルート 三日目",
      "slots": [
        "d3_3",
        "d3_3_2",
        {
          "pool": "event"
        },
        "d3_4",
        "d3_4_2"
      ],
      "next": [
        {
          "to": "romance4"
        }
      ]
    },
    {
      "id": "romance4",
      "day": 4,
      "title": "恋愛ルート 四日目",
      "slots": [
        "d4_1",
        "d4_2",
        {
          "pool": "event"
        },
        {
          "pool": "normal"
        },
        "d4_3",
        "d4_3_2"
      ],
      "next": [
        {
          "to": "romance5"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "romance5",
      "day": 5,
      "title": "恋愛ルート 五日目",
      "slots": [
        "d5_1",
        "d5_2",
        {
          "pool": "normal"
        },
        {
          "pool": "event"
        },
        "d5_3",
        "d5_3_2"
      ],
      "next": [
        {
          "to": "romance6"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "romance6",
      "day": 6,
      "title": "恋愛ルート 六日目",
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
          "to": "romance7"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "romance7",
      "day": 7,
      "title": "恋愛ルート 七日目",
      "slots": [
        "d7_1",
        "d7_2",
        "d7_2_2",
        {
          "pool": "event"
        },
        "d7_3"
      ],
      "next": [
        {
          "to": "romance8"
        }
      ],
      "omenAt": 1
    },
    {
      "id": "romance8",
      "day": 8,
      "title": "恋愛ルート 八日目",
      "slots": [
        "d8_1",
        "d8_2",
        "d8_3",
        "d8_4"
      ],
      "next": [
        {
          "to": "romance9"
        }
      ]
    },
    {
      "id": "romance9",
      "day": 9,
      "title": "恋愛ルート 九日目",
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
      "id": "f3r_herbs",
      "slot": "d3_3",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_forest",
      "gives": [
        "s:f3r_herbs"
      ],
      "lines": [
        "森の中は、町よりも少しだけ暖かかった。風がないからだろう。",
        "レイは、雪の薄いところを選んでしゃがみ込み、手袋を外して、雪をそっと払った。",
        "青い草が、雪の下で、まっすぐに立っていた。",
        "「これはね、熱を下げる草。こっちは、眠れない人のための草」",
        "「似てるでしょ。でも、間違えると、眠れない人が熱を出すの」"
      ],
      "choice": {
        "options": [
          {
            "label": "教わりながら、一緒に摘む",
            "text": "僕は、教わりながら、一緒に草を摘んだ。",
            "effects": {
              "relation": {
                "rei": 6
              },
              "track": {
                "rei": -5
              }
            },
            "lines": [
              "三本目で、早くも間違えた。",
              "「ほらね」レイは、得意げに笑った。僕も笑った。"
            ]
          },
          {
            "label": "籠を持つ係に回る",
            "text": "僕は、籠を持つ係に回った。",
            "effects": {
              "relation": {
                "rei": 3
              },
              "track": {
                "sun": -3
              }
            },
            "lines": [
              "「ずるい」と言いながら、レイは籠に草を入れるたび、僕の顔を見上げた。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f3r_herbs_2",
      "slot": "d3_3_2",
      "needs": [
        "s:f3r_herbs",
        "genre:romance"
      ],
      "lines": [
        "籠がいっぱいになる頃、木々の向こうに、小さな小屋が見えた。",
        {
          "text": "一日目に、レイの足跡が途切れていた、あの小屋だった。",
          "needs": [
            "saw_hut",
            "met:rei",
            "!gone:rei"
          ]
        },
        "「私の家。森番のおじいさんが、使っていいって」",
        "小屋の中は、乾かした薬草の匂いでいっぱいだった。",
        "壁には、雪の下でも枯れない草の束が、いくつも吊るしてあった。",
        "レイは暖炉に火を入れて、薬草のお茶を淹れてくれた。苦かった。",
        "「苦いでしょ。でも、効くから」",
        {
          "text": "籠の取っ手を、レイはずっと握ったままだった。一日目に僕が籠のことを聞いた時と、同じ顔をしていた。",
          "needs": [
            "asked_basket",
            "met:rei",
            "!gone:rei"
          ]
        }
      ],
      "move": "forest"
    },
    {
      "id": "f3r_night",
      "slot": "d3_4",
      "needs": [
        "genre:romance"
      ],
      "time": "night",
      "bg": "rb_hut",
      "gives": [
        "s:f3r_night"
      ],
      "lines": [
        "日が暮れると、森は、町の太鼓の音さえ届かないほど静かになった。",
        "「今日は泊まっていきなよ。宿に戻っても、ヴェルトは遅いでしょ」"
      ],
      "choice": {
        "options": [
          {
            "label": "「じゃあ、お言葉に甘えて」",
            "text": "僕は「じゃあ、お言葉に甘えて」と言った。",
            "gives": [
              "slept_hut"
            ],
            "effects": {
              "relation": {
                "rei": 5
              }
            },
            "lines": [
              "レイは、毛布を二枚、暖炉の前に敷いた。間に、籠をひとつ置いた。",
              "「境界線ね」と言って、レイは笑った。"
            ]
          },
          {
            "label": "「町へ戻るよ。ローズにも会いたいし」",
            "text": "僕は「町へ戻るよ。ローズにも会いたいし」と言った。",
            "focus": "rose",
            "neglect": "rei",
            "lines": [
              "「……そっか。送ってく」",
              "森の出口まで、レイは何も話さなかった。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f3r_night_2",
      "slot": "d3_4_2",
      "needs": [
        "s:f3r_night",
        "genre:romance"
      ],
      "lines": [
        "今日はここまで。"
      ],
      "move": "forest"
    },
    {
      "id": "f4r_dream",
      "slot": "d4_1",
      "needs": [
        "genre:romance"
      ],
      "gives": [
        "dream_ring"
      ],
      "time": "morning",
      "lines": [
        "不思議な夢を見た。",
        "一面の草原だった。風が渡るたびに、草の先が白く光って、波のように揺れた。",
        "草原の先の小さな丘の上で、少女がひとり、こちらを振り返った。",
        "長い髪が、風にほどけていた。少女は何かを言って、はにかむように笑って、丘の向こうへ駆けていった。",
        "顔は、光に紛れて見えなかった。笑い声だけが、耳に残っていた。",
        {
          "text": "目が覚めると、暖炉の火が小さくなっていた。籠の境界線の向こうで、レイが眠っていた。",
          "needs": [
            "slept_hut",
            "met:rei",
            "!gone:rei"
          ]
        },
        "目が覚めても、あの丘を渡る風の匂いが、まだ胸の奥に残っていた。"
      ],
      "move": "forest"
    },
    {
      "id": "f4r_rose",
      "slot": "d4_2",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_town",
      "lines": [
        "昼前、薬草を届けに、レイと町へ下りた。",
        {
          "text": "町の門の前に、荷馬車が止まっていた。御者台で、ローズが手綱を握っていた。",
          "needs": [
            "velt_sang",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「よぉ。国境の砦まで、喇叭吹きを届けるって名目で、ちょっと行ってくる」",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "「止められるもんなら、止めてくる。お前らは、森にいろ」",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "それから、ローズは御者台の下から、片手でギリギリ持てるくらいの黒い箱を取り出して、僕の胸に押しつけた。",
          "needs": [
            "velt_sang",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「これを持ってろ。昔もらったんだ。大切なモノだから失くすなって、何度も言われたモノでな」",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "「砦に持ってって、なくすわけにはいかねぇ。……なんでか知らねぇが、お前に持たせとけって、頭の奥で誰かが言うんだ」",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "箱には細かい傷がたくさんあり、細い針金が飛び出ていた。側面には、細かい図形がびっしりと刻まれていた。",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "酒場の前で、ローズが喇叭を磨いていた。",
          "needs": [
            "velt_stayed",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「よぉ。森の暮らしはどうだ。……俺は、もうしばらく、この町の空気を見張っとく」",
          "needs": [
            "velt_stayed"
          ]
        },
        {
          "text": "それから、ローズは喇叭を置いて、腰の袋から、片手でギリギリ持てるくらいの黒い箱を取り出した。",
          "needs": [
            "velt_stayed",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「持ってけ。昔もらったんだ。大切なモノだから失くすなって、何度も言われたモノでな」",
          "needs": [
            "velt_stayed"
          ]
        },
        {
          "text": "「なんでか知らねぇが、お前に持たせとけって、頭の奥で誰かが言うんだ。……こういう空気の時は、特にな」",
          "needs": [
            "velt_stayed"
          ]
        },
        {
          "text": "箱には細かい傷がたくさんあり、細い針金が飛び出ていた。側面には、細かい図形がびっしりと刻まれていた。",
          "needs": [
            "velt_stayed"
          ]
        }
      ],
      "choice": {
        "options": [
          {
            "label": "「気をつけて。必ず戻ってきて」",
            "text": "僕は「気をつけて。必ず戻ってきて」と言った。",
            "needs": [
              "velt_sang"
            ],
            "gives": [
              "saw_rose_off",
              "rose_left",
              "got_box"
            ],
            "focus": "rose",
            "neglect": "sun",
            "lines": [
              "「誰に言ってやがる」ローズは笑って、手綱を鳴らした。",
              "荷馬車が見えなくなるまで、レイは僕の袖をつまんでいた。"
            ]
          },
          {
            "label": "「僕も、一緒に行こうか」",
            "text": "僕は「僕も、一緒に行こうか」と言いかけた。",
            "needs": [
              "velt_sang"
            ],
            "effects": {
              "relation": {
                "rei": -4,
                "rose": 4
              },
              "track": {
                "rei": 6
              }
            },
            "lines": [
              "言い終わる前に、レイが僕の袖を強く引いた。",
              "「来んな」ローズも、同時に言った。",
              "二人の声が重なって、少しだけ、おかしかった。"
            ],
            "gives": [
              "rose_left",
              "got_box"
            ]
          },
          {
            "label": "「無理しないでね」",
            "text": "僕は「無理しないでね」と言った。",
            "needs": [
              "velt_stayed"
            ],
            "focus": "rose",
            "neglect": "velt",
            "lines": [
              "「お前に言われたかねぇよ」ローズは、喇叭で僕の頭を軽く叩いた。"
            ],
            "gives": [
              "got_box"
            ]
          },
          {
            "label": "ヴェルトの居場所を聞く",
            "text": "僕は、ヴェルトの居場所を聞いた。",
            "needs": [
              "velt_stayed"
            ],
            "focus": "velt",
            "neglect": "rose",
            "lines": [
              "「北の山を見に行くって、ひとりで出てった。……お前に振られて、拗ねてたぞ」",
              "ローズは、意地悪く笑った。"
            ],
            "gives": [
              "got_box"
            ]
          }
        ]
      },
      "move": "town"
    },
    {
      "id": "f4r_ward",
      "slot": "d4_3",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_ward",
      "gives": [
        "s:f4r_ward"
      ],
      "lines": [
        "療養所は、町の外れの、古い修道院だった。",
        "長い廊下に、寝台がずらりと並んでいた。寝ているのは、若い男ばかりだった。",
        "腕のない人。目を包帯で巻いた人。どこも怪我をしていないのに、ずっと震えている人。",
        "「英霊になりそこねた人たち」レイが、小さな声で言った。",
        "ひとりの若者が、レイを見つけて、寝台から身を起こした。",
        "「レイさん、俺、いつ戻れますか。また、戦に行かないと」",
        "「まだ、だめ」レイは、若者の額に手を当てた。「熱が下がってから」",
        "若者の胸には、赤いリボンの記章が、寝間着の上から留めてあった。"
      ],
      "choice": {
        "options": [
          {
            "label": "若者に、故郷の話を聞く",
            "text": "僕は、若者の寝台の横に座って、故郷の話を聞いた。",
            "gives": [
              "met_patient"
            ],
            "effects": {
              "track": {
                "world": -4,
                "rei": -4
              }
            },
            "lines": [
              "若者は、北の山の麓の村の出だった。村では、春になると、川で魚を手づかみで捕るのだという。",
              "話している間だけ、若者の震えが止まっていた。",
              "「……戦に行く前は、漁師になるつもりだったんです」"
            ]
          },
          {
            "label": "レイの手伝いをする",
            "text": "僕は、レイの手伝いをして、薬草を煎じて回った。",
            "focus": "rei",
            "neglect": "world",
            "lines": [
              "レイは、寝台から寝台へ、休まずに歩き回っていた。",
              "夕方、ようやく座ったレイは、僕の肩にもたれて、少しだけ眠った。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f4r_ward_2",
      "slot": "d4_3_2",
      "needs": [
        "s:f4r_ward",
        "genre:romance"
      ],
      "lines": [
        "夜、森の小屋に戻った。",
        "暖炉の前で、レイは長いあいだ黙っていた。",
        "「……夜になると、みんな泣くの。昼間は、また戦に行きたいって言うのに」",
        "「戦に行かないと、自分が何のために生き残ったのか、わからなくなるんだって」",
        "暖炉の火が、ぱちんと鳴った。",
        "今日はここまで。"
      ],
      "move": "forest"
    },
    {
      "id": "f5r_dream",
      "slot": "d5_1",
      "needs": [
        "genre:romance"
      ],
      "time": "morning",
      "lines": [
        "燃える街の夢を見た。",
        "大勢の人が、同じ言葉を叫びながら、通りを埋め尽くしていた。",
        "叫んでいる人の顔は、みんな、自分が正しいと信じている顔だった。",
        "そして、隣で誰かが、僕の手を強く握っていた。"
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
            "label": "隣で眠るレイを起こさないよう、そっと外に出る",
            "text": "僕は、レイを起こさないよう、そっと小屋の外に出た。",
            "effects": {
              "track": {
                "sun": -4
              },
              "relation": {
                "rei": 2
              }
            },
            "lines": [
              "雪の森の冷たい空気を吸うと、夢の輪郭は、白い息と一緒に消えていった。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f5r_book",
      "slot": "d5_2",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_hut",
      "lines": [
        "朝、レイが、使い込まれた帳面を広げていた。",
        "薬草帳だという。どの草が、どこに生えて、何に効くのか。小さな字で、びっしりと書き込まれていた。",
        "ページの端には、草の絵が描かれていた。上手ではないが、丁寧な絵だった。",
        "ところどころに、レイのものではない字で、短い書き足しがあった。",
        "「この草は苦い。サンは飲まない」",
        "「それね、私が書いたんじゃないの。いつの間にか、書いてあったの。……なんで君の名前なんだろうね」"
      ],
      "choice": {
        "options": [
          {
            "label": "「その帳面、少し見せてくれないか」",
            "text": "僕は「その帳面、少し見せてくれないか」と頼んだ。",
            "gives": [
              "read_herbbook"
            ],
            "effects": {
              "relation": {
                "rei": 4
              }
            },
            "lines": [
              "レイは、少しだけ迷ってから、帳面を僕の手に置いた。",
              "書き足しの字を眺めていると、なぜか、自分の字を読んでいるような気がした。",
              "「苦いのは、本当に嫌いなんだ」と言うと、レイは、なぜか少し泣きそうな顔で笑った。"
            ]
          },
          {
            "label": "「きれいな絵だね」と、帳面を返す",
            "text": "僕は「きれいな絵だね」と言って、帳面を返した。",
            "effects": {
              "relation": {
                "rei": 5
              },
              "track": {
                "rei": -4
              }
            },
            "lines": [
              "「上手じゃないでしょ」レイは照れくさそうに、帳面を胸に抱えた。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f5r_night",
      "slot": "d5_3",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "evening",
        "night"
      ],
      "bg": "rb_hut",
      "gives": [
        "s:f5r_night"
      ],
      "lines": [
        "夕方、森の外れで薪を拾っていると、街道を、伝令の早馬が駆けていくのが見えた。",
        {
          "text": "早馬は、南の方角へ、雪を蹴立てて走っていった。",
          "needs": [
            "velt_sang"
          ]
        },
        {
          "text": "早馬は、町の門の前で止まって、何かの布告を読み上げていた。森の外れからでは、遠くて聞き取れなかった。",
          "needs": [
            "velt_stayed"
          ]
        },
        "「……もう、町には近づかない方がいいかもね」レイが言った。"
      ],
      "choice": {
        "options": [
          {
            "label": "「レイが行くところに、僕も行く」",
            "text": "僕は「レイが行くところに、僕も行く」と言った。",
            "focus": "rei",
            "neglect": "velt",
            "lines": [
              "「……ずるい言い方」",
              "レイは、外套の襟に顔をうずめた。"
            ]
          },
          {
            "label": "「町の様子を、見ておかないと」",
            "text": "僕は「町の様子を、見ておかないと」と言った。",
            "focus": "world",
            "neglect": "rei",
            "lines": [
              "レイは、何も言わずに頷いた。手袋をはめた指先が、少しだけ震えていた。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f5r_night_2",
      "slot": "d5_3_2",
      "needs": [
        "s:f5r_night",
        "genre:romance"
      ],
      "lines": [
        "今日はここまで。"
      ],
      "move": "forest"
    },
    {
      "id": "f6r_morning",
      "slot": "d6_1",
      "needs": [
        "genre:romance"
      ],
      "time": "morning",
      "bg": "unrest",
      "lines": [
        "朝、療養所に、兵士たちが来た。",
        "「歩ける者は、全員、明日の朝、国境へ発つ。王の命令だ」",
        "寝台の若者たちが、身を起こした。歓声を上げた者もいた。黙って毛布を握りしめた者もいた。",
        {
          "text": "四日目に故郷の話をしてくれた若者は、黙って毛布を握りしめていた方だった。",
          "needs": [
            "met_patient"
          ]
        },
        "レイが、兵士の前に立った。",
        "「まだ、熱がある人もいます。戦える体じゃありません」",
        "「熱があっても、歌は歌える。英霊は、熱など気にしない」",
        "兵士は、レイの肩を押しのけて、出ていった。"
      ],
      "move": "town"
    },
    {
      "id": "f6r_tp2",
      "slot": "d6_2",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_ward",
      "lines": [
        "廊下で、レイが、壁にもたれてしゃがみ込んでいた。",
        "「……あの人たち、また英霊になりに行くんだ」",
        "「せっかく、生き残ったのに」",
        "レイは、顔を上げなかった。",
        "僕は、レイの隣にしゃがんだ。",
        "このまま見送るのか。それとも。"
      ],
      "choice": {
        "options": [
          {
            "label": "「森へ匿おう。今夜のうちに」",
            "text": "僕は「森へ匿おう。今夜のうちに」と言った。",
            "gives": [
              "hid_patients",
              "in_forest"
            ],
            "effects": {
              "track": {
                "rei": -18,
                "world": -10,
                "sun": 8
              },
              "relation": {
                "rei": 10
              }
            },
            "lines": [
              "レイが、顔を上げた。",
              "その夜、行きたくないと言った若者たちを、ひとりずつ、森の小屋へ連れ出した。",
              "雪の上の足跡は、レイが箒で消して回った。",
              {
                "text": "故郷の話をしてくれた若者が、小屋の暖炉の前で、ようやく震えを止めた。",
                "needs": [
                  "met_patient"
                ]
              },
              "小屋は、ぎゅうぎゅうになった。誰も、文句を言わなかった。"
            ]
          },
          {
            "label": "「二人で、森の奥へ逃げよう」",
            "text": "僕は「二人で、森の奥へ逃げよう」と言った。",
            "gives": [
              "fled_two",
              "in_forest"
            ],
            "effects": {
              "track": {
                "rei": 10,
                "sun": -6,
                "world": 6
              },
              "relation": {
                "rei": 4
              }
            },
            "lines": [
              "レイは、長いあいだ黙っていた。",
              "「……うん。そうだね。私たちには、どうにもできないもんね」",
              "その声は、自分に言い聞かせているようだった。",
              "その夜、森の小屋から、さらに奥の、猟師の古い小屋へ移った。",
              "療養所の方角を、レイは一度も振り返らなかった。振り返らないように、していた。"
            ]
          },
          {
            "label": "「町へ行って、命令を取り消させる」",
            "text": "僕は「町へ行って、命令を取り消させる」と立ち上がった。",
            "gives": [
              "went_town"
            ],
            "effects": {
              "track": {
                "sun": 10,
                "rei": 12,
                "world": -6
              },
              "relation": {
                "rei": -4
              }
            },
            "lines": [
              "役所の前で、命令を取り消してほしいと叫んだ。",
              "臆病者、と石が飛んできた。額が切れた。",
              "命令は、取り消されなかった。",
              "夜、森に戻ると、小屋の前で、レイが泣きそうな顔で待っていた。",
              "「……ばか。君が英霊になってどうするの」"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f6r_night",
      "slot": "d6_3",
      "needs": [
        "genre:romance"
      ],
      "time": "night",
      "bg": "rb_hut",
      "lines": [
        {
          "text": "夜更け、暖炉の前で、若者のひとりが小さな声で歌い始めた。英雄の歌ではない、北の山の子守唄だった。",
          "needs": [
            "hid_patients"
          ]
        },
        {
          "text": "猟師の小屋は、ひどく寒かった。レイと背中合わせに、毛布にくるまって眠った。",
          "needs": [
            "fled_two",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "額の傷に、レイが苦い薬草を貼ってくれた。しみた。",
          "needs": [
            "went_town",
            "met:rei",
            "!gone:rei"
          ]
        },
        "今日はここまで。"
      ],
      "move": "forest"
    },
    {
      "id": "f7r_dream",
      "slot": "d7_1",
      "needs": [
        "genre:romance"
      ],
      "time": "morning",
      "lines": [
        "また、あの少女の夢を見た。",
        {
          "text": "四日目に見た夢の、続きだった。",
          "needs": [
            "dream_ring"
          ]
        },
        "丘の上で、少女が振り返った。今度は、顔が見えた。",
        "レイだった。今よりずっと小さな、レイだった。",
        "夢は、そこから先へ流れていった。草原は小さな部屋になり、少女は大人になって、窓の光の中で、左手を僕に差し出していた。",
        "僕は、その細い指に、銀色の輪を通そうとしていた。手が震えて、なかなか通らなかった。",
        "「緊張しすぎ」と、レイが笑った。",
        "目が覚めると、レイが、暖炉の前で、薬草を刻んでいた。",
        "左手の薬指に、細い跡があった。何かを長いあいだ嵌めていて、外したような跡だった。"
      ],
      "move": "forest"
    },
    {
      "id": "f7r_confess",
      "slot": "d7_2",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_forest",
      "gives": [
        "s:f7r_confess"
      ],
      "lines": [
        "昼、二人で、森の中を歩いた。",
        "雪の下で、青い草が、今日もまっすぐに立っていた。",
        "レイが、ふいに立ち止まった。",
        "「ねぇ、サン。もし、全部思い出したら、どうする？」"
      ],
      "choice": {
        "options": [
          {
            "label": "「レイ、僕たちは、前にも……」",
            "text": "僕は「レイ、僕たちは、前にも……」と言いかけた。",
            "when": {
              "relation": {
                "rei": {
                  "gte": 25
                }
              }
            },
            "gives": [
              "remembered_rei"
            ],
            "effects": {
              "relation": {
                "rei": 8
              },
              "track": {
                "rei": -10
              }
            },
            "lines": [
              "レイの肩が、小さく跳ねた。",
              "それから、レイは、雪の上にしゃがみ込んで、顔を両手で覆った。",
              "「……夫婦だったの。私たち」",
              "「小さい頃から、ずっと一緒だった。旅に出る前に、地球で。二人で暮らしてた部屋で、君が、指輪を嵌めてくれた」",
              "「でも、旅の途中で、君は何度も忘れちゃうから。そのたびに、初めましてって言われるのが、つらくて」",
              "「だから、指輪は外して、言わないことにしたの。……一日目、あんな顔しちゃって、ごめんね」",
              "夢の中の笑い声と、目の前のレイの泣き声が、ひとつに重なった。",
              "思い出した。全部ではなかった。でも、この人を、僕は愛していた。今も。"
            ]
          },
          {
            "label": "「レイ、僕たちは、前にも……」",
            "text": "僕は「レイ、僕たちは、前にも……」と言いかけた。",
            "when": {
              "relation": {
                "rei": {
                  "lt": 25
                }
              }
            },
            "effects": {
              "relation": {
                "rei": 3
              },
              "track": {
                "rei": 4
              }
            },
            "lines": [
              "レイは、少しだけ目を伏せた。",
              "「……なんでもない。今のは、聞かなかったことにして」",
              "レイは、先に歩き出した。その背中に、それ以上は聞けなかった。"
            ]
          },
          {
            "label": "「思い出しても、今のままでいたい」",
            "text": "僕は「思い出しても、今のままでいたい」と言った。",
            "effects": {
              "relation": {
                "rei": 5
              },
              "track": {
                "rei": -6
              }
            },
            "lines": [
              "レイは、少し驚いた顔をして、それから、泣きそうな顔で笑った。",
              "「……そういうところ、本当に変わらない」"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f7r_confess_2",
      "slot": "d7_2_2",
      "needs": [
        "s:f7r_confess",
        "genre:romance",
        "!gone:rei"
      ],
      "lines": [],
      "choice": {
        "options": [
          {
            "label": "旅をやめて、この星でレイと生きる",
            "text": "僕は決意した。旅をやめる。この森で、レイと二人で生きていく。",
            "gives": [
              "resolve_stay"
            ],
            "effects": {
              "relation": {
                "rei": 5
              },
              "track": {
                "velt": 8,
                "rose": 8
              }
            }
          },
          {
            "label": "レイと一緒に、地球へ帰る道を探す",
            "text": "僕は決意した。レイと一緒に、帰る道を探す。忘れずに済む道を。",
            "effects": {
              "track": {
                "sun": 2
              }
            }
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f7r_night",
      "slot": "d7_3",
      "needs": [
        "genre:romance"
      ],
      "time": "night",
      "bg": "rb_hut",
      "lines": [
        {
          "text": "夜、レイは、小さな布の袋から、銀色の輪を取り出して、左手の薬指に嵌めた。",
          "needs": [
            "remembered_rei",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "「やっぱり、緊張しすぎ」レイは、夢の中と同じ声で笑った。",
          "needs": [
            "remembered_rei",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "夜、暖炉の火を見ながら、レイは何かを言いかけて、やめた。今日、三度目だった。",
          "needs": [
            "!remembered_rei",
            "met:rei",
            "!gone:rei"
          ]
        },
        "今日はここまで。"
      ],
      "move": "forest"
    },
    {
      "id": "f8r_morning",
      "slot": "d8_1",
      "needs": [
        "genre:romance"
      ],
      "time": "morning",
      "bg": "rb_forest",
      "lines": [
        "朝、森の外れの街道から、太鼓の音が聞こえてきた。",
        {
          "text": "「出征の列だ」小屋の若者が、窓の外を見て言った。顔が、真っ白だった。",
          "needs": [
            "hid_patients"
          ]
        },
        {
          "text": "「出征の列……」レイが、窓の外を見て言った。",
          "needs": [
            "!hid_patients",
            "met:rei",
            "!gone:rei"
          ]
        },
        "僕とレイは、街道を見下ろす丘の上の、木の陰に身を潜めた。"
      ],
      "move": "forest"
    },
    {
      "id": "f8r_column",
      "slot": "d8_2",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "morning",
        "day"
      ],
      "bg": "rb_road",
      "lines": [
        "赤い記章の列が、雪の街道を、南へ、南へと続いていた。",
        {
          "text": "列の先頭で、誰かが英雄の歌を歌っていた。ヴェルトの歌だった。",
          "needs": [
            "velt_sang",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "列は、太鼓に合わせて、黙々と歩いていた。歌はなかった。それが、かえって不気味だった。",
          "needs": [
            "velt_stayed"
          ]
        },
        "沿道の人々が、手を振り、花を投げ、拳を突き上げていた。",
        "「英霊の誇り高き散り様を見よ！」",
        "「信念は我らにあり！！」",
        {
          "text": "列の中に、療養所で見た顔がいくつもあった。熱で赤い頬のまま、歌っていた。",
          "needs": [
            "!hid_patients"
          ]
        }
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
              "自分で考えることをやめた人たちは、自分より正しそうな誰かの声に、どこまでもついていった。",
              "誰もが自分を正しいと信じているうちに、煙は国から国へと広がっていった。",
              "やがて煙は、僕たちの暮らす街にも届いた。",
              "そうして、僕たちの生まれた場所は……地球は、地獄になってしまったのだ。",
              "夢の中で、僕の手を強く握っていたのは、レイだった。",
              "あの燃える街から、二人で逃げたのだ。逃げて、それから、逃げるのをやめて、旅に出たのだ。",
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
            "label": "レイの手を引いて、森の奥へ戻る",
            "text": "僕は、レイの手を引いて、森の奥へ戻った。見ていたくなかった。",
            "focus": "rei",
            "neglect": "sun",
            "lines": [
              "太鼓の音が、背中で少しずつ小さくなっていった。",
              "レイの手は、少しだけ冷たかった。"
            ]
          }
        ]
      },
      "move": "forest"
    },
    {
      "id": "f8r_after",
      "slot": "d8_3",
      "needs": [
        "genre:romance"
      ],
      "time": [
        "day",
        "evening"
      ],
      "bg": "rb_hut",
      "lines": [
        {
          "text": "小屋に戻ると、匿っていた若者たちが、暖炉の前で、黙って身を寄せ合っていた。",
          "needs": [
            "hid_patients"
          ]
        },
        {
          "text": "「……行かなくて、よかったのかな」ひとりが言った。誰も、答えなかった。",
          "needs": [
            "hid_patients"
          ]
        },
        {
          "text": "レイが、その若者の手を握った。「よかったんだよ。生きてるんだから」",
          "needs": [
            "hid_patients",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "小屋に戻ると、レイは、外套も脱がずに、暖炉の前に座り込んだ。",
          "needs": [
            "!hid_patients",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "「……あの人たちの中から、何人、英霊になるんだろう」",
          "needs": [
            "!hid_patients"
          ]
        },
        {
          "text": "夕方、白い息を吐きながら、ヴェルトが小屋の扉を叩いた。",
          "needs": [
            "!gone:velt",
            "met:velt"
          ]
        },
        {
          "text": "「やぁ、ここだと思ったっ。……森の奥の、あの白い箱。なんだか、呼ばれてる気がするんだ」",
          "needs": [
            "!gone:velt",
            "met:velt"
          ]
        },
        {
          "text": "ヴェルトは、それだけ言うと、暖炉にあたって、珍しく何も歌わなかった。",
          "needs": [
            "!gone:velt",
            "met:velt"
          ]
        }
      ],
      "move": "forest"
    },
    {
      "id": "f8r_night",
      "slot": "d8_4",
      "needs": [
        "genre:romance"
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
          "text": "きっと大丈夫。全部思い出して、二人で帰る道は見つかる。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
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
      "id": "f9r_machine",
      "slot": "d9_1",
      "needs": [
        "genre:romance"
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
          "text": "朝、レイに手を引かれて、一日目に目を覚ました森の奥へ向かった。",
          "needs": [
            "!gone:rei",
            "met:rei"
          ]
        },
        {
          "text": "朝、ひとりで、一日目に目を覚ました森の奥へ向かった。レイの籠を、腕に下げて。",
          "needs": [
            "gone:rei",
            "met:rei"
          ]
        },
        "木々の間に、あの白くて大きな箱が立っていた。",
        {
          "text": "一日目、近づこうとして、なぜか足が止まった、あの箱だった。",
          "needs": [
            "neared_cupboard"
          ]
        },
        {
          "text": "箱の前に、ヴェルトがいた。",
          "needs": [
            "!gone:velt",
            "met:velt"
          ]
        },
        {
          "text": "少し離れた切り株に、ローズが腰を下ろして、喇叭を磨いていた。",
          "needs": [
            "!gone:rose",
            "met:rose"
          ]
        },
        {
          "text": "「よぉ。……砦の方は、どうにかなりそうだ。ちっとばかし、無茶したけどな」",
          "needs": [
            "!gone:rose",
            "!war",
            "velt_sang",
            "met:rose"
          ]
        },
        {
          "text": "「止めらんなかった。……すまねぇ」ローズは、喇叭から目を上げなかった。",
          "needs": [
            "!gone:rose",
            "war",
            "met:rose"
          ]
        },
        "古い戸棚だと思っていた、白い箱。近くで見ると、それは大きな冷蔵庫のような機械だった。",
        "雪を払うと、白い扉に、小さな窓がひとつ。側面からは、太い管が何本も伸びていた。",
        "機械の側面に、手のひらを当てた。",
        {
          "text": "そうだった。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "この旅は、いわば時間旅行なのだ。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "時間とは、高度知的生命体である僕らのような人間によって定義される。場所も同様に。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "つまり時間と場所は、人間が観測していない場合、存在しないことになる。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "これを元に提唱された大規模タイムトラベル理論。そしてそれからたった一年で開発されたのが、タイムマシン初号機だ。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "僕が考え、ヴェルトと協力して作ったのだ。",
          "needs": [
            "remembered_earth",
            "remembered_rei",
            "met:velt",
            "!gone:velt"
          ]
        },
        {
          "text": "地獄と化した地球の、あまりに細い逆転の道を求めて、",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "広大な宇宙の広大な時間軸において、人間が存在する場所と時間を、ランダムに飛び回っていたのだ。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "詰まるところ、この初号機が不完全ゆえに、記憶を失ってしまうのだろう。",
          "needs": [
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "そして、レイは、そのたびに、僕に初めましてと言われてきたのだ。",
          "needs": [
            "remembered_earth",
            "remembered_rei",
            "met:rei",
            "!gone:rei"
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
            "!remembered_rei"
          ]
        }
      ],
      "move": "forest"
    },
    {
      "id": "f9r_final",
      "slot": "d9_2",
      "needs": [
        "genre:romance"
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
            "!remembered_earth|!remembered_rei"
          ]
        },
        {
          "text": "側面にびっしりと刻まれた、線と円と記号。今なら、読めた。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "これは、初号機の不具合の原因と、それを直すための図だった。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "この黒い箱は、ただの通信機ではなかった。二つで一組の、初号機の足りない部品だったのだ。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei"
          ]
        },
        {
          "text": "前の僕は、忘れてしまう前に、それをローズに預けたのだ。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei",
            "met:rose"
          ]
        },
        {
          "text": "切り株のローズが、喇叭を置いて、懐から、もうひとつの黒い箱を取り出した。",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "「こいつと、一組なんだろ。……なんでか、ずっとそんな気がしてたんだ」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei",
            "met:rose",
            "!gone:rose"
          ]
        },
        {
          "text": "ローズは、喇叭を背負い直した。「……俺も乗るぜ。理由は知らねぇが、そこが俺の席だ」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei",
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
            "remembered_rei",
            "gone:rose",
            "met:rose"
          ]
        },
        {
          "text": "「……君の字だね」レイが、箱の図形を覗き込んで言った。「薬草帳の書き足しと、同じ字」",
          "needs": [
            "got_box",
            "remembered_earth",
            "remembered_rei",
            "read_herbbook",
            "met:rei",
            "!gone:rei"
          ]
        },
        {
          "text": "夕方まで、僕たちは、白い機械の前で過ごした。",
          "needs": [
            "!gone:rei",
            "met:rei"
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
              "remembered_rei"
            ],
            "true": true,
            "lines": [
              {
                "text": "僕が図を読み、ヴェルトが手を動かした。",
                "needs": [
                  "!gone:velt",
                  "met:velt"
                ]
              },
              {
                "text": "レイは工具を手渡し、ローズは、森の入り口で見張りを続けてくれた。",
                "needs": [
                  "!gone:rose",
                  "met:rei",
                  "!gone:rei",
                  "met:rose"
                ]
              },
              "二つの黒い箱を開き、細かな中身を、初号機の心臓部に組み込んだ。",
              "初号機の小さな窓に、青い光が灯った。",
              "最後のねじを締めた時、レイが後ろから、そっと僕の背中に額を当てた。銀色の輪が、背中で小さく冷たかった。"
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
              "remembered_rei"
            ],
            "true": true,
            "resolves": [
              "war"
            ],
            "lines": [
              "南の空の煙が、白い光の中で、少しずつ薄くなっていった。",
              "今度は、二人で逃げるだけじゃない。"
            ]
          },
          {
            "id": "stay",
            "label": "旅をやめて、この森にレイと残る",
            "text": "僕は、白い扉を閉めて、レイの手を取った。この森に残ろう。",
            "needs": [
              "!gone:rei",
              "resolve_stay"
            ],
            "lines": [
              "レイは、泣きながら笑った。",
              "それが正しいのかどうか、僕にはわからなかった。"
            ]
          },
          {
            "id": "go_on",
            "label": "直すのはあきらめ、旅を続ける",
            "text": "僕は、直すのをあきらめた。今の僕には、まだ何かが足りない。",
            "lines": [
              {
                "text": "「また、次の星で」レイの声が、少しだけ震えていた。",
                "needs": [
                  "!gone:rei",
                  "met:rei"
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
      "id": "fe_end_stay_bad",
      "pool": "ending",
      "weight": 1000,
      "when": {
        "tier": "bad",
        "decision": "stay"
      },
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "lines": [
        {
          "epilogue": true
        },
        "白い機械は、雪の森に置いたままにした。",
        "失ったものの数を数えないようにして、僕たちは、この星で暮らしていく。",
        "南の空の煙は、明日も上がっているのだろう。",
        {
          "end": true
        }
      ]
    },
    {
      "id": "fe_end_stay",
      "pool": "ending",
      "weight": 1000,
      "when": {
        "tier": "bitter",
        "decision": "stay"
      },
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "lines": [
        {
          "epilogue": true
        },
        "白い機械は、雪の森に置いたままにした。",
        "春になれば、雪の下の青い草も、緑に変わるのだろう。",
        "地球のことも、旅のことも、いつか全部忘れてしまうのかもしれない。",
        "それでも、隣にレイがいる。今は、それでいいと思うことにした。",
        {
          "end": true
        }
      ]
    },
    {
      "id": "epi_rei_1",
      "pool": "epilogue",
      "char": "rei",
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "when": {
        "decision": "stay"
      },
      "lines": [
        "僕とレイは、森の小屋で、二人で暮らし始めた。胸に記章はなかった。それでいいと思った。"
      ],
      "order": 1
    },
    {
      "id": "epi_velt_1",
      "pool": "epilogue",
      "char": "velt",
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "needs": [
        "!gone:velt"
      ],
      "when": {
        "decision": "stay"
      },
      "lines": [
        "ヴェルトは「じゃあ、僕は次の星へっ」といつものように笑って、ひとりで白い扉を閉めた。"
      ],
      "order": 1
    },
    {
      "id": "epi_rose_2",
      "pool": "epilogue",
      "char": "rose",
      "past": [
        "rei",
        "velt",
        "rose"
      ],
      "needs": [
        "!gone:rose"
      ],
      "when": {
        "decision": "stay"
      },
      "lines": [
        "ローズは、扉の前で、あの寂しい旋律を一節だけ吹いて、「達者でな」と言った。"
      ],
      "order": 2
    },
    {
      "id": "f6r_boxdream",
      "slot": "d6_0",
      "needs": [
        "genre:romance",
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
