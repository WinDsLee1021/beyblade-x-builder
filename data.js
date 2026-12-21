// BEYBLADE X 陀螺完整資料庫（36 戰刃 × 23 固鎖 × 31 軸心，共 90 張實物零件透明圖）
// 名稱與俗稱全面對齊台灣 GoShoot、巴哈姆特、FB 戰鬥陀螺 X 社團網路常用用語

window.BEY_DATA = {
  TYPES: {
    all: {
      id: 'all',
      name: '全部類型',
      en: 'All',
      icon: '🌟',
      strategy:
        '<strong>全類別總覽模式：</strong>已收錄 <strong>36 款主流戰刃、23 款固鎖、31 款軸心</strong>。可直接搜尋官方名稱或網路俗稱（如：紅鳳凰、神杖、大刀、左旋青龍、橡膠龍、銀狼、紫鯊）。'
    },
    attack: {
      id: 'attack',
      name: '攻擊型',
      en: 'Attack',
      icon: '⚔️',
      strategy:
        '<strong>攻擊型配裝心法：</strong>核心目標是發揮 <strong>X-Dash 極限衝刺</strong>與高爆發擊飛（Over／Xtreme Finish）。優先選用 <strong>60 低重心固鎖（3-60 / 1-60 / 7-60 / 6-60）</strong>由下方掀翻對手，軸心首選 <strong>LR（低突襲）、R（突襲軸）、LF（低平軸）、F（平軸）、K（踢擊軸）</strong>並具備高防爆粗軸頸。'
    },
    stamina: {
      id: 'stamina',
      name: '持久型',
      en: 'Stamina',
      icon: '⏳',
      strategy:
        '<strong>持久型配裝心法：</strong>核心目標是穩居中盤並以旋轉耐力獲勝（Spin Finish）。由於持久軸多為細軸頸，強烈推薦搭配 <strong>9-60 / 5-60 / 3-80 / 0-70 等抗爆或卸力固鎖</strong>，軸心首選 <strong>B（球軸）、FB（自由球）、LO（低小球）、G（滑行軸）</strong>，或用 <strong>H（六角軸）</strong>強化防爆反制快攻。'
    },
    defense: {
      id: 'defense',
      name: '防禦型',
      en: 'Defense',
      icon: '🛡️',
      strategy:
        '<strong>防禦型配裝心法：</strong>核心目標是承受攻擊型猛撞不被擊飛且防爆裂，甚至透過厚壁反震讓對手自耗停轉。推薦厚重圓潤的 <strong>7-60 / 9-60 / 5-60 / 0-80 固鎖</strong>，軸心首選高防爆抓地力的 <strong>H（六角軸）、UN（下沉針）、HN（高針軸）、D（圓點軸）</strong>或 <strong>O（小球軸）</strong>。'
    },
    balance: {
      id: 'balance',
      name: '平衡型',
      en: 'Balance',
      icon: '⚖️',
      strategy:
        '<strong>平衡型配裝心法：</strong>可依發射傾斜角度自由切換「前期猛攻」或「中盤穩守」，容錯率極高。固鎖推薦 <strong>5-60 / 9-60 / 3-60 / 7-60</strong> 兼顧重量與重心，軸心首選 <strong>P（尖點軸）、L（水平軸）、T（錐軸）、U（聯合軸）、TP（變形軸）</strong>。'
    }
  },

  BLADES: [
    // ================= ATTACK (11) =================
    {
      id: 'phoenix-wing', code: 'BX-23', name: '鳳凰飛翼', aka: '紅鳳凰 / 鳳凰', en: 'Phoenix Wing', type: 'attack', line: 'BX', spin: 'R', weight: 38.8, tier: 'S+',
      img: './assets/parts/blades/phoenix-wing.webp',
      stock: { ratchet: '9-60', bit: 'GF' },
      features: ['金屬紅烤漆', '三羽重攻', '38g級重甲'],
      release: 'BX-23 豪華組（附旋風發射器）',
      launcher: '旋風發射器／長拉條發射器',
      desc: '環境頂級重裝強攻，三片厚重紅漆金屬羽刃兼具超高擊飛力與優異中盤續航。',
      stats: { atk: 94, def: 72, sta: 64, dash: 88, burst: 82, lad: 60 },
      preferredRatchets: ['3-60', '1-60', '9-60', '5-60', '7-60', '6-60'],
      preferredBits: ['R', 'LR', 'P', 'LF', 'L', 'K', 'GF', 'F'],
      launchTip: '15° 微斜大力發射，控速搶軌道連段 X 衝刺',
      matchupTip: '克制多數中高重心機體；留意極低位持久防反'
    },
    {
      id: 'aero-pegasus', code: 'UX-00', name: '空力天馬', aka: '天馬 / 飛馬', en: 'Aero Pegasus', type: 'attack', line: 'UX', spin: 'R', weight: 38.3, tier: 'S+',
      img: './assets/parts/blades/aero-pegasus.webp',
      stock: { ratchet: '3-70', bit: 'A' },
      features: ['雙層金屬烤漆', 'UX外重心', '稀有限定'],
      release: 'UX-00 官方 App 抽獎限定',
      launcher: '長拉條發射器（極限初速）',
      desc: 'UX 外重心三翼飛刃，雙層金屬塗裝極為緊湊，高機動連擊與留存力極強。',
      stats: { atk: 95, def: 70, sta: 68, dash: 92, burst: 84, lad: 66 },
      preferredRatchets: ['3-60', '1-60', '7-60', '9-60', '6-60', '3-70'],
      preferredBits: ['LR', 'R', 'L', 'P', 'LF', 'K', 'A'],
      launchTip: '平射或微前傾強拉，發揮 UX 外緣慣性重擊',
      matchupTip: '全環境頂級先鋒；內戰考驗發射穩定度'
    },
    {
      id: 'shark-scale', code: 'UX-15', name: '鮫鯊狂鱗', aka: '鋼鱗鯊 / 新鯊魚', en: 'Shark Scale', type: 'attack', line: 'UX', spin: 'R', weight: 37.8, tier: 'S+',
      img: './assets/parts/blades/shark-scale.webp',
      stock: { ratchet: '4-55', bit: 'LR' },
      features: ['超低空貼盤', '連續高壓攻擊', 'UX外重心'],
      release: 'UX-15 鮫鯊狂鱗套組',
      launcher: '長拉條發射器／旋風發射器',
      desc: '次世代高壓持續進攻戰刃，兼具低位掀翻與全場連續壓制力，賽場極高選用率。',
      stats: { atk: 96, def: 66, sta: 62, dash: 93, burst: 82, lad: 58 },
      preferredRatchets: ['3-60', '7-60', '1-60', '4-55', '6-60', '5-60'],
      preferredBits: ['LR', 'R', 'LF', 'L', 'K', 'F'],
      launchTip: '中斜度全力發射，保持連續貼盤追擊節奏',
      matchupTip: '專剋持久單核陣容，持續輸出不易一招熄火'
    },
    {
      id: 'cobalt-dragoon', code: 'BX-34', name: '蒼穹龍騎士', aka: '左旋青龍 / 龍騎', en: 'Cobalt Dragoon', type: 'attack', line: 'BX', spin: 'L', weight: 38.0, tier: 'S+',
      img: './assets/parts/blades/cobalt-dragoon.webp',
      stock: { ratchet: '2-60', bit: 'C' },
      features: ['左迴旋', '四刃龍首', '逆旋吸轉王'],
      release: 'BX-34 豪華組（附左旋發射器）',
      launcher: '左旋專用旋風發射器',
      desc: '人氣左迴旋四刃龍首！既能走暴力強攻，搭配 E（升降軸）更能稱霸逆旋吸轉尾盤。',
      stats: { atk: 88, def: 68, sta: 78, dash: 82, burst: 76, lad: 95 },
      preferredRatchets: ['5-60', '9-60', '7-60', '1-60', '3-60', '2-60'],
      preferredBits: ['E', 'L', 'LR', 'R', 'P', 'C'],
      launchTip: '搭 E 軸採穩定平射吸轉；搭 LR 軸採全力猛攻',
      matchupTip: '搭 E 軸專門逆轉右旋持久王者魔導神杖！'
    },
    {
      id: 'impact-drake', code: 'UX-11', name: '衝擊龍神', aka: '橡膠龍 / 衝擊飛龍', en: 'Impact Drake', type: 'attack', line: 'UX', spin: 'R', weight: 39.1, tier: 'S',
      img: './assets/parts/blades/impact-drake.webp',
      stock: { ratchet: '9-60', bit: 'LR' },
      features: ['橡膠接觸面', '39g級超重', 'UX外重心'],
      release: 'UX-11 豪華組（附旋風發射器）',
      launcher: '長拉條發射器（全力爆發）',
      desc: '超重 39g 搭配四塊高摩擦橡膠戰刃，前段接觸瞬間可暴力彈飛重型對手。',
      stats: { atk: 98, def: 68, sta: 48, dash: 90, burst: 80, lad: 45 },
      preferredRatchets: ['7-60', '9-60', '1-60', '3-60', '5-60'],
      preferredBits: ['LR', 'R', 'LF', 'L', 'K', 'F', 'RA'],
      launchTip: '全力斜射直切中心，於前 5 秒高轉速決勝負',
      matchupTip: '專殺持久型魔導神杖；尾盤橡膠摩擦耗轉較快'
    },
    {
      id: 'dran-buster', code: 'UX-01', name: '蒼龍爆刃', aka: '大刀 / 爆刃', en: 'Dran Buster', type: 'attack', line: 'UX', spin: 'R', weight: 36.8, tier: 'S',
      img: './assets/parts/blades/dran-buster.webp',
      stock: { ratchet: '1-60', bit: 'A' },
      features: ['極致偏心單大劍', '一擊必殺', 'UX外重心'],
      release: 'UX-01 入門組（附拉條發射器）',
      launcher: '長拉條發射器（最大轉速）',
      desc: '極致偏心單大劍造型，將全部動能集中於單側刃尖，一發入魂極限擊飛！',
      stats: { atk: 99, def: 52, sta: 42, dash: 94, burst: 74, lad: 40 },
      preferredRatchets: ['1-60', '3-60', '5-60', '9-60'],
      preferredBits: ['LF', 'LR', 'F', 'A', 'R', 'GF'],
      launchTip: '將 1-60 單凸刃對齊大劍尖端，全速逆斜拉射',
      matchupTip: '一擊破防魔導神杖與銀狼；空大後耐力極低'
    },
    {
      id: 'cobalt-drake', code: 'BX-00', name: '蒼穹龍神', aka: '鈷藍龍 / 初代神獸', en: 'Cobalt Drake', type: 'attack', line: 'BX', spin: 'R', weight: 38.1, tier: 'S',
      img: './assets/parts/blades/cobalt-drake.webp',
      stock: { ratchet: '4-60', bit: 'F' },
      features: ['金屬藍烤漆', '四刃重擊', '稀有限定'],
      release: 'BX-00 官方 App 抽獎限定（初代神獸）',
      launcher: '長拉條發射器／旋風發射器',
      desc: '經典 38g 厚重四刃金屬藍龍，兼具高密度重擊與紮實圓潤反打能力。',
      stats: { atk: 93, def: 74, sta: 64, dash: 88, burst: 80, lad: 60 },
      preferredRatchets: ['5-60', '3-60', '9-60', '7-60', '4-60'],
      preferredBits: ['R', 'LR', 'P', 'F', 'L', 'T'],
      launchTip: '中高速微斜發射，用 38g 四刃連續重槌對手',
      matchupTip: '紮實對撞能力極佳；入手門檻高屬收藏與實戰雙珍品'
    },
    {
      id: 'shark-edge', code: 'BX-14', name: '鮫鯊鋒鰭', aka: '紫鯊 / 初代鯊魚', en: 'Shark Edge', type: 'attack', line: 'BX', spin: 'R', weight: 34.6, tier: 'A+',
      img: './assets/parts/blades/shark-edge.webp',
      stock: { ratchet: '3-60', bit: 'LF' },
      features: ['雙刃上挑', '低位爆裂狙擊'],
      release: 'BX-14 隨機強化組 Vol.1 頭獎',
      launcher: '長拉條發射器（低空強拉）',
      desc: '雙重銳利上挑鯊齒，專攻對手固鎖弱點，著名的超低空爆裂狙擊手。',
      stats: { atk: 92, def: 54, sta: 46, dash: 90, burst: 76, lad: 48 },
      preferredRatchets: ['3-60', '1-60', '4-55', '4-60', '5-60'],
      preferredBits: ['LF', 'LR', 'F', 'R', 'A'],
      launchTip: '超低空切入，瞄準對手固鎖造成爆裂終結',
      matchupTip: '高爆裂擊殺細軸持久型；怕極重型正撞'
    },
    {
      id: 'dran-sword', code: 'BX-01', name: '蒼龍神劍', aka: '藍龍 / 初代蒼龍', en: 'Dran Sword', type: 'attack', line: 'BX', spin: 'R', weight: 35.1, tier: 'A',
      img: './assets/parts/blades/dran-sword.webp',
      stock: { ratchet: '3-60', bit: 'F' },
      features: ['X世代主角初號機', '三劍高速衝刺'],
      release: 'BX-01 起始入門組（附拉條發射器）',
      launcher: '長拉條發射器／旋風發射器',
      desc: '戰鬥陀螺 X 元祖主角機！三道上揚神劍刃搭配經典 3-60F，新手練習 X 衝刺的最佳教科書。',
      stats: { atk: 88, def: 60, sta: 54, dash: 90, burst: 78, lad: 52 },
      preferredRatchets: ['3-60', '5-60', '1-60', '9-60'],
      preferredBits: ['R', 'LR', 'F', 'LF', 'T', 'P'],
      launchTip: '微斜 10° 順發，體驗標準軌道加速切入',
      matchupTip: '平衡順手的新手必備強攻；面對 38g 級重機略吃虧'
    },
    {
      id: 'dran-dagger', code: 'BX-20', name: '蒼龍短劍', aka: '短劍龍 / 連擊龍', en: 'Dran Dagger', type: 'attack', line: 'BX', spin: 'R', weight: 34.8, tier: 'A',
      img: './assets/parts/blades/dran-dagger.webp',
      stock: { ratchet: '4-60', bit: 'R' },
      features: ['六連擊短刃', '原裝附 R 突襲軸'],
      release: 'BX-20 蒼龍短劍套組（3顆裝）',
      launcher: '旋風發射器（控場連擊）',
      desc: '六片密集連打小刃，專為配合 R（突襲軸）進行多段式軌道連擊而生。',
      stats: { atk: 84, def: 64, sta: 62, dash: 88, burst: 80, lad: 58 },
      preferredRatchets: ['3-60', '5-60', '9-60', '6-60', '4-60'],
      preferredBits: ['R', 'LR', 'T', 'P', 'LF'],
      launchTip: '穩定高速發射，靠連續 X 衝刺削弱敵方防線',
      matchupTip: '收錄神軸 R 的高價值套組；單發破壞力較溫和'
    },
    {
      id: 'crimson-garuda', code: 'BX-38', name: '緋紅迦樓羅', aka: '朱雀 / 紅鳥', en: 'Crimson Garuda', type: 'attack', line: 'BX', spin: 'R', weight: 35.4, tier: 'A',
      img: './assets/parts/blades/crimson-garuda.webp',
      stock: { ratchet: '4-70', bit: 'TP' },
      features: ['雙層不對稱翼刃', '原裝附 TP 變形軸'],
      release: 'BX-38 增強包（朱雀致敬機）',
      launcher: '旋風發射器／長拉條發射器',
      desc: '致敬經典四聖獸朱雀！傾斜多段翼刃可依軸心高度切換猛擊與拉打節奏。',
      stats: { atk: 86, def: 66, sta: 64, dash: 84, burst: 78, lad: 62 },
      preferredRatchets: ['3-60', '5-60', '7-60', '4-70', '9-60'],
      preferredBits: ['TP', 'P', 'R', 'LR', 'T', 'L'],
      launchTip: '依對手高度調整斜射角度，善用 TP 軸雙高度切換',
      matchupTip: '中盤游擊靈活；可當平衡反攻型使用'
    },

    // ================= STAMINA (7) =================
    {
      id: 'wizard-rod', code: 'UX-03', name: '魔導神杖', aka: '神杖 / 黃棒', en: 'Wizard Rod', type: 'stamina', line: 'UX', spin: 'R', weight: 35.6, tier: 'S+',
      img: './assets/parts/blades/wizard-rod.webp',
      stock: { ratchet: '5-70', bit: 'DB' },
      features: ['超大外徑圓環', 'UX極致外重心', '當代持久王'],
      release: 'UX-03 增強包',
      launcher: '長拉條發射器（平射滿轉）',
      desc: '公認當代最強持久王者！UX 超大外徑圓環設計，遠心力與轉速留存無人能敵。',
      stats: { atk: 54, def: 84, sta: 99, dash: 58, burst: 74, lad: 92 },
      preferredRatchets: ['9-60', '5-60', '1-60', '3-60', '5-70', '0-70'],
      preferredBits: ['B', 'H', 'LO', 'FB', 'O', 'G', 'DB'],
      launchTip: '強力平射搶佔中心，面對快攻微斜避開首波軌道',
      matchupTip: '制霸絕大多數持久內戰；注意左旋龍騎士 E 軸'
    },
    {
      id: 'silver-wolf', code: 'UX-08', name: '霜輝銀狼', aka: '銀狼', en: 'Silver Wolf', type: 'stamina', line: 'UX', spin: 'R', weight: 36.9, tier: 'S+',
      img: './assets/parts/blades/silver-wolf.webp',
      stock: { ratchet: '3-80', bit: 'FB' },
      features: ['自由旋轉卸力環', '36.9g重裝持久', 'UX外重心'],
      release: 'UX-08 入門組（附拉條發射器）',
      launcher: '長拉條發射器／旋風發射器',
      desc: '搭載「自由旋轉外環」的 UX 持久防禦神機，能有效卸除對手衝撞動能並反制持久。',
      stats: { atk: 60, def: 90, sta: 94, dash: 56, burst: 82, lad: 86 },
      preferredRatchets: ['9-60', '3-80', '0-80', '9-70', '5-60', '7-60'],
      preferredBits: ['FB', 'H', 'B', 'LO', 'O', 'G'],
      launchTip: '中高速平射，利用 80 高重心讓自由旋轉環承接撞擊',
      matchupTip: '高重心可卸力鳳凰/衝擊；持久僅略遜魔導神杖'
    },
    {
      id: 'hells-scythe', code: 'BX-02', name: '地獄鐮刀', aka: '死神 / 鐮刀', en: 'Hells Scythe', type: 'stamina', line: 'BX', spin: 'R', weight: 33.0, tier: 'A',
      img: './assets/parts/blades/hells-scythe.webp',
      stock: { ratchet: '4-60', bit: 'T' },
      features: ['四鐮圓滑外周', '重心極度均衡'],
      release: 'BX-02 起始入門組（附拉條發射器）',
      launcher: '旋風發射器（穩定平射）',
      desc: '經典圓滑四鐮刃，重心極為均衡且穩定，是持久／平衡泛用度極高的元老強機。',
      stats: { atk: 66, def: 74, sta: 88, dash: 64, burst: 76, lad: 84 },
      preferredRatchets: ['9-60', '5-60', '3-60', '5-70', '4-60'],
      preferredBits: ['B', 'O', 'FB', 'P', 'H', 'T'],
      launchTip: '穩定平射，靠圓滑外型消耗對手並維持中心',
      matchupTip: 'CP值極高的新手入門持久機；重量略輕於 UX'
    },
    {
      id: 'phoenix-rudder', code: 'UX-07', name: '鳳凰尾翼', aka: '橘鳳凰 / 舵翼鳳凰', en: 'Phoenix Rudder', type: 'stamina', line: 'UX', spin: 'R', weight: 34.6, tier: 'A+',
      img: './assets/parts/blades/phoenix-rudder.webp',
      stock: { ratchet: '9-70', bit: 'G' },
      features: ['金屬烤漆', '逆向擾流持久', 'UX外重心'],
      release: 'UX-07 鳳凰尾翼三入組（附 9-70 / G 軸）',
      launcher: '旋風發射器（穩控入盤）',
      desc: '鳳凰系列的 UX 持久進化版，平滑流線雙翼外周結合低摩擦滑行軸，能穩定消耗對手體力。',
      stats: { atk: 62, def: 76, sta: 89, dash: 60, burst: 78, lad: 86 },
      preferredRatchets: ['9-60', '9-70', '5-60', '3-60', '0-70'],
      preferredBits: ['G', 'B', 'FB', 'O', 'LO', 'H'],
      launchTip: '平射搶佔中心並靠圓潤翼刃卸除側面攻擊',
      matchupTip: '附帶極實用 9-70 固鎖；尾盤姿態極為平穩'
    },
    {
      id: 'viper-tail', code: 'BX-16', name: '毒蛇之尾', aka: '蛇尾 / 毒蛇', en: 'Viper Tail', type: 'stamina', line: 'BX', spin: 'R', weight: 34.4, tier: 'A',
      img: './assets/parts/blades/viper-tail.webp',
      stock: { ratchet: '5-80', bit: 'O' },
      features: ['高位下壓蛇尾', '削弱對手姿態'],
      release: 'BX-16 毒蛇之尾隨機組',
      launcher: '旋風發射器（微傾下壓）',
      desc: '以向下斜切刃面壓制對手平衡為特色，搭配小球軸能邊閃避邊打亂對方重心。',
      stats: { atk: 70, def: 70, sta: 84, dash: 66, burst: 74, lad: 78 },
      preferredRatchets: ['5-60', '9-60', '5-80', '3-60', '5-70'],
      preferredBits: ['O', 'B', 'LO', 'P', 'H'],
      launchTip: '中高速平射，靠高位下壓打點讓對手失去平衡',
      matchupTip: '適合干擾低位持久型；怕重裝爆發正撞'
    },
    {
      id: 'wizard-arrow', code: 'BX-03', name: '魔導幻箭', aka: '神箭 / 初代魔導', en: 'Wizard Arrow', type: 'stamina', line: 'BX', spin: 'R', weight: 32.1, tier: 'A',
      img: './assets/parts/blades/wizard-arrow.webp',
      stock: { ratchet: '4-80', bit: 'B' },
      features: ['原裝附 B 球軸', '元祖持久入門'],
      release: 'BX-03 起始入門組（附拉條發射器）',
      launcher: '長拉條發射器（平射）',
      desc: '戰鬥陀螺 X 初代持久代表機，原裝即附環境神軸 B（球軸），外型圓潤易於上手。',
      stats: { atk: 50, def: 72, sta: 86, dash: 52, burst: 70, lad: 82 },
      preferredRatchets: ['9-60', '5-60', '3-60', '4-80'],
      preferredBits: ['B', 'O', 'FB', 'LO', 'HN'],
      launchTip: '純平射搶盤心，避開對手強攻首波爆發',
      matchupTip: '新手取得 B 軸最佳途徑；重量較輕需慎防被擊飛'
    },
    {
      id: 'ghost-circle', code: 'UX-12', name: '幽影圓環', aka: '鬼環 / 幽靈環', en: 'Ghost Circle', type: 'stamina', line: 'UX', spin: 'R', weight: 26.8, tier: 'B+',
      img: './assets/parts/blades/ghost-circle.webp',
      stock: { ratchet: '0-80', bit: 'GB' },
      features: ['極致小徑圓環', '超輕量迴避', '原裝附 0-80'],
      release: 'UX-12 隨機強化組 Vol.5 頭獎',
      launcher: '旋風發射器（靈巧走位）',
      desc: '系列直徑最小、重量最輕的特殊圓環 UX 戰刃，靠極小受擊面積閃躲攻擊，內含稀有無刃固鎖 0-80！',
      stats: { atk: 42, def: 66, sta: 84, dash: 58, burst: 76, lad: 84 },
      preferredRatchets: ['0-80', '9-60', '0-70', '5-60'],
      preferredBits: ['GB', 'B', 'FB', 'LO', 'O', 'H'],
      launchTip: '斜射外圈游走，避開正面對撞拖入持久戰',
      matchupTip: '奇兵趣味度滿分；但被重機正中極易飛出場外'
    },

    // ================= DEFENSE (8) =================
    {
      id: 'knight-mail', code: 'UX-10', name: '騎士圓甲', aka: '鋼珠騎士 / 鎖甲騎士', en: 'Knight Mail', type: 'defense', line: 'UX', spin: 'R', weight: 36.8, tier: 'S+',
      img: './assets/parts/blades/knight-mail.webp',
      stock: { ratchet: '3-80', bit: 'B' },
      features: ['內藏吸震鋼珠', 'UX重裝防反', '36.8g重防'],
      release: 'UX-10 騎士圓甲豪華改造組',
      launcher: '旋風發射器（微傾駐防）',
      desc: '內藏三顆金屬吸震鋼珠的 UX 重裝防禦刃，防反能力極強且能反擊打飛快攻手。',
      stats: { atk: 76, def: 95, sta: 80, dash: 68, burst: 90, lad: 74 },
      preferredRatchets: ['7-60', '9-60', '5-60', '3-60', '1-60'],
      preferredBits: ['H', 'UN', 'B', 'P', 'R', 'D'],
      launchTip: '略斜 10° 穩守中盤，利用鋼珠慣性彈開強攻',
      matchupTip: '強攻型剋星，防爆與駐場表現極為優秀'
    },
    {
      id: 'leon-crest', code: 'UX-06', name: '雄獅紋章', aka: '獅王盾 / 厚獅', en: 'Leon Crest', type: 'defense', line: 'UX', spin: 'R', weight: 34.8, tier: 'S',
      img: './assets/parts/blades/leon-crest.webp',
      stock: { ratchet: '7-60', bit: 'GN' },
      features: ['極厚實七角重壁', '原裝附 7-60 神固鎖', 'UX外重心'],
      release: 'UX-06 增強包',
      launcher: '長拉條發射器（低重心硬扛）',
      desc: '擁有全系列數一數二超厚實塑膠＋金屬防壁的鐵壁防禦神機，更附帶超重 7-60 固鎖！',
      stats: { atk: 70, def: 96, sta: 76, dash: 60, burst: 92, lad: 70 },
      preferredRatchets: ['7-60', '9-60', '5-60', '0-80', '7-70'],
      preferredBits: ['H', 'UN', 'D', 'GN', 'B', 'O'],
      launchTip: '穩健平射鎮守中心，用超厚實護壁直接彈飛攻擊手',
      matchupTip: '防禦爆發首選，且為取得 7-60 固鎖必買商品'
    },
    {
      id: 'golem-rock', code: 'UX-13', name: '魔像巨岩', aka: '石像鬼 / 岩石魔像', en: 'Golem Rock', type: 'defense', line: 'UX', spin: 'R', weight: 34.4, tier: 'A+',
      img: './assets/parts/blades/golem-rock.webp',
      stock: { ratchet: '1-60', bit: 'UN' },
      features: ['極致低矮岩甲', '原裝附 UN 下沉針', '反震型防禦'],
      release: 'UX-13 增強包',
      launcher: '旋風發射器（超低姿態穩射）',
      desc: '極致低矮緊湊的岩甲防禦刃，配合下沉針軸能貼地防禦並從低位反震對手。',
      stats: { atk: 72, def: 94, sta: 78, dash: 64, burst: 92, lad: 72 },
      preferredRatchets: ['1-60', '7-60', '9-60', '5-60', '6-60'],
      preferredBits: ['UN', 'H', 'O', 'LO', 'D', 'HN'],
      launchTip: '貼盤穩定發射，用極低高度卡死對手撞擊角度',
      matchupTip: '專克高重心攻擊型與反打快攻'
    },
    {
      id: 'black-shell', code: 'BX-35', name: '黑甲玄武', aka: '玄武 / 烏龜', en: 'Black Shell', type: 'defense', line: 'BX', spin: 'R', weight: 32.8, tier: 'A',
      img: './assets/parts/blades/black-shell.webp',
      stock: { ratchet: '4-60', bit: 'D' },
      features: ['玄武重殼致敬', '低位圓盾護甲', '原裝附 D 圓點軸'],
      release: 'BX-35 隨機強化組 Vol.4 頭獎',
      launcher: '旋風發射器（穩守盤心）',
      desc: '致敬經典四聖獸玄武！低矮平滑龜殼輪廓能將攻擊導向斜上方卸力，搭 D 軸穩固防禦。',
      stats: { atk: 62, def: 90, sta: 78, dash: 58, burst: 84, lad: 74 },
      preferredRatchets: ['9-60', '7-60', '5-60', '4-60', '0-70'],
      preferredBits: ['H', 'D', 'UN', 'B', 'O', 'HN'],
      launchTip: '低角度平射，讓平滑甲殼化開對方的直線猛攻',
      matchupTip: '經典防禦好手；偏輕重量建議靠 7-60＋H 補強'
    },
    {
      id: 'knight-shield', code: 'BX-04', name: '騎士重盾', aka: '綠騎士 / 盾騎士', en: 'Knight Shield', type: 'defense', line: 'BX', spin: 'R', weight: 32.6, tier: 'A',
      img: './assets/parts/blades/knight-shield.webp',
      stock: { ratchet: '3-80', bit: 'N' },
      features: ['三段吸震斜盾', '元祖防禦入門'],
      release: 'BX-04 起始入門組（附拉條發射器）',
      launcher: '旋風發射器（略斜入盤）',
      desc: '初代騎士防禦機體，三片圓弧吸震護盾能有效緩衝衝擊，適合防反與新手練習防守站位。',
      stats: { atk: 60, def: 86, sta: 80, dash: 56, burst: 80, lad: 76 },
      preferredRatchets: ['9-60', '5-60', '7-60', '3-80'],
      preferredBits: ['H', 'HN', 'B', 'N', 'O'],
      launchTip: '微斜 10° 避免開局被直線推入角落口袋',
      matchupTip: '經典防禦入門機，改搭 H 或 B 軸戰力大增'
    },
    {
      id: 'knight-lance', code: 'BX-13', name: '騎士長槍', aka: '槍騎士', en: 'Knight Lance', type: 'defense', line: 'BX', spin: 'R', weight: 33.1, tier: 'A',
      img: './assets/parts/blades/knight-lance.webp',
      stock: { ratchet: '4-80', bit: 'HN' },
      features: ['高位長槍反擊', '原裝附 HN 高針軸'],
      release: 'BX-13 增強包',
      launcher: '長拉條發射器（斜射反擊）',
      desc: '具備三道銳利反擊槍刃的高位防禦機，承受撞擊同時能強勢彈飛攻擊型對手。',
      stats: { atk: 74, def: 85, sta: 74, dash: 62, burst: 80, lad: 68 },
      preferredRatchets: ['9-60', '7-60', '5-60', '4-80'],
      preferredBits: ['HN', 'H', 'P', 'UN', 'O'],
      launchTip: '微傾 15° 迎擊，發揮三槍刃反彈威懾力',
      matchupTip: '反擊爆發優於騎士重盾；注意保持轉速'
    },
    {
      id: 'wyvern-gale', code: 'BX-24', name: '飛龍疾風', aka: '疾風飛龍 / 綠龍', en: 'Wyvern Gale', type: 'defense', line: 'BX', spin: 'R', weight: 32.0, tier: 'A',
      img: './assets/parts/blades/wyvern-gale.webp',
      stock: { ratchet: '5-80', bit: 'GB' },
      features: ['四翼流線減阻', '圓滑持久防禦'],
      release: 'BX-24 隨機強化組 Vol.2 頭獎',
      launcher: '旋風發射器（純平射）',
      desc: '擁有流線空力外型的持久向防禦戰刃，圓滑邊緣能大幅減少對撞時的反作用力。',
      stats: { atk: 54, def: 82, sta: 88, dash: 56, burst: 76, lad: 84 },
      preferredRatchets: ['9-60', '5-60', '5-80', '0-80'],
      preferredBits: ['B', 'O', 'FB', 'GB', 'H'],
      launchTip: '標準平射走持久消耗，靠平滑翼面卸掉衝擊',
      matchupTip: '雖歸類防禦但非常適合當持久機使用！'
    },
    {
      id: 'sphinx-cowl', code: 'BX-27', name: '獅身面甲', aka: '獅身人面 / 法老', en: 'Sphinx Cowl', type: 'defense', line: 'BX', spin: 'R', weight: 32.9, tier: 'B+',
      img: './assets/parts/blades/sphinx-cowl.webp',
      stock: { ratchet: '9-80', bit: 'GN' },
      features: ['九連連打凸面', '原裝附 9-80 固鎖'],
      release: 'BX-27 隨機強化組',
      launcher: '旋風發射器（中盤駐守）',
      desc: '外周分布九處密集防禦連打點，能透過細碎反震消耗進攻對手的體力。',
      stats: { atk: 66, def: 84, sta: 74, dash: 60, burst: 82, lad: 68 },
      preferredRatchets: ['9-60', '9-80', '7-60', '5-60'],
      preferredBits: ['H', 'GN', 'UN', 'D', 'O'],
      launchTip: '穩定駐守中盤，利用九點外周削弱快攻手轉速',
      matchupTip: '搭 9-60 或 9-80 可與外周九點完美對齊'
    },

    // ================= BALANCE (10) =================
    {
      id: 'tyranno-beat', code: 'BX-31', name: '暴龍霸擊', aka: '紅暴龍 / 暴龍', en: 'Tyranno Beat', type: 'balance', line: 'BX', spin: 'R', weight: 37.2, tier: 'S+',
      img: './assets/parts/blades/tyranno-beat.webp',
      stock: { ratchet: '4-70', bit: 'Q' },
      features: ['37.2g厚重連擊', '不規則反震重刃', '全能霸主'],
      release: 'BX-31 隨機強化組 Vol.3 頭獎',
      launcher: '長拉條發射器／旋風發射器',
      desc: '厚重 37g 不規則暴龍重擊刃，強大上下連擊反震力讓它成為環境最強平衡反殺王！',
      stats: { atk: 91, def: 82, sta: 70, dash: 84, burst: 88, lad: 68 },
      preferredRatchets: ['5-60', '7-60', '7-70', '1-60', '3-60', '9-60'],
      preferredBits: ['P', 'R', 'LR', 'H', 'L', 'K', 'T', 'Q'],
      launchTip: '斜射切入主動換血，搭 P 軸兼顧前期猛攻與尾盤',
      matchupTip: '無死角全能型，對攻與打持久皆具高度威脅'
    },
    {
      id: 'scorpio-spear', code: 'UX-14', name: '毒蠍長矛', aka: '天蠍 / 蠍子', en: 'Scorpio Spear', type: 'balance', line: 'UX', spin: 'R', weight: 39.4, tier: 'S+',
      img: './assets/parts/blades/scorpio-spear.webp',
      stock: { ratchet: '0-70', bit: 'K' },
      features: ['近40g超重量級', '模式切換機構', 'UX外重心'],
      release: 'UX-14 豪華組（附長拉條發射器）',
      launcher: '長拉條發射器（發揮39g慣性）',
      desc: '擁有模式切換機構的超重量級 UX 平衡戰刃，接近 40g 的厚實身軀攻守一體。',
      stats: { atk: 90, def: 86, sta: 76, dash: 82, burst: 88, lad: 74 },
      preferredRatchets: ['9-60', '7-60', '0-70', '5-60', '3-60', '0-80'],
      preferredBits: ['P', 'K', 'H', 'L', 'R', 'FB', 'U'],
      launchTip: '強力平射兼顧防守，依對手站位切換斜射重擊',
      matchupTip: '超重機身在對撞中極佔優勢，全面壓制中輕量型'
    },
    {
      id: 'whale-wave', code: 'BX-36', name: '巨鯨浪濤', aka: '鯨魚 / 藍鯨', en: 'Whale Wave', type: 'balance', line: 'BX', spin: 'R', weight: 38.4, tier: 'S',
      img: './assets/parts/blades/whale-wave.webp',
      stock: { ratchet: '5-80', bit: 'E' },
      features: ['38.4g重型下壓', '原裝附 E 升降神軸'],
      release: 'BX-36 隨機強化組（收錄神軸 E）',
      launcher: '長拉條發射器（微傾下壓）',
      desc: '超過 38g 的重型巨浪三刃，向下壓制力驚人，原裝更附帶逆旋神軸 E（升降軸）！',
      stats: { atk: 93, def: 78, sta: 64, dash: 84, burst: 82, lad: 66 },
      preferredRatchets: ['5-60', '7-60', '9-60', '3-60', '1-60', '5-80'],
      preferredBits: ['L', 'P', 'R', 'LR', 'E', 'K', 'U'],
      launchTip: '微高角度大力壓射，發揮重質量向下鎮壓對手',
      matchupTip: '極擅長壓制輕量持久型；本身也是入手 E 軸的焦點機'
    },
    {
      id: 'unicorn-sting', code: 'BX-26', name: '獨角刺針', aka: '獨角獸', en: 'Unicorn Sting', type: 'balance', line: 'BX', spin: 'R', weight: 33.7, tier: 'S',
      img: './assets/parts/blades/unicorn-sting.webp',
      stock: { ratchet: '5-60', bit: 'GP' },
      features: ['半圓防禦＋半銳攻擊', '超強攻守平衡'],
      release: 'BX-26 增強包（附 5-60 / GP 軸）',
      launcher: '旋風發射器（精準控盤）',
      desc: '半側圓滑防禦、半側銳利反擊的經典不對稱結構，比賽中非常擅長以柔克剛並偷襲擊飛。',
      stats: { atk: 78, def: 86, sta: 86, dash: 74, burst: 84, lad: 82 },
      preferredRatchets: ['9-60', '5-60', '3-60', '7-60'],
      preferredBits: ['B', 'P', 'H', 'O', 'GP', 'LO', 'U'],
      launchTip: '依對手類型切換平射持久或微斜反打，非常吃手控',
      matchupTip: '改搭 B 或 H 軸具備極佳持久抗打性，高階玩家愛用'
    },
    {
      id: 'samurai-saber', code: 'UX-09', name: '武士軍刀', aka: '武士刀 / 紫武士', en: 'Samurai Saber', type: 'balance', line: 'UX', spin: 'R', weight: 36.6, tier: 'A+',
      img: './assets/parts/blades/samurai-saber.webp',
      stock: { ratchet: '2-70', bit: 'L' },
      features: ['高速展開雙微刃', '原裝附 L 水平神軸', 'UX外重心'],
      release: 'UX-09 豪華組（附握把發射器）',
      launcher: '專用握把長拉條發射器',
      desc: '搭載高速展開式雙微刃的 UX 平衡刃，高速猛攻、低速收刃轉為圓滑持久，原裝附 2.7g L 軸。',
      stats: { atk: 82, def: 80, sta: 84, dash: 80, burst: 84, lad: 80 },
      preferredRatchets: ['9-60', '3-60', '5-60', '7-60', '6-60'],
      preferredBits: ['L', 'P', 'H', 'B', 'T', 'R'],
      launchTip: '全速發射讓可展開雙刃發揮最大切擊威力',
      matchupTip: '攻守切換靈活，配 L 軸擁有極佳尾盤控制力'
    },
    {
      id: 'weiss-tiger', code: 'BX-33', name: '聖白虎', aka: '白虎 / 白虎威牙', en: 'Weiss Tiger', type: 'balance', line: 'BX', spin: 'R', weight: 34.7, tier: 'A+',
      img: './assets/parts/blades/weiss-tiger.webp',
      stock: { ratchet: '3-60', bit: 'U' },
      features: ['白虎四聖獸致敬', '三功能複合刃', '原裝附 3-60 / U 軸'],
      release: 'BX-33 增強包',
      launcher: '旋風發射器／長拉條發射器',
      desc: '致敬經典四聖獸白虎！結合大劍強攻、圓弧防禦與連打三段造型，全能表現極為紮實。',
      stats: { atk: 84, def: 78, sta: 76, dash: 80, burst: 82, lad: 74 },
      preferredRatchets: ['3-60', '5-60', '9-60', '7-60'],
      preferredBits: ['P', 'U', 'R', 'T', 'L', 'H'],
      launchTip: '斜射開局搶攻、平射中盤游擊皆非常順手',
      matchupTip: '原裝 3-60U 即可直接開箱實戰的高性價比機體'
    },
    {
      id: 'hells-chain', code: 'BX-21', name: '地獄鎖鏈', aka: '鎖鏈 / 紅鎖鏈', en: 'Hells Chain', type: 'balance', line: 'BX', spin: 'R', weight: 33.1, tier: 'A+',
      img: './assets/parts/blades/hells-chain.webp',
      stock: { ratchet: '5-60', bit: 'HT' },
      features: ['五連鎖鏈圓刃', '上下雙段防反'],
      release: 'BX-21 地獄鎖鏈套組（3顆裝）',
      launcher: '旋風發射器（中盤穩控）',
      desc: '五片鎖鏈波浪圓環設計，防反與中盤持久表現極佳，是許多玩家喜愛的穩健型平衡機。',
      stats: { atk: 72, def: 82, sta: 86, dash: 70, burst: 82, lad: 82 },
      preferredRatchets: ['5-60', '9-60', '3-60', '7-60'],
      preferredBits: ['B', 'O', 'P', 'H', 'HT', 'FB'],
      launchTip: '穩定平射搶盤心，靠五連鎖鏈反彈快攻',
      matchupTip: '換裝 B 軸或 O 軸可化身為極穩定的耐久防反機'
    },
    {
      id: 'hells-hammer', code: 'UX-02', name: '地獄重鎚', aka: '鐵鎚 / 鎚子', en: 'Hells Hammer', type: 'balance', line: 'UX', spin: 'R', weight: 33.1, tier: 'A',
      img: './assets/parts/blades/hells-hammer.webp',
      stock: { ratchet: '3-70', bit: 'H' },
      features: ['三鎚下砸刃', '原裝附 H 六角神軸', 'UX外重心'],
      release: 'UX-02 入門組（附拉條發射器）',
      launcher: '長拉條發射器（斜射下砸）',
      desc: 'UX 系列三面巨鎚戰刃，擅長由上向下猛砸破壞對手姿態，原裝更附帶超人氣防爆神軸 H（六角）！',
      stats: { atk: 84, def: 74, sta: 68, dash: 78, burst: 82, lad: 66 },
      preferredRatchets: ['3-60', '5-60', '3-70', '1-60', '9-60'],
      preferredBits: ['H', 'P', 'R', 'LR', 'T', 'L'],
      launchTip: '斜射切入發揮三鎚下壓威力',
      matchupTip: '必收神軸 H（六角軸）的核心來源入門組！'
    },
    {
      id: 'shelter-drake', code: 'BX-39', name: '護盾龍神', aka: '盾龍', en: 'Shelter Drake', type: 'balance', line: 'BX', spin: 'R', weight: 32.8, tier: 'A',
      img: './assets/parts/blades/shelter-drake.webp',
      stock: { ratchet: '7-80', bit: 'GP' },
      features: ['低阻三翼護盾', '流線高速平衡'],
      release: 'BX-39 隨機強化組系列',
      launcher: '旋風發射器（靈活游擊）',
      desc: '結合斜角防禦斜面與銳利突刺的流線龍翼戰刃，適合中高速反打與持久平衡配置。',
      stats: { atk: 76, def: 80, sta: 80, dash: 76, burst: 80, lad: 76 },
      preferredRatchets: ['9-60', '7-60', '5-60', '3-60'],
      preferredBits: ['P', 'GP', 'H', 'U', 'B', 'T'],
      launchTip: '微傾 10° 入盤，以流線外周彈開敵襲後反攻',
      matchupTip: '改搭低重心 60 固鎖與 P／H 軸能大幅提升實戰強度'
    },
    {
      id: 'leon-claw', code: 'BX-15', name: '雄獅利爪', aka: '獅爪 / 初代獅子', en: 'Leon Claw', type: 'balance', line: 'BX', spin: 'R', weight: 31.4, tier: 'B+',
      img: './assets/parts/blades/leon-claw.webp',
      stock: { ratchet: '5-60', bit: 'P' },
      features: ['原裝附 5-60 與 P 尖點神軸', '五爪平衡'],
      release: 'BX-15 入門組（附旋風發射器）',
      launcher: '旋風發射器（角度切換）',
      desc: '初代雄獅平衡機，五爪造型兼顧防禦與突擊，原裝一次附帶 5-60、P 軸與旋風發射器，性價比極高！',
      stats: { atk: 74, def: 74, sta: 74, dash: 74, burst: 78, lad: 72 },
      preferredRatchets: ['5-60', '9-60', '3-60', '7-60'],
      preferredBits: ['P', 'R', 'T', 'H', 'U'],
      launchTip: '依對手調整傾斜角，善用 P 軸雙模式打法',
      matchupTip: '新手入手 5-60＋P 軸＋旋風發射器的必買神包！'
    }
  ],

  RATCHETS: [
    {
      id: '9-60', name: '9-60', blades: 9, height: 60, weight: 6.2, burstResist: 96,
      img: './assets/parts/ratchets/9-60.webp',
      bestFor: ['stamina', 'defense', 'balance', 'attack'],
      tag: '防爆之王',
      desc: '九片極小緊湊凸刃，幾乎無突出弱點，公認全環境最難被擊爆的萬用神固鎖。',
      mod: { atk: 2, def: 12, sta: 10, dash: 4, burst: 18, lad: 8 }
    },
    {
      id: '3-60', name: '3-60', blades: 3, height: 60, weight: 6.4, burstResist: 85,
      img: './assets/parts/ratchets/3-60.webp',
      bestFor: ['attack', 'balance', 'stamina'],
      tag: '經典低攻',
      desc: '三瓣均衡低重心設計，與多數三刃強攻戰刃完美對齊，兼具爆發與高安定性。',
      mod: { atk: 10, def: 6, sta: 6, dash: 10, burst: 8, lad: 6 }
    },
    {
      id: '5-60', name: '5-60', blades: 5, height: 60, weight: 6.6, burstResist: 86,
      img: './assets/parts/ratchets/5-60.webp',
      bestFor: ['balance', 'stamina', 'attack', 'defense'],
      tag: '重質圓潤',
      desc: '五瓣厚實且外緣圓潤，重量高於 3-60，提升外圈慣性與尾盤傾斜穩定（LAD）。',
      mod: { atk: 8, def: 9, sta: 9, dash: 6, burst: 10, lad: 12 }
    },
    {
      id: '1-60', name: '1-60', blades: 1, height: 60, weight: 6.0, burstResist: 82,
      img: './assets/parts/ratchets/1-60.webp',
      bestFor: ['attack', 'balance', 'defense'],
      tag: '偏心一擊',
      desc: '單側巨大偏心凸刃，將重量集中於一側打出毀滅性暴擊，且具備脫困口袋奇效！',
      mod: { atk: 16, def: 2, sta: -2, dash: 14, burst: 6, lad: 2 }
    },
    {
      id: '7-60', name: '7-60', blades: 7, height: 60, weight: 7.1, burstResist: 90,
      img: './assets/parts/ratchets/7-60.webp',
      bestFor: ['defense', 'attack', 'balance'],
      tag: '超重裝甲',
      desc: '60 系列最重（超過 7g）的七瓣厚重固鎖，大幅拉低重心並強化撞擊抗飛力。',
      mod: { atk: 11, def: 14, sta: 5, dash: 7, burst: 13, lad: 10 }
    },
    {
      id: '6-60', name: '6-60', blades: 6, height: 60, weight: 6.5, burstResist: 88,
      img: './assets/parts/ratchets/6-60.webp',
      bestFor: ['attack', 'balance', 'defense'],
      tag: '六瓣銳穩',
      desc: '六瓣對稱低矮輪廓，兼具 3-60 的銳利打擊感與 9-60 的圓潤防爆特性。',
      mod: { atk: 9, def: 9, sta: 7, dash: 8, burst: 11, lad: 8 }
    },
    {
      id: '4-55', name: '4-55', blades: 4, height: 55, weight: 5.2, burstResist: 70,
      img: './assets/parts/ratchets/4-55.webp',
      bestFor: ['attack', 'defense'],
      tag: '極致超低',
      desc: '突破 60 下限的 5.5mm 超低重心固鎖！極致貼盤專鑽對手底盤，但抗爆鎖力較輕。',
      mod: { atk: 14, def: 5, sta: 2, dash: 13, burst: -4, lad: 4 }
    },
    {
      id: '0-70', name: '0-70', blades: 0, height: 70, weight: 7.0, burstResist: 84,
      img: './assets/parts/ratchets/0-70.webp',
      bestFor: ['balance', 'stamina', 'defense'],
      tag: '無刃中位',
      desc: '外周完全無凸刃的 7.0mm 重質圓環，比 0-80 更低穩且幾乎沒有外露勾爆點。',
      mod: { atk: 4, def: 14, sta: 10, dash: 2, burst: 11, lad: 13 }
    },
    {
      id: '9-70', name: '9-70', blades: 9, height: 70, weight: 6.4, burstResist: 90,
      img: './assets/parts/ratchets/9-70.webp',
      bestFor: ['stamina', 'balance', 'defense'],
      tag: '中位防爆',
      desc: '九齒防爆結構的中重心 70 版本，適合需要稍微提高打點又想保有頂級抗爆的機體。',
      mod: { atk: 4, def: 11, sta: 10, dash: 3, burst: 14, lad: 9 }
    },
    {
      id: '7-70', name: '7-70', blades: 7, height: 70, weight: 7.3, burstResist: 82,
      img: './assets/parts/ratchets/7-70.webp',
      bestFor: ['balance', 'defense'],
      tag: '重裝中位',
      desc: '高達 7.3g 的超重中位七瓣固鎖，適合暴龍霸擊等需要重壓反震的重型平衡機。',
      mod: { atk: 10, def: 13, sta: 6, dash: 5, burst: 8, lad: 10 }
    },
    {
      id: '5-70', name: '5-70', blades: 5, height: 70, weight: 6.8, burstResist: 76,
      img: './assets/parts/ratchets/5-70.webp',
      bestFor: ['stamina', 'balance'],
      tag: '中位壓制',
      desc: '7.0mm 中重心五瓣固鎖，在維持持久慣性的同時提高向下壓制對手的打點。',
      mod: { atk: 6, def: 6, sta: 10, dash: 4, burst: 2, lad: 9 }
    },
    {
      id: '3-70', name: '3-70', blades: 3, height: 70, weight: 6.5, burstResist: 78,
      img: './assets/parts/ratchets/3-70.webp',
      bestFor: ['attack', 'balance'],
      tag: '三瓣中位',
      desc: '空力天馬與地獄重鎚原裝固鎖，中位高度強化下砸衝擊感。',
      mod: { atk: 9, def: 6, sta: 6, dash: 8, burst: 4, lad: 6 }
    },
    {
      id: '4-70', name: '4-70', blades: 4, height: 70, weight: 6.4, burstResist: 68,
      img: './assets/parts/ratchets/4-70.webp',
      bestFor: ['balance', 'attack'],
      tag: '四瓣中位',
      desc: '暴龍霸擊與緋紅迦樓羅原裝固鎖，四角平衡但抗爆表現較一般。',
      mod: { atk: 8, def: 4, sta: 5, dash: 6, burst: -4, lad: 5 }
    },
    {
      id: '4-60', name: '4-60', blades: 4, height: 60, weight: 6.3, burstResist: 72,
      img: './assets/parts/ratchets/4-60.webp',
      bestFor: ['attack', 'balance'],
      tag: '四刃對稱',
      desc: '四角對稱低重心設計，搭配四刃戰刃外觀與重心一致，但外露尖角較易被抓爆。',
      mod: { atk: 9, def: 4, sta: 4, dash: 9, burst: -2, lad: 4 }
    },
    {
      id: '2-60', name: '2-60', blades: 2, height: 60, weight: 6.2, burstResist: 62,
      img: './assets/parts/ratchets/2-60.webp',
      bestFor: ['attack'],
      tag: '雙翼極攻',
      desc: '左旋青龍（蒼穹龍騎士）原裝雙刃低重心固鎖，兩側突起較易勾盤或被擊爆，多由 5-60 取代。',
      mod: { atk: 11, def: 2, sta: 2, dash: 10, burst: -8, lad: 2 }
    },
    {
      id: '2-70', name: '2-70', blades: 2, height: 70, weight: 6.4, burstResist: 64,
      img: './assets/parts/ratchets/2-70.webp',
      bestFor: ['balance', 'attack'],
      tag: '雙翼中位',
      desc: '武士軍刀原裝雙刃中重心固鎖，對齊雙可展開側刃設計，實戰中常升級為 3-60 或 9-60。',
      mod: { atk: 9, def: 3, sta: 4, dash: 8, burst: -6, lad: 4 }
    },
    {
      id: '7-80', name: '7-80', blades: 7, height: 80, weight: 7.4, burstResist: 76,
      img: './assets/parts/ratchets/7-80.webp',
      bestFor: ['defense', 'balance'],
      tag: '超重高位',
      desc: '護盾龍神原裝 7.4g 超重量級 80 高重心七瓣固鎖，高位下壓質量極為可觀。',
      mod: { atk: 7, def: 13, sta: 7, dash: 2, burst: 4, lad: 9 }
    },
    {
      id: '0-80', name: '0-80', blades: 0, height: 80, weight: 7.2, burstResist: 74,
      img: './assets/parts/ratchets/0-80.webp',
      bestFor: ['defense', 'stamina'],
      tag: '無刃厚環',
      desc: '外周完全無凸刃的平滑厚重 80 高圓環，大幅減少被直接勾爆風險並增添重量。',
      mod: { atk: 2, def: 14, sta: 9, dash: 0, burst: 4, lad: 11 }
    },
    {
      id: '3-80', name: '3-80', blades: 3, height: 80, weight: 6.6, burstResist: 66,
      img: './assets/parts/ratchets/3-80.webp',
      bestFor: ['stamina', 'defense'],
      tag: '高位卸力',
      desc: '8.0mm 高重心三瓣固鎖，特別適配銀狼，讓上方自由旋轉環直接迎擊敵人。',
      mod: { atk: 4, def: 8, sta: 11, dash: 2, burst: -4, lad: 6 }
    },
    {
      id: '9-80', name: '9-80', blades: 9, height: 80, weight: 6.5, burstResist: 82,
      img: './assets/parts/ratchets/9-80.webp',
      bestFor: ['defense', 'stamina'],
      tag: '高位防爆',
      desc: '80 高重心系列中抗爆裂最強的九齒固鎖，適合走高打點下壓或銀狼防爆玩法。',
      mod: { atk: 3, def: 11, sta: 9, dash: 1, burst: 8, lad: 7 }
    },
    {
      id: '5-80', name: '5-80', blades: 5, height: 80, weight: 6.9, burstResist: 68,
      img: './assets/parts/ratchets/5-80.webp',
      bestFor: ['stamina', 'balance'],
      tag: '高位重環',
      desc: '毒蛇之尾與巨鯨浪濤原裝固鎖，80 高度提供強大向下壓制與慣性。',
      mod: { atk: 5, def: 7, sta: 9, dash: 2, burst: -3, lad: 8 }
    },
    {
      id: '1-80', name: '1-80', blades: 1, height: 80, weight: 6.2, burstResist: 64,
      img: './assets/parts/ratchets/1-80.webp',
      bestFor: ['attack', 'balance'],
      tag: '高位偏心',
      desc: '將單側偏心重錘拉高至 8.0mm 的奇襲固鎖，適合高位猛砸流派。',
      mod: { atk: 12, def: 2, sta: -2, dash: 8, burst: -6, lad: 1 }
    },
    {
      id: '4-80', name: '4-80', blades: 4, height: 80, weight: 6.4, burstResist: 58,
      img: './assets/parts/ratchets/4-80.webp',
      bestFor: ['stamina', 'defense'],
      tag: '經典高位',
      desc: '魔導幻箭與騎士長槍初代原裝高位固鎖，外露四角較容易在實戰中被低攻手擊爆。',
      mod: { atk: 3, def: 5, sta: 7, dash: 1, burst: -10, lad: 4 }
    }
  ],

  BITS: [
    // ATTACK BITS
    {
      id: 'LR', name: 'LR 低突襲軸', en: 'Low Rush', type: 'attack', weight: 1.9, teeth: 10, thickCollar: true, heightMod: -1,
      img: './assets/parts/bits/LR.webp',
      tag: '強攻神軸',
      desc: '降低 1mm 高度＋10齒小齒輪，兼顧低位掀翻力、連續 X 衝刺與優秀控場續航。',
      mod: { atk: 16, def: 4, sta: 6, dash: 18, burst: 14, lad: 4 }
    },
    {
      id: 'R', name: 'R 突襲軸', en: 'Rush', type: 'attack', weight: 2.0, teeth: 10, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/R.webp',
      tag: '連段控場',
      desc: '10 齒小直徑平底，比傳統平軸更省體力且可打出 2~3 次連續 X 衝刺，極難自爆出界。',
      mod: { atk: 14, def: 6, sta: 8, dash: 16, burst: 14, lad: 5 }
    },
    {
      id: 'LF', name: 'LF 低平軸', en: 'Low Flat', type: 'attack', weight: 2.1, teeth: 12, thickCollar: true, heightMod: -1,
      img: './assets/parts/bits/LF.webp',
      tag: '超低極速',
      desc: '比標準平軸矮 1mm，初速極為猛烈且切入角度低，專配大刀（蒼龍爆刃）／紫鯊一擊必殺。',
      mod: { atk: 18, def: 0, sta: -6, dash: 18, burst: 14, lad: -4 }
    },
    {
      id: 'F', name: 'F 平軸', en: 'Flat', type: 'attack', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/F.webp',
      tag: '純粹暴走',
      desc: '經典寬平底＋12 齒 X 齒輪，高速繞盤與暴力 X 衝刺代表，標準強攻起點。',
      mod: { atk: 16, def: 2, sta: -4, dash: 17, burst: 14, lad: -2 }
    },
    {
      id: 'A', name: 'A 加速軸', en: 'Accel', type: 'attack', weight: 2.6, teeth: 16, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/A.webp',
      tag: '16齒極速',
      desc: '16 齒大直徑加速齒輪＋寬平底，軌道極限衝刺速度驚人，適合開局速戰速決。',
      mod: { atk: 17, def: 2, sta: -7, dash: 20, burst: 14, lad: -3 }
    },
    {
      id: 'GF', name: 'GF 齒輪平軸', en: 'Gear Flat', type: 'attack', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/GF.webp',
      tag: '全齒狂衝',
      desc: '將齒輪一路延伸至軸底的狂暴平軸，咬軌率極高但自控難度也最高。',
      mod: { atk: 17, def: 0, sta: -8, dash: 19, burst: 14, lad: -5 }
    },
    {
      id: 'C', name: 'C 旋風軸', en: 'Cyclone', type: 'attack', weight: 2.1, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/C.webp',
      tag: '左旋加速',
      desc: '底端呈五芒星旋風狀的攻擊軸，左迴旋使用時抓地與加速更猛烈，右旋偏靈活游走。',
      mod: { atk: 14, def: 3, sta: 0, dash: 15, burst: 14, lad: 1 }
    },
    {
      id: 'RA', name: 'RA 橡膠加速軸', en: 'Rubber Accel', type: 'attack', weight: 3.1, teeth: 16, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/RA.webp',
      tag: '橡膠超抓地',
      desc: '底部包覆高摩擦橡膠且重達 3.1g！前 3 秒爆發力與抗擊飛抓地力極強，但耐力極短。',
      mod: { atk: 19, def: 8, sta: -14, dash: 16, burst: 14, lad: -10 }
    },
    {
      id: 'Q', name: 'Q 跳跳軸', en: 'Quake', type: 'attack', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/Q.webp',
      tag: '跳躍奇襲',
      desc: '俗稱跳跳軸（震動軸），偏心斜切平底會讓陀螺在盤面彈跳移動，打出難以預測的空降爆擊！',
      mod: { atk: 15, def: -4, sta: -10, dash: 14, burst: 12, lad: -8 }
    },

    // STAMINA BITS
    {
      id: 'B', name: 'B 球軸', en: 'Ball', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/B.webp',
      tag: '持久基準',
      desc: '圓滑低摩擦半球底，自動回中能力與轉速留存度極高，持久型最穩定的冠軍軸心。',
      mod: { atk: -6, def: 8, sta: 20, dash: -6, burst: -8, lad: 14 }
    },
    {
      id: 'FB', name: 'FB 自由球軸', en: 'Free Ball', type: 'stamina', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/FB.webp',
      tag: '卸力持久',
      desc: '底端球體與外環分離可自由旋轉，大幅降低盤面摩擦並吸收橫向衝擊，銀狼絕配。',
      mod: { atk: -6, def: 10, sta: 19, dash: -6, burst: -6, lad: 15 }
    },
    {
      id: 'LO', name: 'LO 低小球軸', en: 'Low Orb', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: -1,
      img: './assets/parts/bits/LO.webp',
      tag: '低重心持久',
      desc: '比一般球軸低 1mm 且曲率更緊湊，防掀翻能力優於 B 軸，在持久內戰與抗攻表現極佳。',
      mod: { atk: -4, def: 11, sta: 18, dash: -4, burst: -5, lad: 13 }
    },
    {
      id: 'O', name: 'O 小球軸', en: 'Orb', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/O.webp',
      tag: '敏捷持久',
      desc: '小半徑圓球底，移動靈活性比 B 軸高、更能閃避攻擊手首波衝刺軌跡。',
      mod: { atk: -4, def: 10, sta: 17, dash: -2, burst: -6, lad: 12 }
    },
    {
      id: 'G', name: 'G 滑行軸', en: 'Glide', type: 'stamina', weight: 2.5, teeth: 16, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/G.webp',
      tag: 'POM低摩擦',
      desc: '採用超滑順 POM 材質寬大球底，平轉摩擦極小、穩定滑行能力與持久表現十分出色。',
      mod: { atk: -5, def: 9, sta: 18, dash: -4, burst: -7, lad: 14 }
    },
    {
      id: 'DB', name: 'DB 圓盤球軸', en: 'Disk Ball', type: 'stamina', weight: 3.1, teeth: 12, thickCollar: false, heightMod: 1,
      img: './assets/parts/bits/DB.webp',
      tag: '加重外環球',
      desc: '神杖原裝軸！附帶寬圓盤大幅增重至 3.1g 強化遠心力，但高度較高較易被低攻擊爆。',
      mod: { atk: -4, def: 6, sta: 18, dash: -6, burst: -12, lad: 12 }
    },
    {
      id: 'GB', name: 'GB 齒輪球軸', en: 'Gear Ball', type: 'stamina', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/GB.webp',
      tag: '主動持久',
      desc: '延伸齒輪的球軸，在保持持久力的同時更易觸發軌道回防或躲避攻擊。',
      mod: { atk: 0, def: 7, sta: 15, dash: 4, burst: -8, lad: 10 }
    },

    // BALANCE BITS
    {
      id: 'H', name: 'H 六角軸', en: 'Hexa', type: 'balance', weight: 2.6, teeth: 16, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/H.webp',
      tag: '防爆鐵壁',
      desc: '重達 2.6g 的粗軸頸防爆六角錐底！被猛攻仍能咬盤防擊飛並保有高續航，神杖/騎士必備神軸。',
      mod: { atk: 6, def: 18, sta: 12, dash: 6, burst: 18, lad: 10 }
    },
    {
      id: 'P', name: 'P 尖點軸', en: 'Point', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/P.webp',
      tag: '攻守切換',
      desc: '平底中央鑲嵌凸點：平射走中盤持久、斜射變高速猛攻，兼具高防爆粗軸頸的萬用平衡王。',
      mod: { atk: 12, def: 9, sta: 11, dash: 12, burst: 14, lad: 10 }
    },
    {
      id: 'L', name: 'L 水平軸', en: 'Level', type: 'balance', weight: 2.7, teeth: 16, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/L.webp',
      tag: '重質尾盤',
      desc: '2.7g 超重三階平底＋16 齒大齒輪，姿態補正能力極強，兼顧重擊爆發與優異尾盤穩定。',
      mod: { atk: 14, def: 10, sta: 9, dash: 14, burst: 14, lad: 14 }
    },
    {
      id: 'K', name: 'K 踢擊軸', en: 'Kick', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/K.webp',
      tag: '六角突擊',
      desc: '結合六角穩定輪廓與平底推進的進階強攻平衡軸，衝擊時姿態不亂且爆發力強！',
      mod: { atk: 15, def: 9, sta: 8, dash: 15, burst: 14, lad: 9 }
    },
    {
      id: 'E', name: 'E 升降軸', en: 'Elevate', type: 'balance', weight: 3.1, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/E.webp',
      tag: '逆旋 LAD 神軸',
      desc: '俗稱飛盤軸／升降軸，寬大圓盤裙邊重達 3.1g！搭左旋青龍具備無敵尾盤吸轉（LAD）反殺能力。',
      mod: { atk: 8, def: 6, sta: 14, dash: 10, burst: -8, lad: 22 }
    },
    {
      id: 'T', name: 'T 錐軸', en: 'Taper', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/T.webp',
      tag: '持久強攻',
      desc: '斜切平底錐形設計，兼具高速攻擊性與比平軸更優秀的尾盤姿態回復力。',
      mod: { atk: 13, def: 6, sta: 8, dash: 13, burst: 14, lad: 8 }
    },
    {
      id: 'HT', name: 'HT 高錐軸', en: 'High Taper', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 1,
      img: './assets/parts/bits/HT.webp',
      tag: '高位強攻',
      desc: '拉高 1mm 的錐軸，強化由上往下的鎮壓打點，適合地獄鎖鏈或高位強攻配置。',
      mod: { atk: 12, def: 7, sta: 8, dash: 11, burst: 12, lad: 7 }
    },
    {
      id: 'U', name: 'U 聯合軸', en: 'Unite', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/U.webp',
      tag: '圓滑平衡',
      desc: '平底結合圓球中心，比 P 軸轉場更順滑，適合中盤駐守兼反擊的平衡型機體。',
      mod: { atk: 10, def: 10, sta: 12, dash: 10, burst: 14, lad: 11 }
    },
    {
      id: 'GP', name: 'GP 齒輪尖點', en: 'Gear Point', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/GP.webp',
      tag: '強衝尖點',
      desc: '齒輪延伸至底部的尖點軸，斜射時比 P 軸更容易爆發強力 X 衝刺。',
      mod: { atk: 13, def: 7, sta: 8, dash: 15, burst: 14, lad: 8 }
    },
    {
      id: 'TP', name: 'TP 變形尖點', en: 'Trans Point', type: 'balance', weight: 2.5, teeth: 12, thickCollar: true, heightMod: 0,
      img: './assets/parts/bits/TP.webp',
      tag: '雙高度變形',
      desc: '在軌道加速衝刺時能自動切換高低模式！對戰中動態改變打點高度的特殊軸心。',
      mod: { atk: 12, def: 8, sta: 9, dash: 13, burst: 14, lad: 9 }
    },

    // DEFENSE BITS
    {
      id: 'UN', name: 'UN 下沉針軸', en: 'Under Needle', type: 'defense', weight: 1.9, teeth: 12, thickCollar: false, heightMod: -2,
      img: './assets/parts/bits/UN.webp',
      tag: '極低駐防',
      desc: '大幅壓低高度的尖針底，將整顆陀螺壓至貼盤防禦姿態，極難被攻擊手由下方掀飛。',
      mod: { atk: 0, def: 18, sta: 13, dash: -4, burst: -2, lad: 8 }
    },
    {
      id: 'HN', name: 'HN 高針軸', en: 'High Needle', type: 'defense', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 1,
      img: './assets/parts/bits/HN.webp',
      tag: '高位反震',
      desc: '拉高整體打點的反制針軸，斜角承受撞擊後較不易被擠出盤外。',
      mod: { atk: 2, def: 15, sta: 11, dash: -6, burst: -4, lad: 6 }
    },
    {
      id: 'D', name: 'D 圓點軸', en: 'Dot', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/D.webp',
      tag: '多點防滑',
      desc: '針底周圍環繞多顆止滑凸點，受撞傾斜瞬間立刻剎車止滑，防擊飛表現相當出色。',
      mod: { atk: 0, def: 16, sta: 12, dash: -5, burst: -3, lad: 9 }
    },
    {
      id: 'GN', name: 'GN 齒輪針軸', en: 'Gear Needle', type: 'defense', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/GN.webp',
      tag: '反擊針軸',
      desc: '獅王盾（雄獅紋章）原裝防禦軸，齒輪延伸到底端使其受撞後能咬軌反擊，不再只被動挨打。',
      mod: { atk: 4, def: 14, sta: 10, dash: 2, burst: -4, lad: 6 }
    },
    {
      id: 'N', name: 'N 針軸', en: 'Needle', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0,
      img: './assets/parts/bits/N.webp',
      tag: '標準定點',
      desc: '初代標準定點防禦針軸，穩居盤心不動如山，但抗側面強襲較弱於 HN／H 軸。',
      mod: { atk: -2, def: 13, sta: 12, dash: -8, burst: -6, lad: 5 }
    }
  ],

  META_COMBOS: [
    {
      blade: 'wizard-rod', ratchet: '9-60', bit: 'B', tier: 'T0', source: 'WBO / Metabeys 冠軍常客',
      role: '環境最強持久錨點',
      note: '以最小暴露固鎖 9-60 彌補球軸細軸頸弱點，壓制全場持久對局。'
    },
    {
      blade: 'phoenix-wing', ratchet: '3-60', bit: 'R', tier: 'T0', source: 'BeybladeHub 熱門 #1',
      role: '穩健連段強攻王',
      note: '紅鳳凰三羽刃與 3-60 重心對齊，搭 R 軸可打出多次精準 X 衝刺不易自爆。'
    },
    {
      blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E', tier: 'T0', source: 'Metabeys 逆旋霸主',
      role: '左旋尾盤吸轉殺手',
      note: '左旋青龍搭升降軸，最能穩定在持久尾盤擊敗神杖 9-60B 的逆旋神配置。'
    },
    {
      blade: 'shark-scale', ratchet: '3-60', bit: 'LR', tier: 'T0', source: 'Metabeys 新世代強攻',
      role: '低空高壓連擊手',
      note: '鋼鱗鯊持續高壓追擊能力極強，搭 LR 軸能貼盤切入各種重型持久陣。'
    },
    {
      blade: 'wizard-rod', ratchet: '9-60', bit: 'H', tier: 'T0', source: 'GoShoot / WBO 頂尖防反',
      role: '防爆鐵壁持久',
      note: '神杖換上粗軸頸六角軸後幾乎免疫快攻擊爆，同時保有壓倒性持久力。'
    },
    {
      blade: 'silver-wolf', ratchet: '3-80', bit: 'FB', tier: 'T1', source: 'Bey Companion 熱門榜',
      role: '高位卸力持久防禦',
      note: '銀狼利用 80 高度讓自由旋轉環迎戰攻擊型撞擊，搭配自由球大幅減少磨耗。'
    },
    {
      blade: 'impact-drake', ratchet: '7-60', bit: 'LR', tier: 'T1', source: 'Metabeys 重擊強攻',
      role: '48g 級超重低空推土機',
      note: '橡膠龍＋7.1g 超重固鎖＋低突襲結合，瞬間爆發力冠絕全場。'
    },
    {
      blade: 'tyranno-beat', ratchet: '5-60', bit: 'P', tier: 'T1', source: 'WBO 平衡常勝軍',
      role: '攻守切換全能反打',
      note: '紅暴龍依對手發射角度切換猛攻或穩守中盤，極少遇到絕對天敵。'
    },
    {
      blade: 'scorpio-spear', ratchet: '0-70', bit: 'K', tier: 'T1', source: 'UX 重裝平衡代表',
      role: '48.7g 超重模式切換',
      note: '近 40g 毒蠍長矛搭無刃重環 0-70 與踢擊軸，攻守轉換時重心極穩。'
    },
    {
      blade: 'dran-buster', ratchet: '1-60', bit: 'LF', tier: 'T1', source: 'BeybladeHub 一擊流',
      role: '極致偏心一發入魂',
      note: '大刀對齊 1-60 單凸刃，開局前 3 秒具備擊飛任何持久王的爆發力。'
    },
    {
      blade: 'leon-crest', ratchet: '7-60', bit: 'H', tier: 'T1', source: '社群鐵壁防禦王',
      role: '超厚壁防反堡壘',
      note: '獅王盾厚實七角護甲搭超重 7-60 與六角防爆軸，硬吃猛攻不動如山。'
    },
    {
      blade: 'unicorn-sting', ratchet: '9-60', bit: 'B', tier: 'T1', source: 'WBO 經典穩定奇兵',
      role: '以柔克剛反打持久',
      note: '獨角獸半圓防禦＋半銳反擊刃形配 9-60B，在長局與對攻之間進退自如。'
    }
  ],

  DECK_PRESETS: [
    {
      id: 'meta-standard',
      title: '🏆 環境王道均衡陣',
      subtitle: '紅鳳凰＋神杖＋橡膠龍（2攻 1持）',
      badge: '最推薦全能陣',
      combos: [
        { blade: 'phoenix-wing', ratchet: '3-60', bit: 'R' },
        { blade: 'wizard-rod', ratchet: '9-60', bit: 'B' },
        { blade: 'impact-drake', ratchet: '7-60', bit: 'LR' }
      ]
    },
    {
      id: 'spin-steal',
      title: '🌀 逆旋吸轉奇襲陣',
      subtitle: '左旋青龍＋防爆神杖＋鋼鱗鯊',
      badge: '錦標賽高階主流',
      combos: [
        { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E' },
        { blade: 'wizard-rod', ratchet: '9-60', bit: 'H' },
        { blade: 'shark-scale', ratchet: '3-60', bit: 'LR' }
      ]
    },
    {
      id: 'iron-wall',
      title: '🛡️ 鐵壁持久反打陣',
      subtitle: '獅王盾＋銀狼＋低球神杖（2持 1防）',
      badge: '穩紮穩打控場派',
      combos: [
        { blade: 'leon-crest', ratchet: '7-60', bit: 'H' },
        { blade: 'silver-wolf', ratchet: '3-80', bit: 'FB' },
        { blade: 'wizard-rod', ratchet: '9-60', bit: 'LO' }
      ]
    },
    {
      id: 'hyper-aggro',
      title: '⚡ 極限速攻爆發陣',
      subtitle: '大刀＋空力天馬＋紅暴龍（3攻爆發）',
      badge: '爽快擊飛流派',
      combos: [
        { blade: 'dran-buster', ratchet: '1-60', bit: 'LF' },
        { blade: 'aero-pegasus', ratchet: '3-60', bit: 'R' },
        { blade: 'tyranno-beat', ratchet: '5-60', bit: 'P' }
      ]
    }
  ]
};
