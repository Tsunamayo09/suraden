// 占星術最適化ツール用データ定義
window.ASTROLOGY_DATA = (function () {
    // ===== 1. スライム一覧（最新87体） =====
    const SLIMES = [
        { id: "ark", name: "アーク", rank: "A", place: "森" },
        { id: "serphine", name: "セルフィン", rank: "S", place: "村" },
        { id: "astrie", name: "アストリエ", rank: "S", place: "空" },
        { id: "kobalos", name: "コバロス", rank: "SS", place: "村" },
        { id: "crobie", name: "クロービー", rank: "SS", place: "魔王城" },
        { id: "melissa", name: "メリッサ", rank: "SS", place: "森" },
        { id: "deva", name: "デバ", rank: "SS", place: "空" },
        { id: "osteon", name: "オステオン", rank: "SS", place: "魔王城" },
        { id: "ornis", name: "オルニス", rank: "S", place: "村" },
        { id: "ghost", name: "ゴースト", rank: "SS", place: "空" },
        { id: "amber", name: "アンバー", rank: "S", place: "魔王城" },
        { id: "mecha", name: "メカ", rank: "SS", place: "森" },
        { id: "santa", name: "サンタ", rank: "S", place: "空" },
        { id: "penguin", name: "ペンギン", rank: "SS", place: "村" },
        { id: "ignis", name: "イグニス", rank: "SS", place: "空" },
        { id: "hero", name: "ヒーロー", rank: "SS", place: "魔王城" },
        { id: "bunny", name: "バニー", rank: "SS", place: "空" },
        { id: "farmer", name: "農民", rank: "S", place: "森" },
        { id: "miner", name: "鉱夫", rank: "SS", place: "魔王城" },
        { id: "newbie", name: "ニュービー", rank: "F", place: "村" },
        { id: "gent", name: "紳士", rank: "SS", place: "村" },
        { id: "swallow", name: "ツバメ", rank: "SS", place: "森" },
        { id: "poseidon", name: "ポセイドン", rank: "SS", place: "魔王城" },
        { id: "lovecat", name: "ラブニャン", rank: "S", place: "森" },
        { id: "ichi", name: "イチ", rank: "A", place: "魔王城" },
        { id: "labov", name: "ラボフ", rank: "SS", place: "村" },
        { id: "moonrabbit", name: "月ウサギ", rank: "SS", place: "空" },
        { id: "zombiestein", name: "ゾンビスタイン", rank: "SS", place: "魔王城" },
        { id: "ali", name: "アリ", rank: "SS", place: "魔王城" },
        { id: "rudolph4", name: "ルドルフ4世", rank: "SS", place: "空" },
        { id: "cetus", name: "ケトス", rank: "S", place: "村" },
        { id: "drago", name: "ドラゴ", rank: "S", place: "空" },
        { id: "tao", name: "タオ", rank: "SS", place: "空" },
        { id: "harvestking", name: "豊作の王", rank: "SS", place: "村" },
        { id: "robin", name: "ロビン", rank: "SS", place: "森" },
        { id: "magpie", name: "カササギ", rank: "S", place: "空" },
        { id: "ogre", name: "オオガ", rank: "SS", place: "森" },
        { id: "berka", name: "ベルカ", rank: "S", place: "森" },
        { id: "tinman", name: "ブリキの木こり", rank: "SS", place: "魔王城" },
        { id: "kero", name: "ケロ", rank: "SS", place: "森" },
        { id: "oyaji", name: "オヤジ", rank: "F", place: "村" },
        { id: "gordon", name: "ゴードン", rank: "SS", place: "村" },
        { id: "saber", name: "セイバー", rank: "SS", place: "空" },
        { id: "meloni", name: "メロニ", rank: "SS", place: "森" },
        { id: "dokkaebi", name: "トッケビ", rank: "SS", place: "村" },
        { id: "mole", name: "モール", rank: "SS", place: "魔王城" },
        { id: "boro", name: "ボロちゃん", rank: "S", place: "魔王城" },
        { id: "turky", name: "ターキ", rank: "SS", place: "森" },
        { id: "gretzky", name: "グレツキー", rank: "SS", place: "村" },
        { id: "blini", name: "プリニ", rank: "S", place: "村" },
        { id: "leonidas", name: "レオニダス", rank: "SSS", place: "魔王城" },
        { id: "kutan", name: "クタン", rank: "SSS", place: "空" },
        { id: "ramses", name: "ラムセス", rank: "SSS", place: "村" },
        { id: "viper", name: "ヴァイパー", rank: "SS", place: "森" },
        { id: "uni", name: "ユニ", rank: "SS", place: "魔王城" },
        { id: "kuronyan", name: "クロニャン", rank: "SS", place: "森" },
        { id: "kapo", name: "カポ", rank: "SS", place: "村" },
        { id: "zeron", name: "ゼロン", rank: "SS", place: "空" },
        { id: "slugger", name: "スラッガー", rank: "A", place: "村" },
        { id: "shine", name: "シャイン", rank: "SS", place: "空" },
        { id: "scar", name: "スカー", rank: "SS", place: "村" },
        { id: "ducky", name: "ダッキー", rank: "SS", place: "魔王城" },
        { id: "mama", name: "ママ", rank: "S", place: "森" },
        { id: "papa", name: "パパ", rank: "S", place: "森" },
        { id: "mori", name: "モリー", rank: "SS", place: "空" },
        { id: "vlad", name: "ヴラド", rank: "SS", place: "魔王城" },
        { id: "kasim", name: "カシム", rank: "SS", place: "空" },
        { id: "ginger", name: "ジンジェル", rank: "SS", place: "村" },
        { id: "sekito", name: "赤兎", rank: "SS", place: "魔王城" },
        { id: "graphy", name: "グラフィ", rank: "SS", place: "村" },
        { id: "sakura", name: "サクラ", rank: "SS", place: "森" },
        { id: "scarlet", name: "スカーレット", rank: "SS", place: "魔王城" },
        { id: "goku", name: "悟空", rank: "SS", place: "空" },
        { id: "leon", name: "レオン", rank: "S", place: "村" },
        { id: "yeti", name: "イエティ", rank: "S", place: "魔王城" },
        { id: "pizzaboy", name: "ピザボーイ", rank: "S", place: "村" },
        { id: "tentou", name: "天桃", rank: "A", place: "空" },
        { id: "sharky", name: "シャーキー", rank: "SS", place: "森" },
        { id: "medusa", name: "メデューサ", rank: "SS", place: "魔王城" },
        { id: "paladin", name: "パラディン", rank: "SS", place: "空" },
        { id: "zeus", name: "ゼウス", rank: "SSS", place: "空" },
        { id: "hades", name: "ハデス", rank: "SSS", place: "魔王城" },
        { id: "chieftain", name: "族長", rank: "SS", place: "森" },
        { id: "joker", name: "ジョーカー", rank: "SS", place: "魔王城" },
        { id: "caffeine", name: "カフェイン", rank: "SS", place: "村" },
        { id: "pierrot", name: "ピエロ", rank: "S", place: "魔王城" },
        { id: "poraim", name: "ポライム", rank: "SS", place: "森" }
    ];

    const AF_ASCENSION_TABLE = [100, 125, 150, 170, 200, 220, 250, 270, 300, 320, 330];

    // ===== 2. スキル一覧（全28個） =====
    const SKILLS = [
        { id: "sk_orb", name: "魔法の球体", rarity: "コモン" },
        { id: "sk_coin", name: "コインミサイル", rarity: "コモン" },
        { id: "sk_press", name: "スライムプレス", rarity: "コモン" },
        { id: "sk_rage", name: "憤怒", rarity: "アンコモン" },
        { id: "sk_egg", name: "エッグスロー", rarity: "アンコモン" },
        { id: "sk_thunder", name: "雷", rarity: "アンコモン" },
        { id: "sk_reaper", name: "死神", rarity: "レア" },
        { id: "sk_hydra", name: "ヒドラ召喚", rarity: "レア" },
        { id: "sk_goblin", name: "ゴブリン突撃隊", rarity: "レア" },
        { id: "sk_meteor", name: "メテオ", rarity: "エピック" },
        { id: "sk_bat", name: "爆弾コウモリ", rarity: "エピック" },
        { id: "sk_bombslime", name: "爆弾スライム", rarity: "エピック" },
        { id: "sk_ignite", name: "発火", rarity: "レジェンダリー" },
        { id: "sk_evil", name: "悪霊召喚", rarity: "レジェンダリー" },
        { id: "sk_intimidate", name: "威嚇", rarity: "レジェンダリー" },
        { id: "sk_birdatk", name: "バードアタック", rarity: "神話" },
        { id: "sk_blizzard", name: "雪嵐", rarity: "神話" },
        { id: "sk_darkcloud", name: "黒雲", rarity: "神話" },
        { id: "sk_comet", name: "輝く彗星", rarity: "超越" },
        { id: "sk_demonlord", name: "魔王降臨", rarity: "超越" },
        { id: "sk_herobuster", name: "勇士破壊者", rarity: "超越" },
        { id: "sk_onibi", name: "鬼火", rarity: "超越" },
        { id: "sk_whale", name: "クジラの踊り", rarity: "超越" },
        { id: "sk_evilcraft", name: "邪悪な技巧", rarity: "古代" },
        { id: "sk_viscosity", name: "粘性アップ", rarity: "古代" },
        { id: "sk_smash", name: "強打", rarity: "古代" },
        { id: "sk_undeadking", name: "アンデッドの王", rarity: "古代" },
        { id: "sk_superslime", name: "スーパースライム", rarity: "古代" }
    ];

    // スキル所持効果テーブル（index 0 = Lv1, index 99 = Lv100）
    // コモン〜神話は %表記、超越・古代は倍率表記（2.30 = 230%）
    const SKILL_OWNED_TABLE = {
        "コモン": [
            10.00, 12.48, 14.93, 17.36, 19.75, 22.13, 24.50, 26.80, 29.12, 31.42,
            33.67, 35.92, 38.12, 40.30, 42.48, 44.63, 46.78, 48.88, 50.96, 53.00,
            55.08, 57.10, 59.10, 61.08, 63.05, 65.00, 66.92, 68.80, 70.70, 72.58,
            74.40, 76.28, 78.08, 79.86, 81.60, 83.40, 85.13, 86.88, 88.56, 90.26,
            91.93, 93.60, 95.23, 96.85, 98.48, 100.10, 101.65, 103.20, 104.72, 106.25,
            107.80, 109.25, 110.75, 112.20, 113.65, 115.10, 116.53, 117.94, 119.30, 120.60,
            122.10, 123.44, 124.75, 126.00, 127.40, 128.75, 130.00, 131.30, 132.55, 133.80,
            135.00, 136.20, 137.45, 138.70, 139.80, 141.05, 142.20, 143.40, 144.50, 145.60,
            146.70, 147.80, 148.90, 150.00, 151.10, 152.20, 153.20, 154.25, 155.30, 156.30,
            157.30, 158.30, 159.30, 160.30, 161.30, 162.28, 163.20, 164.15, 165.15, 166.00
        ],
        "アンコモン": [
            45.00, 56.25, 67.05, 78.30, 89.10, 99.45, 110.25, 120.60, 130.95, 141.30,
            151.65, 161.55, 171.45, 181.35, 191.25, 200.70, 210.60, 220.05, 229.50, 238.50,
            247.95, 256.95, 265.95, 274.95, 283.50, 292.50, 301.05, 309.60, 318.15, 326.70,
            334.80, 343.35, 351.45, 359.55, 367.20, 375.30, 382.95, 391.05, 398.70, 406.35,
            413.55, 421.20, 428.40, 435.60, 443.25, 450.00, 459.00, 463.50, 472.50, 477.00,
            486.00, 490.50, 499.50, 504.00, 513.00, 517.50, 526.50, 531.00, 535.50, 544.50,
            549.00, 553.50, 562.50, 567.00, 571.50, 580.50, 585.00, 589.50, 598.50, 603.00,
            607.50, 612.00, 616.50, 625.50, 630.00, 634.50, 639.00, 643.50, 648.00, 657.00,
            661.50, 666.00, 670.50, 675.00, 679.50, 684.00, 688.50, 693.00, 697.50, 702.00,
            706.50, 711.00, 715.50, 720.00, 724.50, 729.00, 733.50, 738.00, 742.50, 747.00
        ],
        "レア": [
            202.50, 253.13, 301.73, 352.35, 400.95, 447.53, 496.13, 542.70, 589.28, 635.85,
            682.43, 726.98, 771.53, 816.08, 860.63, 903.15, 947.70, 990.23, 1032.75, 1073.25,
            1115.78, 1156.28, 1196.78, 1237.28, 1275.75, 1316.25, 1354.73, 1393.20, 1431.68, 1470.15,
            1506.60, 1545.08, 1581.53, 1617.98, 1652.40, 1688.85, 1723.28, 1759.73, 1794.15, 1828.58,
            1860.98, 1895.40, 1927.80, 1960.20, 1994.63, 2025.00, 2065.50, 2085.75, 2126.25, 2146.50,
            2187.00, 2207.25, 2247.75, 2268.00, 2308.50, 2328.75, 2369.25, 2389.50, 2409.75, 2450.25,
            2470.50, 2490.75, 2531.25, 2551.50, 2571.75, 2612.25, 2632.50, 2652.75, 2693.25, 2713.50,
            2733.75, 2754.00, 2774.25, 2814.75, 2835.00, 2855.25, 2875.50, 2895.75, 2916.00, 2956.50,
            2976.75, 2997.00, 3017.25, 3037.50, 3057.75, 3078.00, 3098.25, 3118.50, 3138.75, 3159.00,
            3179.25, 3199.50, 3219.75, 3240.00, 3260.25, 3280.50, 3300.75, 3321.00, 3341.25, 3361.50
        ],
        "エピック": [
            911.25, 1139.06, 1357.76, 1585.58, 1804.28, 2013.86, 2232.56, 2442.15, 2651.74, 2861.33,
            3070.91, 3271.39, 3471.86, 3672.34, 3872.81, 4064.18, 4264.65, 4456.01, 4647.38, 4829.63,
            5020.99, 5203.24, 5385.49, 5567.74, 5740.88, 5923.13, 6096.26, 6269.40, 6442.54, 6615.68,
            6779.70, 6952.84, 7116.86, 7280.89, 7435.80, 7599.83, 7754.74, 7918.76, 8073.68, 8228.59,
            8374.39, 8529.30, 8675.10, 8820.90, 8975.81, 9112.50, 9294.75, 9385.88, 9568.13, 9659.25,
            9841.50, 9932.63, 10114.88, 10206.00, 10388.25, 10479.38, 10661.63, 10752.75, 10843.88, 11026.13,
            11117.25, 11208.38, 11390.63, 11481.75, 11572.88, 11755.13, 11846.25, 11937.38, 12119.63, 12210.75,
            12301.88, 12393.00, 12484.13, 12666.38, 12757.50, 12848.63, 12939.75, 13030.88, 13122.00, 13304.25,
            13395.38, 13486.50, 13577.63, 13668.75, 13759.88, 13851.00, 13942.13, 14033.25, 14124.38, 14215.50,
            14306.63, 14397.75, 14488.88, 14580.00, 14671.13, 14762.25, 14853.38, 14944.50, 15035.63, 15126.75
        ],
        "レジェンダリー": [
            4100.63, 5125.78, 6109.93, 7135.09, 8119.24, 9062.38, 10046.53, 10989.68, 11932.82, 12875.96,
            13819.11, 14721.24, 15623.38, 16525.52, 17427.66, 18288.79, 19190.93, 20052.06, 20913.19, 21733.31,
            22594.44, 23414.57, 24234.69, 25054.82, 25833.94, 26654.06, 27433.18, 28212.30, 28991.42, 29770.54,
            30508.65, 31287.77, 32025.88, 32763.99, 33461.10, 34199.21, 34896.32, 35634.43, 36331.54, 37028.64,
            37684.74, 38381.85, 39037.95, 39694.05, 40391.16, 41006.25, 41826.38, 42236.44, 43056.56, 43466.63,
            44286.75, 44696.81, 45516.94, 45927.00, 46747.13, 47157.19, 47977.31, 48387.38, 48797.44, 49617.56,
            50027.63, 50437.69, 51257.81, 51667.88, 52077.94, 52898.06, 53308.13, 53718.19, 54538.31, 54948.38,
            55358.44, 55768.50, 56178.56, 56998.69, 57408.75, 57818.81, 58228.88, 58638.94, 59049.00, 59869.13,
            60279.19, 60689.25, 61099.31, 61509.38, 61919.44, 62329.50, 62739.56, 63149.63, 63559.69, 63969.75,
            64379.81, 64789.88, 65199.94, 65610.00, 66020.06, 66430.13, 66840.19, 67250.25, 67660.31, 68070.38
        ],
        "神話": [
            18452.81, 23066.02, 27494.69, 32107.89, 36536.57, 40780.72, 45209.39, 49453.54, 53697.68, 57941.83,
            62185.98, 66245.60, 70305.22, 74364.83, 78424.45, 82299.54, 86359.16, 90234.25, 94109.34, 97799.91,
            101675.00, 105365.56, 109056.12, 112746.68, 116252.72, 119943.28, 123449.32, 126955.35, 130461.38, 133967.42,
            137288.93, 140794.96, 144116.47, 147437.97, 150574.95, 153896.46, 157033.43, 160354.94, 163491.92, 166628.90,
            169581.35, 172718.33, 175670.78, 178623.23, 181760.20, 184528.13, 188218.69, 190063.97, 193754.53, 195599.81,
            199290.38, 201135.66, 204826.22, 206671.50, 210362.06, 212207.34, 215897.91, 217743.19, 219588.47, 223279.03,
            225124.31, 226969.59, 230660.16, 232505.44, 234350.72, 238041.28, 239886.56, 241731.84, 245422.41, 247267.69,
            249112.97, 250958.25, 252803.53, 256494.09, 258339.38, 260184.66, 262029.94, 263875.22, 265720.50, 269411.06,
            271256.34, 273101.63, 274946.91, 276792.19, 278637.47, 280482.75, 282328.03, 284173.31, 286018.59, 287863.88,
            289709.16, 291554.44, 293399.72, 295245.00, 297090.28, 298935.56, 300780.84, 302626.13, 304471.41, 306316.69
        ],
        "超越": Array.from({ length: 100 }, (_, i) => i === 99 ? 5.30 : Number((2.30 + i * 0.03).toFixed(2))),
        "古代": Array.from({ length: 100 }, (_, i) => i === 99 ? 9.00 : Number((3.00 + i * 0.06).toFixed(2)))
    };

    // ===== 3. 仲間一覧（全48体・種類タグ付き） =====
    const COMPANIONS = [
        { id: "cp_birdie", name: "バーディー", rarity: "コモン", tags: ["鳥類"] },
        { id: "cp_chicky", name: "チッキー", rarity: "コモン", tags: ["鳥類", "ニワトリ"] },
        { id: "cp_nyao", name: "ニャオ", rarity: "コモン", tags: ["ネコ"] },
        { id: "cp_betty", name: "ベティ", rarity: "コモン", tags: ["コウモリ"] },
        { id: "cp_bigbirdie", name: "ビックバーディー", rarity: "コモン", tags: ["鳥類", "ワシ"] },
        { id: "cp_goblin", name: "ゴブリン", rarity: "コモン", tags: ["ゴブリン"] },
        { id: "cp_norori", name: "ノロリ", rarity: "アンコモン", tags: ["カタツムリ"] },
        { id: "cp_kurogi", name: "クロギ", rarity: "アンコモン", tags: ["虫"] },
        { id: "cp_doroshia", name: "ドローシア", rarity: "アンコモン", tags: ["ネコ"] },
        { id: "cp_blue", name: "ブルー", rarity: "アンコモン", tags: ["コウモリ"] },
        { id: "cp_nos", name: "ノッス", rarity: "アンコモン", tags: ["鳥類"] },
        { id: "cp_prince", name: "プリンス", rarity: "アンコモン", tags: ["カエル"] },
        { id: "cp_mirogi", name: "ミロギ", rarity: "レア", tags: ["虫"] },
        { id: "cp_scarlet", name: "スカーレット", rarity: "レア", tags: ["魚"] },
        { id: "cp_shuro", name: "シュロ", rarity: "レア", tags: ["カタツムリ"] },
        { id: "cp_beetle", name: "ビートル", rarity: "レア", tags: ["虫"] },
        { id: "cp_pricky", name: "プリッキー", rarity: "レア", tags: ["ネコ"] },
        { id: "cp_alpi", name: "アルピ", rarity: "レア", tags: ["鳥類", "ニワトリ"] },
        { id: "cp_nicky", name: "ニッキー", rarity: "エピック", tags: ["カタツムリ"] },
        { id: "cp_goldfish", name: "キンギョ", rarity: "エピック", tags: ["魚"] },
        { id: "cp_shimanyan", name: "シマニャン", rarity: "エピック", tags: ["ネコ"] },
        { id: "cp_crispy", name: "クリスピー", rarity: "エピック", tags: ["鳥類", "ニワトリ"] },
        { id: "cp_bluebird", name: "青い鳥", rarity: "エピック", tags: ["鳥類"] },
        { id: "cp_comrid", name: "コムリド", rarity: "エピック", tags: ["ゴブリン"] },
        { id: "cp_spiky", name: "スパイキー", rarity: "レジェンダリー", tags: ["カタツムリ"] },
        { id: "cp_shirochi", name: "シロッチ", rarity: "レジェンダリー", tags: ["鳥類", "ニワトリ"] },
        { id: "cp_simba", name: "シンバ", rarity: "レジェンダリー", tags: ["ネコ"] },
        { id: "cp_volt", name: "ボルト", rarity: "レジェンダリー", tags: ["コウモリ"] },
        { id: "cp_gama", name: "ガマ", rarity: "レジェンダリー", tags: ["カエル"] },
        { id: "cp_hemer", name: "ヘマー", rarity: "レジェンダリー", tags: ["ゴブリン"] },
        { id: "cp_snow", name: "スノウ", rarity: "神話", tags: ["鳥類"] },
        { id: "cp_kurochi", name: "クロッチ", rarity: "神話", tags: ["鳥類", "ニワトリ"] },
        { id: "cp_birdiebro", name: "バーディーの兄貴", rarity: "神話", tags: ["鳥類", "ワシ"] },
        { id: "cp_coil", name: "コイル", rarity: "神話", tags: ["コウモリ"] },
        { id: "cp_icefrog", name: "アイスロッグ", rarity: "神話", tags: ["カエル"] },
        { id: "cp_jini", name: "ジニ", rarity: "神話", tags: ["オーク"] },
        { id: "cp_boggy", name: "ボギー", rarity: "超越", tags: ["鳥類", "ワシ"] },
        { id: "cp_ironfrog", name: "鉄ガエル", rarity: "超越", tags: ["カエル"] },
        { id: "cp_igini", name: "イギニ", rarity: "超越", tags: ["オーク"] },
        { id: "cp_monsterfish", name: "怪物魚", rarity: "超越", tags: ["魚", "怪物魚"] },
        { id: "cp_biggorogi", name: "ビッゴロギ", rarity: "超越", tags: ["虫"] },
        { id: "cp_gerd", name: "ゲルド", rarity: "超越", tags: ["鳥類"] },
        { id: "cp_jimuguri", name: "ジムグリガエル", rarity: "古代", tags: ["カエル"] },
        { id: "cp_strive", name: "ストライブ", rarity: "古代", tags: ["鳥類"] },
        { id: "cp_joe", name: "ジョー", rarity: "古代", tags: ["オーク"] },
        { id: "cp_gale", name: "ゲール", rarity: "古代", tags: ["オーク"] },
        { id: "cp_bonefish", name: "骨魚", rarity: "古代", tags: ["魚", "怪物魚"] },
        { id: "cp_ironfish", name: "鉄魚", rarity: "古代", tags: ["魚", "怪物魚"] }
    ];

    // 仲間所持効果テーブル（index 0 = Lv1, index 99 = Lv100）
    const COMPANION_OWNED_TABLE = {
        "コモン": [
            5.00, 6.24, 7.46, 8.68, 9.88, 11.10, 12.20, 13.40, 14.60, 15.70,
            16.80, 18.00, 19.10, 20.20, 21.20, 22.30, 23.40, 24.40, 25.50, 26.50,
            27.50, 28.50, 29.50, 30.50, 31.50, 32.50, 33.50, 34.40, 35.40, 36.30,
            37.20, 38.10, 39.00, 39.90, 40.80, 41.70, 42.60, 43.40, 44.30, 45.10,
            46.00, 46.80, 47.60, 48.40, 49.20, 50.00, 50.80, 51.60, 52.40, 53.10,
            53.90, 54.60, 55.40, 56.10, 56.80, 57.60, 58.30, 59.00, 59.70, 60.40,
            61.00, 61.70, 62.40, 63.10, 63.70, 64.40, 65.00, 65.60, 66.30, 66.90,
            67.50, 68.10, 68.70, 69.30, 69.90, 70.50, 71.10, 71.70, 72.20, 72.80,
            73.40, 73.90, 74.50, 75.00, 75.60, 76.10, 76.60, 77.10, 77.60, 78.20,
            78.70, 79.20, 79.70, 80.20, 80.60, 81.10, 81.60, 82.10, 82.50, 83.00
        ],
        "アンコモン": [
            22.50, 28.18, 33.86, 39.54, 45.23, 50.91, 56.59, 62.27, 67.95, 73.64,
            79.32, 85.00, 90.68, 96.36, 102.05, 107.73, 113.41, 119.09, 124.77, 130.46,
            136.14, 141.82, 147.50, 153.18, 158.87, 164.55, 170.23, 175.91, 181.59, 187.28,
            192.96, 198.64, 204.32, 210.00, 215.69, 221.37, 227.05, 232.73, 238.41, 244.10,
            249.78, 255.46, 261.14, 266.82, 272.51, 278.19, 283.87, 289.55, 295.23, 300.92,
            306.60, 312.28, 317.96, 323.64, 329.33, 335.01, 340.69, 346.37, 352.05, 357.74,
            363.42, 369.10, 374.78, 380.46, 386.15, 391.83, 397.51, 403.19, 408.87, 414.56,
            420.24, 425.92, 431.60, 437.28, 442.97, 448.65, 454.33, 460.01, 465.69, 471.38,
            477.06, 482.74, 488.42, 494.10, 499.79, 505.47, 511.15, 516.83, 522.51, 528.20,
            533.88, 539.56, 545.24, 550.92, 556.61, 562.29, 567.97, 573.65, 579.33, 585.02
        ],
        "レア": [
            101.24, 126.81, 152.38, 177.95, 203.52, 229.09, 254.66, 280.22, 305.79, 331.36,
            356.93, 382.50, 408.07, 433.64, 459.21, 484.78, 510.35, 535.91, 561.48, 587.05,
            612.62, 638.19, 663.76, 689.33, 714.90, 740.47, 766.04, 791.60, 817.17, 842.74,
            868.31, 893.88, 919.45, 945.02, 970.59, 996.16, 1021.73, 1047.29, 1072.86, 1098.43,
            1124.00, 1149.57, 1175.14, 1200.71, 1226.28, 1251.85, 1277.42, 1302.98, 1328.55, 1354.12,
            1379.69, 1405.26, 1430.83, 1456.40, 1481.97, 1507.54, 1533.11, 1558.67, 1584.24, 1609.81,
            1635.38, 1660.95, 1686.52, 1712.09, 1737.66, 1763.23, 1788.80, 1814.36, 1839.93, 1865.50,
            1891.07, 1916.64, 1942.21, 1967.78, 1993.35, 2018.92, 2044.49, 2070.05, 2095.62, 2121.19,
            2146.76, 2172.33, 2197.90, 2223.47, 2249.04, 2274.61, 2300.18, 2325.74, 2351.31, 2376.88,
            2402.45, 2428.02, 2453.59, 2479.16, 2504.73, 2530.30, 2555.87, 2581.43, 2607.00, 2632.57
        ],
        "エピック": [
            455.58, 570.65, 685.71, 800.77, 915.83, 1030.89, 1145.95, 1261.01, 1376.07, 1491.13,
            1606.19, 1721.25, 1836.31, 1951.37, 2066.43, 2181.49, 2296.55, 2411.61, 2526.67, 2641.73,
            2756.79, 2871.86, 2986.92, 3101.98, 3217.04, 3332.10, 3447.16, 3562.22, 3677.28, 3792.34,
            3907.40, 4022.46, 4137.52, 4252.58, 4367.64, 4482.70, 4597.76, 4712.82, 4827.88, 4942.94,
            5058.00, 5173.07, 5288.13, 5403.19, 5518.25, 5633.31, 5748.37, 5863.43, 5978.49, 6093.55,
            6208.61, 6323.67, 6438.73, 6553.79, 6668.85, 6783.91, 6898.97, 7014.03, 7129.09, 7244.15,
            7359.21, 7474.28, 7589.34, 7704.40, 7819.46, 7934.52, 8049.58, 8164.64, 8279.70, 8394.76,
            8509.82, 8624.88, 8739.94, 8855.00, 8970.06, 9085.12, 9200.18, 9315.24, 9430.30, 9545.36,
            9660.42, 9775.49, 9890.55, 10005.61, 10120.67, 10235.73, 10350.79, 10465.85, 10580.91, 10695.97,
            10811.03, 10926.09, 11041.15, 11156.21, 11271.27, 11386.33, 11501.39, 11616.45, 11731.51, 11846.57
        ],
        "レジェンダリー": [
            2050.13, 2567.90, 3085.67, 3603.45, 4121.22, 4638.99, 5156.76, 5674.54, 6192.31, 6710.08,
            7227.85, 7745.63, 8263.40, 8781.17, 9298.94, 9816.71, 10334.49, 10852.26, 11370.03, 11887.80,
            12405.58, 12923.35, 13441.12, 13958.89, 14476.66, 14994.44, 15512.21, 16029.98, 16547.75, 17065.53,
            17583.30, 18101.07, 18618.84, 19136.61, 19654.39, 20172.16, 20689.93, 21207.70, 21725.48, 22243.25,
            22761.02, 23278.79, 23796.56, 24314.34, 24832.11, 25349.88, 25867.65, 26385.43, 26903.20, 27420.97,
            27938.74, 28456.52, 28974.29, 29492.06, 30009.83, 30527.60, 31045.38, 31563.15, 32080.92, 32598.69,
            33116.47, 33634.24, 34152.01, 34669.78, 35187.55, 35705.33, 36223.10, 36740.87, 37258.64, 37776.42,
            38294.19, 38811.96, 39329.73, 39847.50, 40365.28, 40883.05, 41400.82, 41918.59, 42436.37, 42954.14,
            43471.91, 43989.68, 44507.45, 45025.23, 45543.00, 46060.77, 46578.54, 47096.32, 47614.09, 48131.86,
            48649.63, 49167.41, 49685.18, 50202.95, 50720.72, 51238.49, 51756.27, 52274.04, 52791.81, 53309.58
        ],
        "神話": [
            9225.59, 11555.56, 13885.54, 16215.51, 18545.49, 20875.46, 23205.44, 25535.41, 27865.39, 30195.36,
            32525.34, 34855.31, 37185.29, 39515.26, 41845.24, 44175.21, 46505.19, 48835.16, 51165.14, 53495.11,
            55825.09, 58155.06, 60485.04, 62815.01, 65144.99, 67474.96, 69804.94, 72134.91, 74464.89, 76794.86,
            79124.84, 81454.82, 83784.79, 86114.77, 88444.74, 90774.72, 93104.69, 95434.67, 97764.64, 100094.62,
            102424.59, 104754.57, 107084.54, 109414.52, 111744.49, 114074.47, 116404.44, 118734.42, 121064.39, 123394.37,
            125724.34, 128054.32, 130384.29, 132714.27, 135044.24, 137374.22, 139704.19, 142034.17, 144364.14, 146694.12,
            149024.09, 151354.07, 153684.04, 156014.02, 158343.99, 160673.97, 163003.94, 165333.92, 167663.89, 169993.87,
            172323.84, 174653.82, 176983.80, 179313.77, 181643.75, 183973.72, 186303.70, 188633.67, 190963.65, 193293.62,
            195623.60, 197953.57, 200283.55, 202613.52, 204943.50, 207273.47, 209603.45, 211933.42, 214263.40, 216593.37,
            218923.35, 221253.32, 223583.30, 225913.27, 228243.25, 230573.22, 232903.20, 235233.17, 237563.15, 239893.12
        ],
        "超越": SKILL_OWNED_TABLE["超越"],
        "古代": SKILL_OWNED_TABLE["古代"]
    };

    // ===== 4. 最適化対象の星一覧（全65個） =====
    // effectType: "slime_ascension" | "skill_owned" | "comp_owned"
    const STARS = [
        // --- スライム昇級効果（24個） ---
        { id: "s_alpha", constellation: "S座", slot: "アルファ", starRarity: "コモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },
        { id: "s_beta", constellation: "S座", slot: "ベータ", starRarity: "アンコモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },
        { id: "s_gamma", constellation: "S座", slot: "ガンマ", starRarity: "コモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },
        { id: "s_delta", constellation: "S座", slot: "デルタ", starRarity: "アンコモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },
        { id: "s_epsilon", constellation: "S座", slot: "イプシロン", starRarity: "アンコモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },
        { id: "s_zeta", constellation: "S座", slot: "ゼータ", starRarity: "レア", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", rank: "S", minLv: 100 }, condText: "スライム / S等級 / LV100↑" },

        { id: "dumbbell_gamma", constellation: "ダンベル座", slot: "ガンマ", starRarity: "コモン", effectType: "slime_ascension", maxLv: 10, formula: "lv_10", cond: { type: "slime", minLv: 50 }, condText: "スライム / LV50↑" },
        { id: "dumbbell_zeta", constellation: "ダンベル座", slot: "ゼータ", starRarity: "コモン", effectType: "slime_ascension", maxLv: 10, formula: "lv_10", cond: { type: "slime", minLv: 50 }, condText: "スライム / LV50↑" },

        { id: "wagon_gamma", constellation: "馬車の車輪座", slot: "ガンマ", starRarity: "エピック", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "森" }, condText: "スライム / 森" },
        { id: "wagon_delta", constellation: "馬車の車輪座", slot: "デルタ", starRarity: "エピック", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "魔王城" }, condText: "スライム / 魔王城" },

        { id: "funnel_alpha", constellation: "漏斗座", slot: "アルファ", starRarity: "エピック", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", minLv: 200 }, condText: "スライム / LV200↑" },
        { id: "funnel_beta", constellation: "漏斗座", slot: "ベータ", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", minLv: 200 }, condText: "スライム / LV200↑" },
        { id: "funnel_gamma", constellation: "漏斗座", slot: "ガンマ", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", minLv: 200 }, condText: "スライム / LV200↑" },
        { id: "funnel_delta", constellation: "漏斗座", slot: "デルタ", starRarity: "神話", effectType: "slime_ascension", maxLv: 10, formula: "lv_10", cond: { type: "slime", minLv: 200 }, condText: "スライム / LV200↑" },
        { id: "funnel_epsilon", constellation: "漏斗座", slot: "イプシロン", starRarity: "超越", effectType: "slime_ascension", maxLv: 10, formula: "lv_10", cond: { type: "slime", minLv: 100 }, condText: "スライム / LV100↑" },

        { id: "elder_alpha", constellation: "強力な老人座", slot: "アルファ", starRarity: "コモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "魔王城", minLv: 200 }, condText: "スライム / 魔王城 / LV200↑" },
        { id: "elder_beta", constellation: "強力な老人座", slot: "ベータ", starRarity: "アンコモン", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "森", minLv: 200 }, condText: "スライム / 森 / LV200↑" },
        { id: "elder_gamma", constellation: "強力な老人座", slot: "ガンマ", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "空", minLv: 200 }, condText: "スライム / 空 / LV200↑" },
        { id: "elder_delta", constellation: "強力な老人座", slot: "デルタ", starRarity: "神話", effectType: "slime_ascension", maxLv: 50, formula: "asc_98", cond: { type: "slime", place: "村", minLv: 200 }, condText: "スライム / 村 / LV200↑" },

        { id: "jelly_gamma", constellation: "輝くゼリー座", slot: "ガンマ", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 100, formula: "jelly_g", cond: { type: "slime", rank: "SS", minLv: 300 }, condText: "スライム / SS等級 / LV300↑" },
        { id: "jelly_delta", constellation: "輝くゼリー座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 100, formula: "jelly_de", cond: { type: "slime", rank: "S", minLv: 300 }, condText: "スライム / S等級 / LV300↑" },
        { id: "jelly_epsilon", constellation: "輝くゼリー座", slot: "イプシロン", starRarity: "レジェンダリー", effectType: "slime_ascension", maxLv: 100, formula: "jelly_de", cond: { type: "slime", rank: "S", minLv: 300 }, condText: "スライム / S等級 / LV300↑" },
        { id: "jelly_zeta", constellation: "輝くゼリー座", slot: "ゼータ", starRarity: "エピック", effectType: "slime_ascension", maxLv: 100, formula: "jelly_zh", cond: { type: "slime", rank: "A", minLv: 300 }, condText: "スライム / A等級 / LV300↑" },
        { id: "jelly_eta", constellation: "輝くゼリー座", slot: "イータ", starRarity: "エピック", effectType: "slime_ascension", maxLv: 100, formula: "jelly_zh", cond: { type: "slime", rank: "A", minLv: 300 }, condText: "スライム / A等級 / LV300↑" },

        // --- スキル所持効果（15個） ---
        { id: "newbie_beta", constellation: "ニュービー座", slot: "ベータ", starRarity: "コモン", effectType: "skill_owned", maxLv: 1, formula: "lv_300", cond: { type: "skill", name: "魔法の球体" }, condText: "スキル / 魔法の球体" },
        { id: "slime_gamma", constellation: "スライム座", slot: "ガンマ", starRarity: "アンコモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", name: "スライムプレス", minLv: 50 }, condText: "スキル / スライムプレス / LV50↑" },
        { id: "slime_epsilon", constellation: "スライム座", slot: "イプシロン", starRarity: "アンコモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", name: "爆弾スライム", minLv: 50 }, condText: "スキル / 爆弾スライム / LV50↑" },
        { id: "worker_alpha", constellation: "疲れた労働者座", slot: "アルファ", starRarity: "コモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", rarity: "コモン", minLv: 100 }, condText: "スキル / コモン / LV100↑" },
        { id: "worker_beta", constellation: "疲れた労働者座", slot: "ベータ", starRarity: "アンコモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", rarity: "アンコモン", minLv: 100 }, condText: "スキル / アンコモン / LV100↑" },
        { id: "worker_delta", constellation: "疲れた労働者座", slot: "デルタ", starRarity: "コモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", rarity: "エピック", minLv: 100 }, condText: "スキル / エピック / LV100↑" },
        { id: "bluebird_beta", constellation: "青い鳥座", slot: "ベータ", starRarity: "エピック", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", name: "エッグスロー", minLv: 100 }, condText: "スキル / エッグスロー / LV100↑" },
        { id: "greedy_alpha", constellation: "お金に目がくらんだニュービー座", slot: "アルファ", starRarity: "コモン", effectType: "skill_owned", maxLv: 20, formula: "sk_295", cond: { type: "skill", rarity: "コモン" }, condText: "スキル / コモン" },
        { id: "greedy_beta", constellation: "お金に目がくらんだニュービー座", slot: "ベータ", starRarity: "アンコモン", effectType: "skill_owned", maxLv: 20, formula: "sk_295", cond: { type: "skill", rarity: "アンコモン" }, condText: "スキル / アンコモン" },
        { id: "flask_alpha", constellation: "三角フラスコ座", slot: "アルファ", starRarity: "コモン", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", minLv: 100 }, condText: "スキル / LV100↑" },
        { id: "flask_delta", constellation: "三角フラスコ座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "skill_owned", maxLv: 100, formula: "sk_297", cond: { type: "skill", minLv: 100 }, condText: "スキル / LV100↑" },
        { id: "glitter_beta", constellation: "煌めく力座", slot: "ベータ", starRarity: "神話", effectType: "skill_owned", maxLv: 100, formula: "glitter_b", cond: { type: "skill", rarity: "古代" }, condText: "スキル / 古代" },
        { id: "glitter_delta", constellation: "煌めく力座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "skill_owned", maxLv: 100, formula: "glitter_d", cond: { type: "skill", rarity: "超越" }, condText: "スキル / 超越" },
        { id: "glitter_epsilon", constellation: "煌めく力座", slot: "イプシロン", starRarity: "エピック", effectType: "skill_owned", maxLv: 100, formula: "glitter_ez", cond: { type: "skill", rarity: "神話" }, condText: "スキル / 神話" },
        { id: "glitter_zeta", constellation: "煌めく力座", slot: "ゼータ", starRarity: "アンコモン", effectType: "skill_owned", maxLv: 100, formula: "glitter_ez", cond: { type: "skill", rarity: "神話" }, condText: "スキル / 神話" },

        // --- 仲間所持効果（26個） ---
        { id: "swiftbird_beta", constellation: "素早い鳥座", slot: "ベータ", starRarity: "コモン", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "コモン", tag: "鳥類", minLv: 100 }, condText: "仲間 / コモン / 鳥類 / LV100↑" },
        { id: "swiftbird_gamma", constellation: "素早い鳥座", slot: "ガンマ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "アンコモン", tag: "鳥類", minLv: 100 }, condText: "仲間 / アンコモン / 鳥類 / LV100↑" },
        { id: "swiftbird_delta", constellation: "素早い鳥座", slot: "デルタ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "レア", tag: "鳥類", minLv: 100 }, condText: "仲間 / レア / 鳥類 / LV100↑" },
        { id: "swiftbird_epsilon", constellation: "素早い鳥座", slot: "イプシロン", starRarity: "レア", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "超越", tag: "鳥類", minLv: 1 }, condText: "仲間 / 超越 / 鳥類 / LV1↑" },

        { id: "cat_delta", constellation: "大人しいネコ座", slot: "デルタ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "エピック", tag: "ネコ" }, condText: "仲間 / エピック / ネコ" },
        { id: "cat_epsilon", constellation: "大人しいネコ座", slot: "イプシロン", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "レジェンダリー", tag: "ネコ" }, condText: "仲間 / レジェンダリー / ネコ" },

        { id: "bluebird_gamma", constellation: "青い鳥座", slot: "ガンマ", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", tag: "鳥類", minLv: 100 }, condText: "仲間 / 鳥類 / LV100↑" },
        { id: "bluebird_delta", constellation: "青い鳥座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", tag: "鳥類", minLv: 100 }, condText: "仲間 / 鳥類 / LV100↑" },
        { id: "bluebird_epsilon", constellation: "青い鳥座", slot: "イプシロン", starRarity: "神話", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", tag: "鳥類", minLv: 100 }, condText: "仲間 / 鳥類 / LV100↑" },
        { id: "bluebird_zeta", constellation: "青い鳥座", slot: "ゼータ", starRarity: "超越", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", tag: "鳥類", minLv: 100 }, condText: "仲間 / 鳥類 / LV100↑" },

        { id: "rain_gamma", constellation: "雨の日座", slot: "ガンマ", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "神話", tag: "カエル" }, condText: "仲間 / 神話 / カエル" },
        { id: "rain_delta", constellation: "雨の日座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", rarity: "超越", tag: "カエル" }, condText: "仲間 / 超越 / カエル" },

        { id: "greedy_gamma", constellation: "お金に目がくらんだニュービー座", slot: "ガンマ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 20, formula: "cp_485", cond: { type: "companion", rarity: "コモン" }, condText: "仲間 / コモン" },
        { id: "greedy_delta", constellation: "お金に目がくらんだニュービー座", slot: "デルタ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 20, formula: "cp_485", cond: { type: "companion", rarity: "アンコモン" }, condText: "仲間 / アンコモン" },

        { id: "chicken_alpha", constellation: "偉大な鶏座", slot: "アルファ", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },
        { id: "chicken_beta", constellation: "偉大な鶏座", slot: "ベータ", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },
        { id: "chicken_gamma", constellation: "偉大な鶏座", slot: "ガンマ", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 20, formula: "cp_485", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },

        { id: "lovecat_alpha", constellation: "恋に落ちたネコ座", slot: "アルファ", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },
        { id: "lovecat_beta", constellation: "恋に落ちたネコ座", slot: "ベータ", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },
        { id: "lovecat_gamma", constellation: "恋に落ちたネコ座", slot: "ガンマ", starRarity: "神話", effectType: "comp_owned", maxLv: 20, formula: "cp_485", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },

        { id: "flask_zeta", constellation: "三角フラスコ座", slot: "ゼータ", starRarity: "神話", effectType: "comp_owned", maxLv: 100, formula: "cp_495", cond: { type: "companion", minLv: 100 }, condText: "仲間 / LV100↑" },

        { id: "wagon_alpha", constellation: "馬車の車輪座", slot: "アルファ", starRarity: "コモン", effectType: "comp_owned", maxLv: 100, formula: "wagon_cp", cond: { type: "companion", tag: "コウモリ", minLv: 100 }, condText: "仲間 / コウモリ / LV100↑" },
        { id: "wagon_epsilon", constellation: "馬車の車輪座", slot: "イプシロン", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 100, formula: "wagon_cp", cond: { type: "companion", minLv: 50 }, condText: "仲間 / LV50↑" },

        { id: "stone_alpha", constellation: "石ころ座", slot: "アルファ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 50, formula: "stone_cp", cond: { type: "companion", rarity: "レア", minLv: 100 }, condText: "仲間 / レア / LV100↑" },
        { id: "stone_beta", constellation: "石ころ座", slot: "ベータ", starRarity: "レア", effectType: "comp_owned", maxLv: 50, formula: "stone_cp", cond: { type: "companion", rarity: "エピック", minLv: 100 }, condText: "仲間 / エピック / LV100↑" },
        { id: "stone_gamma", constellation: "石ころ座", slot: "ガンマ", starRarity: "神話", effectType: "comp_owned", maxLv: 50, formula: "stone_cp", cond: { type: "companion", rarity: "レジェンダリー", minLv: 100 }, condText: "仲間 / レジェンダリー / LV100↑" },

        { id: "hand_beta", constellation: "握り合った手座", slot: "ベータ", starRarity: "神話", effectType: "comp_owned", maxLv: 100, formula: "hand_b", cond: { type: "companion", rarity: "古代" }, condText: "仲間 / 古代" },
        { id: "hand_delta", constellation: "握り合った手座", slot: "デルタ", starRarity: "レジェンダリー", effectType: "comp_owned", maxLv: 100, formula: "hand_d", cond: { type: "companion", rarity: "超越" }, condText: "仲間 / 超越" },
        { id: "hand_epsilon", constellation: "握り合った手座", slot: "イプシロン", starRarity: "エピック", effectType: "comp_owned", maxLv: 100, formula: "hand_ez", cond: { type: "companion", rarity: "神話" }, condText: "仲間 / 神話" },
        { id: "hand_zeta", constellation: "握り合った手座", slot: "ゼータ", starRarity: "アンコモン", effectType: "comp_owned", maxLv: 100, formula: "hand_ez", cond: { type: "companion", rarity: "神話" }, condText: "仲間 / 神話" }
    ];

    // 星レベルから効果量（%の数値、例: 495% -> 495）を計算
    function calcStarEffectPercent(star, rawLv) {
        const lv = Math.max(0, Math.min(star.maxLv, parseInt(rawLv, 10) || 0));
        if (lv <= 0) return 0;

        switch (star.formula) {
            case "asc_98": return 8.2 + lv * 1.8;
            case "lv_10": return lv * 10;
            case "jelly_g": return (lv - 1) * 3.0 + 20;
            case "jelly_de": return (lv - 1) * 2.0 + 15;
            case "jelly_zh": return (lv - 1) * 1.5 + 10;
            case "lv_300": return lv * 300;
            case "sk_297": return 7 + lv * 2.9;
            case "sk_295": return Math.max(Math.min(295, 15 * (lv - 1) + 10), 0);
            case "glitter_b": return (lv - 1) * 5.0 + 15;
            case "glitter_d": return (lv - 1) * 3.5 + 15;
            case "glitter_ez": return (lv - 1) * 3.0 + 12;
            case "cp_495": return (lv - 1) * 4.9 + 10;
            case "cp_485": return Math.max(Math.min(485, 25 * (lv - 1) + 10), 0);
            case "wagon_cp": return lv * 4.9 + 5;
            case "stone_cp": return 8.2041 + lv * 1.7959;
            case "hand_b": return (lv - 1) * 2.0 + 10;
            case "hand_d": return (lv - 1) * 2.2 + 15;
            case "hand_ez": return (lv - 1) * 2.0 + 12;
            default: return 0;
        }
    }

    return {
        SLIMES,
        AF_ASCENSION_TABLE,
        SKILLS,
        SKILL_OWNED_TABLE,
        COMPANIONS,
        COMPANION_OWNED_TABLE,
        STARS,
        calcStarEffectPercent
    };
})();