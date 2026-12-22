// BEYBLADE X 全系列完整資料庫（61 戰刃 × 12 CX輔助刃 × 31 固鎖 × 43 軸心，共 147 張實物零件透明圖）
// 涵蓋系列：BX（基礎線）、UX（獨特線）、CX（客製多層線）、X-Over（跨世代經典復刻）
// 名稱與俗稱全面對齊台灣 GoShoot、巴哈姆特、FB 戰鬥陀螺 X 社團網路常用用語

window.BEY_DATA = {
  TYPES: {
    all: {
      id: 'all', name: '全部類型', en: 'All', icon: '🌟',
      strategy: '<strong>全系列總覽模式：</strong>已收錄 <strong>BX、UX、CX（客製線含輔助刃）與 X-Over（復刻經典）</strong>共 61 款戰刃。點選任一戰刃即可自動跳轉至固鎖與軸心推薦介面！'
    },
    attack: {
      id: 'attack', name: '攻擊型', en: 'Attack', icon: '⚔️',
      strategy: '<strong>攻擊型配裝心法：</strong>核心目標是發揮 <strong>X-Dash 極限衝刺</strong>與高爆發擊飛。優先選用 <strong>60/55 低重心固鎖（3-60 / 1-60 / 7-60 / 4-55）</strong>，軸心首選 <strong>LR（低突襲）、R（突襲）、LF（低平）、UF（下沉平）、V（漩渦）</strong>；CX 系列推薦搭配 <strong>S / A / J / H 輔助刃</strong>。'
    },
    stamina: {
      id: 'stamina', name: '持久型', en: 'Stamina', icon: '⏳',
      strategy: '<strong>持久型配裝心法：</strong>核心目標是穩居中盤並以旋轉耐力獲勝。強烈推薦 <strong>9-60 / 5-60 / 0-70 / 3-80</strong> 防爆或卸力固鎖，軸心首選 <strong>B（球軸）、FB（自由球）、LO（低小球）、WB（圍牆球）、G（滑行）</strong>；CX 系列推薦搭配 <strong>W（巨輪）/ F（自由）/ R（圓環）輔助刃</strong>。'
    },
    defense: {
      id: 'defense', name: '防禦型', en: 'Defense', icon: '🛡️',
      strategy: '<strong>防禦型配裝心法：</strong>核心目標是硬吃強攻不被擊飛並反震對手。推薦厚重防爆 <strong>7-60 / 9-60 / 0-80 / 6-80</strong>，軸心首選 <strong>H（六角）、UN（下沉針）、W（楔形）、D（圓點）、HN（高針）</strong>；CX 系列推薦搭配 <strong>B（護盾）/ W（巨輪）/ H（重裝）輔助刃</strong>。'
    },
    balance: {
      id: 'balance', name: '平衡型', en: 'Balance', icon: '⚖️',
      strategy: '<strong>平衡型配裝心法：</strong>可依發射角度自由切換猛攻或中盤穩守。推薦 <strong>5-60 / 9-60 / 3-60 / 7-60</strong>，軸心首選 <strong>P（尖點）、L（水平）、K（踢擊）、T（錐軸）、U（聯合）、TK（變形踢擊）</strong>；CX 系列推薦 <strong>T（翻轉）/ M（厚重）/ H（重裝）輔助刃</strong>。'
    }
  },

  LINES: {
    all: { id: 'all', label: '全部系列' },
    BX: { id: 'BX', label: 'BX 基礎' },
    UX: { id: 'UX', label: 'UX 獨特' },
    CX: { id: 'CX', label: 'CX 客製' },
    XOVER: { id: 'XOVER', label: 'X-Over 復刻' }
  },

  // ================= CX 專屬輔助刃 (12) =================
  ASSISTS: [
    {
      id: 'W', name: 'W 巨輪輔助刃', en: 'Wheel', type: 'stamina', weight: 7.2, heightMod: 0,
      img: './assets/parts/assists/W.webp', tag: '超重神輔助',
      bestFor: ['stamina', 'defense', 'balance', 'attack'],
      desc: '公認 CX 最強輔助刃！超重圓潤大外徑大幅增加整體質量與持久遠心力，防反與續航皆頂級。',
      mod: { atk: 4, def: 12, sta: 14, dash: 2, burst: 8, lad: 12 }
    },
    {
      id: 'H', name: 'H 重裝輔助刃', en: 'Heavy', type: 'balance', weight: 7.4, heightMod: 0,
      img: './assets/parts/assists/H.webp', tag: '金屬增重',
      bestFor: ['attack', 'balance', 'defense'],
      desc: '帝王威能原裝超重輔助刃，將整體重量推上新高度，對撞衝擊力極為驚人。',
      mod: { atk: 12, def: 10, sta: 4, dash: 6, burst: 8, lad: 6 }
    },
    {
      id: 'S', name: 'S 斬擊輔助刃', en: 'Slash', type: 'attack', weight: 4.8, heightMod: 0,
      img: './assets/parts/assists/S.webp', tag: '三刃斬擊',
      bestFor: ['attack', 'balance'],
      desc: '蒼龍勇氣原裝三刃銳利輔助刃，外緣斜切可強化連擊與上挑打擊效果。',
      mod: { atk: 10, def: 2, sta: 0, dash: 8, burst: 4, lad: 2 }
    },
    {
      id: 'A', name: 'A 強襲輔助刃', en: 'Assault', type: 'attack', weight: 5.1, heightMod: 0,
      img: './assets/parts/assists/A.webp', tag: '高速重擊',
      bestFor: ['attack'],
      desc: '天馬爆擊原裝三翼強襲輔助刃，外張刃角能將高速動能直接轉化為強力擊飛。',
      mod: { atk: 12, def: 2, sta: -2, dash: 10, burst: 4, lad: 0 }
    },
    {
      id: 'J', name: 'J 鋸齒輔助刃', en: 'Jaggy', type: 'attack', weight: 5.0, heightMod: 0,
      img: './assets/parts/assists/J.webp', tag: '九齒連打',
      bestFor: ['attack', 'balance'],
      desc: '九尾妖狐原裝連續鋸齒輔助刃，密集刃齒在高速繞盤中能持續削弱敵人轉速。',
      mod: { atk: 9, def: 5, sta: 3, dash: 7, burst: 5, lad: 4 }
    },
    {
      id: 'F', name: 'F 自由輔助刃', en: 'Free', type: 'stamina', weight: 5.5, heightMod: 0,
      img: './assets/parts/assists/F.webp', tag: '自由卸力',
      bestFor: ['stamina', 'defense'],
      desc: '銀狼狩獵原裝自由旋轉輔助環，可獨立旋轉卸除側面撞擊力，保護持久轉速。',
      mod: { atk: 0, def: 11, sta: 12, dash: 0, burst: 7, lad: 10 }
    },
    {
      id: 'R', name: 'R 圓環輔助刃', en: 'Round', type: 'stamina', weight: 4.9, heightMod: 0,
      img: './assets/parts/assists/R.webp', tag: '圓滑持久',
      bestFor: ['stamina', 'balance'],
      desc: '魔導至尊原裝平滑圓形輔助刃，低阻圓周設計專為延長尾盤旋轉耐力而生。',
      mod: { atk: 0, def: 7, sta: 11, dash: 0, burst: 6, lad: 9 }
    },
    {
      id: 'B', name: 'B 護盾輔助刃', en: 'Bumper', type: 'defense', weight: 5.2, heightMod: 0,
      img: './assets/parts/assists/B.webp', tag: '厚壁防反',
      bestFor: ['defense', 'balance'],
      desc: '英仙幽冥原裝厚壁防撞輔助刃，大幅緩衝快攻猛撞並穩定機身姿態。',
      mod: { atk: 2, def: 12, sta: 6, dash: 0, burst: 8, lad: 6 }
    },
    {
      id: 'T', name: 'T 翻轉輔助刃', en: 'Turn', type: 'balance', weight: 5.1, heightMod: 0,
      img: './assets/parts/assists/T.webp', tag: '正反切換',
      bestFor: ['balance', 'attack', 'defense'],
      desc: '地獄收割者原裝雙面反轉輔助刃，翻面安裝可自由切換「反擊攻」或「卸力防」模式！',
      mod: { atk: 7, def: 8, sta: 5, dash: 5, burst: 6, lad: 6 }
    },
    {
      id: 'M', name: 'M 厚重輔助刃', en: 'Massive', type: 'defense', weight: 5.8, heightMod: 0,
      img: './assets/parts/assists/M.webp', tag: '厚實下壓',
      bestFor: ['defense', 'balance', 'attack'],
      desc: '塊狀厚實增重輪廓，強化整體防飛穩定度與中盤對撞支撐力。',
      mod: { atk: 7, def: 11, sta: 4, dash: 3, burst: 7, lad: 5 }
    },
    {
      id: 'C', name: 'C 衝鋒輔助刃', en: 'Charge', type: 'attack', weight: 5.0, heightMod: 0,
      img: './assets/parts/assists/C.webp', tag: '重角衝撞',
      bestFor: ['attack', 'defense'],
      desc: '具備前傾厚角設計，配合低重心固鎖能提升正面對撞的爆發反震。',
      mod: { atk: 10, def: 6, sta: 1, dash: 7, burst: 5, lad: 2 }
    },
    {
      id: 'V', name: 'V 垂直輔助刃', en: 'Vertical', type: 'balance', weight: 4.9, heightMod: 0,
      img: './assets/parts/assists/V.webp', tag: '斜角反打',
      bestFor: ['balance', 'attack'],
      desc: '帶有垂直折角立面，擅長攔截斜射對手並將對方彈離盤心。',
      mod: { atk: 8, def: 7, sta: 3, dash: 6, burst: 5, lad: 4 }
    }
  ],

  BLADES: [
    // ================= ATTACK =================
    {
      id: 'phoenix-wing', code: 'BX-23', name: '鳳凰飛翼', aka: '紅鳳凰 / 鳳凰', en: 'Phoenix Wing', type: 'attack', line: 'BX', spin: 'R', weight: 38.8, tier: 'S+',
      img: './assets/parts/blades/phoenix-wing.webp', stock: { ratchet: '9-60', bit: 'GF' },
      features: ['金屬紅烤漆', '三羽重攻', '38g級重甲'],
      release: 'BX-23 豪華組（附旋風發射器）', launcher: '旋風發射器／長拉條發射器',
      desc: '環境頂級重裝強攻，三片厚重紅漆金屬羽刃兼具超高擊飛力與優異中盤續航。',
      stats: { atk: 94, def: 72, sta: 64, dash: 88, burst: 82, lad: 60 },
      preferredRatchets: ['3-60', '7-70', '9-60', '1-60', '5-60', '7-60'],
      preferredBits: ['R', 'LR', 'P', 'L', 'LF', 'K', 'GF', 'F'],
      launchTip: '15° 微斜大力發射，控速搶軌道連段 X 衝刺',
      matchupTip: '克制多數中高重心機體；留意極低位持久防反'
    },
    {
      id: 'aero-pegasus', code: 'UX-00', name: '空力天馬', aka: '天馬 / 飛馬', en: 'Aero Pegasus', type: 'attack', line: 'UX', spin: 'R', weight: 38.3, tier: 'S+',
      img: './assets/parts/blades/aero-pegasus.webp', stock: { ratchet: '3-70', bit: 'A' },
      features: ['雙層金屬烤漆', 'UX外重心', '稀有限定'],
      release: 'UX-00 官方 App 抽獎限定', launcher: '長拉條發射器（極限初速）',
      desc: 'UX 外重心三翼飛刃，雙層金屬塗裝極為緊湊，高機動連擊與留存力極強。',
      stats: { atk: 95, def: 70, sta: 68, dash: 92, burst: 84, lad: 66 },
      preferredRatchets: ['7-60', '1-60', '3-60', '1-70', '9-60', '6-60'],
      preferredBits: ['L', 'LR', 'R', 'K', 'LF', 'P', 'A'],
      launchTip: '平射或微前傾強拉，發揮 UX 外緣慣性重擊',
      matchupTip: '全環境頂級先鋒；內戰考驗發射穩定度'
    },
    {
      id: 'shark-scale', code: 'UX-15', name: '鮫鯊狂鱗', aka: '鋼鱗鯊 / 新鯊魚', en: 'Shark Scale', type: 'attack', line: 'UX', spin: 'R', weight: 37.8, tier: 'S+',
      img: './assets/parts/blades/shark-scale.webp', stock: { ratchet: '4-55', bit: 'LR' },
      features: ['超低空貼盤', '連續高壓攻擊', 'UX外重心'],
      release: 'UX-15 鮫鯊狂鱗套組', launcher: '長拉條發射器／旋風發射器',
      desc: '次世代高壓持續進攻戰刃，兼具低位掀翻與全場連續壓制力，賽場極高選用率。',
      stats: { atk: 96, def: 66, sta: 62, dash: 93, burst: 82, lad: 58 },
      preferredRatchets: ['7-60', '3-60', '7-70', '1-70', '1-60', '6-60', '4-55'],
      preferredBits: ['LR', 'R', 'UF', 'LF', 'FB', 'L', 'K'],
      launchTip: '中斜度全力發射，保持連續貼盤追擊節奏',
      matchupTip: '專剋持久單核陣容，持續輸出不易一招熄火'
    },
    {
      id: 'cobalt-dragoon', code: 'BX-34', name: '蒼穹龍騎士', aka: '左旋青龍 / 龍騎', en: 'Cobalt Dragoon', type: 'attack', line: 'BX', spin: 'L', weight: 38.0, tier: 'S+',
      img: './assets/parts/blades/cobalt-dragoon.webp', stock: { ratchet: '2-60', bit: 'C' },
      features: ['左迴旋', '四刃龍首', '逆旋吸轉王'],
      release: 'BX-34 豪華組（附左旋發射器）', launcher: '左旋專用旋風發射器',
      desc: '人氣左迴旋四刃龍首！既能走暴力強攻，搭配 E（升降軸）更能稱霸逆旋吸轉尾盤。',
      stats: { atk: 88, def: 68, sta: 78, dash: 82, burst: 76, lad: 95 },
      preferredRatchets: ['5-60', '9-60', '7-60', '1-60', '3-60', '2-60'],
      preferredBits: ['E', 'L', 'LR', 'R', 'P', 'C'],
      launchTip: '搭 E 軸採穩定平射吸轉；搭 LR 軸採全力猛攻',
      matchupTip: '搭 E 軸專門逆轉右旋持久王者魔導神杖！'
    },
    {
      id: 'meteor-dragoon', code: 'UX-17', name: '隕星龍騎士', aka: '隕石青龍 / UX左旋龍', en: 'Meteor Dragoon', type: 'attack', line: 'UX', spin: 'L', weight: 38.6, tier: 'S+',
      img: './assets/parts/blades/meteor-dragoon.webp', stock: { ratchet: '7-60', bit: 'E' },
      features: ['左迴旋', 'UX外重心強化', '逆旋新王'],
      release: 'UX-17 左旋豪華組（附左旋發射器）', launcher: '左旋專用長拉條／旋風發射器',
      desc: 'UX 世代進化的左迴旋神龍！外緣配重更集中，兼具兇猛逆旋重擊與頂級尾盤吸轉能力。',
      stats: { atk: 92, def: 72, sta: 80, dash: 86, burst: 80, lad: 94 },
      preferredRatchets: ['9-60', '7-60', '5-60', '1-60', '3-60'],
      preferredBits: ['E', 'L', 'LR', 'R', 'P', 'K'],
      launchTip: '搭 E 軸穩轉吸能；搭 LR/L 軸可正面硬拆右旋強攻',
      matchupTip: '與蒼穹龍騎士並列左旋雙雄，對持久陣威脅極大'
    },
    {
      id: 'pegasus-blast', code: 'CX-07', name: '天馬爆擊', aka: 'CX天馬 / 爆擊天馬', en: 'Pegasus Blast', type: 'attack', line: 'CX', spin: 'R', weight: 35.4, tier: 'S+',
      img: './assets/parts/blades/pegasus-blast.webp', stock: { assist: 'A', ratchet: '3-60', bit: 'T' },
      features: ['CX三層客製', '超重三翼強襲', '金屬烤漆'],
      release: 'CX-07 天馬爆擊豪華組', launcher: '長拉條發射器（高轉速爆發）',
      desc: 'CX 客製線頂級攻擊主戰刃！疊加 W 或 H 輔助刃後總重直逼 42g+，砸擊威力冠絕全場！',
      stats: { atk: 96, def: 70, sta: 64, dash: 92, burst: 82, lad: 62 },
      preferredAssists: ['A', 'H', 'W', 'S', 'J'],
      preferredRatchets: ['3-60', '7-60', '1-60', '9-60', '5-60'],
      preferredBits: ['LR', 'R', 'L', 'K', 'T', 'LF', 'V'],
      launchTip: '搭配 H/A 輔助刃與 LR 軸，全力斜射爆發重擊',
      matchupTip: 'CX 賽場最熱門重攻核心，質量優勢碾壓輕量機'
    },
    {
      id: 'dran-brave', code: 'CX-01', name: '蒼龍勇氣', aka: 'CX蒼龍 / 勇氣龍', en: 'Dran Brave', type: 'attack', line: 'CX', spin: 'R', weight: 33.8, tier: 'S',
      img: './assets/parts/blades/dran-brave.webp', stock: { assist: 'S', ratchet: '6-60', bit: 'V' },
      features: ['CX三層客製', 'CX初號主角機', '原裝附 V 漩渦軸'],
      release: 'CX-01 起始入門組（附拉條發射器）', launcher: '長拉條發射器',
      desc: 'CX 客製世代主角首發機！三片厚重勇氣龍刃可自由換裝輔助刃，原裝配 S6-60V。',
      stats: { atk: 93, def: 64, sta: 58, dash: 91, burst: 80, lad: 56 },
      preferredAssists: ['S', 'H', 'A', 'J', 'W'],
      preferredRatchets: ['3-60', '6-60', '1-60', '7-60', '5-60'],
      preferredBits: ['LR', 'R', 'V', 'LF', 'K', 'F'],
      launchTip: '15° 斜射發揮 V 漩渦軸的高速極限衝刺',
      matchupTip: '換裝 H 或 W 輔助刃後質量大增，實戰壓制力大幅躍升'
    },
    {
      id: 'fox-brush', code: 'CX-06', name: '九尾妖狐', aka: '白狐 / CX狐狸', en: 'Fox Brush', type: 'attack', line: 'CX', spin: 'R', weight: 33.2, tier: 'A+',
      img: './assets/parts/blades/fox-brush.webp', stock: { assist: 'J', ratchet: '9-70', bit: 'GR' },
      features: ['CX三層客製', '連擊妖狐刃', '原裝附 GR 齒輪突襲'],
      release: 'CX-06 隨機強化組（九尾系列）', launcher: '旋風發射器（連段控盤）',
      desc: '極具人氣的白狐 CX 戰刃！搭配 J 鋸齒輔助刃與 GR 軸能進行極高速多段軌道連擊。',
      stats: { atk: 89, def: 64, sta: 62, dash: 91, burst: 78, lad: 60 },
      preferredAssists: ['J', 'S', 'A', 'W', 'H'],
      preferredRatchets: ['3-60', '9-60', '9-70', '6-60', '5-60'],
      preferredBits: ['GR', 'LR', 'R', 'L', 'P', 'V'],
      launchTip: '中斜度高速發射，靠 GR/LR 軸連續追擊敵方',
      matchupTip: '高機動連段型 CX 強攻，外型與戰力兼具'
    },
    {
      id: 'impact-drake', code: 'UX-11', name: '衝擊龍神', aka: '橡膠龍 / 衝擊飛龍', en: 'Impact Drake', type: 'attack', line: 'UX', spin: 'R', weight: 39.1, tier: 'S',
      img: './assets/parts/blades/impact-drake.webp', stock: { ratchet: '9-60', bit: 'LR' },
      features: ['橡膠接觸面', '39g級超重', 'UX外重心'],
      release: 'UX-11 豪華組（附旋風發射器）', launcher: '長拉條發射器（全力爆發）',
      desc: '超重 39g 搭配四塊高摩擦橡膠戰刃，前段接觸瞬間可暴力彈飛重型對手。',
      stats: { atk: 98, def: 68, sta: 48, dash: 90, burst: 80, lad: 45 },
      preferredRatchets: ['7-60', '9-60', '1-60', '3-60', '5-60'],
      preferredBits: ['LR', 'R', 'LF', 'UF', 'L', 'K', 'F', 'RA'],
      launchTip: '全力斜射直切中心，於前 5 秒高轉速決勝負',
      matchupTip: '專殺持久型魔導神杖；尾盤橡膠摩擦耗轉較快'
    },
    {
      id: 'dran-buster', code: 'UX-01', name: '蒼龍爆刃', aka: '大刀 / 爆刃', en: 'Dran Buster', type: 'attack', line: 'UX', spin: 'R', weight: 36.8, tier: 'S',
      img: './assets/parts/blades/dran-buster.webp', stock: { ratchet: '1-60', bit: 'A' },
      features: ['極致偏心單大劍', '一擊必殺', 'UX外重心'],
      release: 'UX-01 入門組（附拉條發射器）', launcher: '長拉條發射器（最大轉速）',
      desc: '極致偏心單大劍造型，將全部動能集中於單側刃尖，一發入魂極限擊飛！',
      stats: { atk: 99, def: 52, sta: 42, dash: 94, burst: 74, lad: 40 },
      preferredRatchets: ['1-60', '3-60', '5-60', '9-60'],
      preferredBits: ['LF', 'UF', 'LR', 'F', 'A', 'R', 'GF'],
      launchTip: '將 1-60 單凸刃對齊大劍尖端，全速逆斜拉射',
      matchupTip: '一擊破防魔導神杖與銀狼；空大後耐力極低'
    },
    {
      id: 'wyvern-hover', code: 'UX-US', name: '懸浮飛龍', aka: '洋芋片 / 飛龍星翼', en: 'Hover Wyvern', type: 'attack', line: 'UX', spin: 'R', weight: 35.8, tier: 'S+',
      img: './assets/parts/blades/wyvern-hover.webp', stock: { ratchet: '3-85', bit: 'N' },
      features: ['2025世界冠軍用機', '不規則長橢圓強攻', '極限反殺王'],
      release: '國際對戰套組限定機體（世界賽神刃）', launcher: '長拉條發射器（低位猛衝）',
      desc: '2025 東京世界大賽公開組冠軍隊伍核心！獨特長橢圓打擊點能打出超乎想像的反彈與邊緣逆轉。',
      stats: { atk: 96, def: 68, sta: 58, dash: 91, burst: 80, lad: 54 },
      preferredRatchets: ['9-60', '1-60', '7-60', '3-60', '5-60'],
      preferredBits: ['R', 'K', 'LR', 'LF', 'P', 'L'],
      launchTip: '2025 世界冠軍配法 9-60R 或 1-60K，斜射切入發揮極限反殺',
      matchupTip: '換掉原裝 3-85N 後躍升世界冠軍級別 T0 奇兵強攻！'
    },
    {
      id: 'cobalt-drake', code: 'BX-00', name: '蒼穹龍神', aka: '鈷藍龍 / 初代神獸', en: 'Cobalt Drake', type: 'attack', line: 'BX', spin: 'R', weight: 38.1, tier: 'S',
      img: './assets/parts/blades/cobalt-drake.webp', stock: { ratchet: '4-60', bit: 'F' },
      features: ['金屬藍烤漆', '四刃重擊', '稀有限定'],
      release: 'BX-00 官方 App 抽獎限定（初代神獸）', launcher: '長拉條發射器／旋風發射器',
      desc: '經典 38g 厚重四刃金屬藍龍，兼具高密度重擊與紮實圓潤反打能力。',
      stats: { atk: 93, def: 74, sta: 64, dash: 88, burst: 80, lad: 60 },
      preferredRatchets: ['5-60', '3-60', '9-60', '7-60', '4-60'],
      preferredBits: ['R', 'LR', 'P', 'F', 'L', 'T'],
      launchTip: '中高速微斜發射，用 38g 四刃連續重槌對手',
      matchupTip: '紮實對撞能力極佳；入手門檻高屬收藏與實戰雙珍品'
    },
    {
      id: 'tyranno-roar', code: 'BX-US', name: '暴龍咆哮', aka: '咆哮暴龍 / 藍鳳凰模', en: 'Tyranno Roar', type: 'attack', line: 'BX', spin: 'R', weight: 36.4, tier: 'S',
      img: './assets/parts/blades/tyranno-roar.webp', stock: { ratchet: '9-60', bit: 'GF' },
      features: ['鳳凰飛翼改模重刃', '高CP值強攻', '附 9-60'],
      release: 'BX 增強包（與鳳凰飛翼同系模具）', launcher: '旋風發射器／長拉條發射器',
      desc: '採用與鳳凰飛翼相近的三羽重攻結構，重量紮實且附帶 9-60 固鎖，性價比超高！',
      stats: { atk: 91, def: 70, sta: 62, dash: 88, burst: 82, lad: 58 },
      preferredRatchets: ['3-60', '9-60', '5-60', '1-60', '7-60'],
      preferredBits: ['R', 'LR', 'P', 'LF', 'GF', 'L'],
      launchTip: '與鳳凰飛翼相同，微斜大力發射連段 X 衝刺',
      matchupTip: '3on3 比賽可與鳳凰飛翼同時上場的雙重攻好選擇！'
    },
    {
      id: 'shark-edge', code: 'BX-14', name: '鮫鯊鋒鰭', aka: '紫鯊 / 初代鯊魚', en: 'Shark Edge', type: 'attack', line: 'BX', spin: 'R', weight: 34.6, tier: 'A+',
      img: './assets/parts/blades/shark-edge.webp', stock: { ratchet: '3-60', bit: 'LF' },
      features: ['雙刃上挑', '低位爆裂狙擊'],
      release: 'BX-14 隨機強化組 Vol.1 頭獎', launcher: '長拉條發射器（低空強拉）',
      desc: '雙重銳利上挑鯊齒，專攻對手固鎖弱點，著名的超低空爆裂狙擊手。',
      stats: { atk: 92, def: 54, sta: 46, dash: 90, burst: 76, lad: 48 },
      preferredRatchets: ['3-60', '1-60', '4-55', '4-60', '5-60'],
      preferredBits: ['LF', 'UF', 'LR', 'F', 'R', 'A'],
      launchTip: '超低空切入，瞄準對手固鎖造成爆裂終結',
      matchupTip: '高爆裂擊殺細軸持久型；怕極重型正撞'
    },
    {
      id: 'dran-sword', code: 'BX-01', name: '蒼龍神劍', aka: '藍龍 / 初代蒼龍', en: 'Dran Sword', type: 'attack', line: 'BX', spin: 'R', weight: 35.1, tier: 'A',
      img: './assets/parts/blades/dran-sword.webp', stock: { ratchet: '3-60', bit: 'F' },
      features: ['X世代主角初號機', '三劍高速衝刺'],
      release: 'BX-01 起始入門組（附拉條發射器）', launcher: '長拉條發射器／旋風發射器',
      desc: '戰鬥陀螺 X 元祖主角機！三道上揚神劍刃搭配經典 3-60F，新手練習 X 衝刺的最佳教科書。',
      stats: { atk: 88, def: 60, sta: 54, dash: 90, burst: 78, lad: 52 },
      preferredRatchets: ['3-60', '5-60', '1-60', '9-60'],
      preferredBits: ['R', 'LR', 'F', 'LF', 'T', 'P'],
      launchTip: '微斜 10° 順發，體驗標準軌道加速切入',
      matchupTip: '平衡順手的新手必備強攻；面對 38g 級重機略吃虧'
    },
    {
      id: 'dran-dagger', code: 'BX-20', name: '蒼龍短劍', aka: '短劍龍 / 連擊龍', en: 'Dran Dagger', type: 'attack', line: 'BX', spin: 'R', weight: 34.8, tier: 'A',
      img: './assets/parts/blades/dran-dagger.webp', stock: { ratchet: '4-60', bit: 'R' },
      features: ['六連擊短刃', '原裝附 R 突襲軸'],
      release: 'BX-20 蒼龍短劍套組（3顆裝）', launcher: '旋風發射器（控場連擊）',
      desc: '六片密集連打小刃，專為配合 R（突襲軸）進行多段式軌道連擊而生。',
      stats: { atk: 84, def: 64, sta: 62, dash: 88, burst: 80, lad: 58 },
      preferredRatchets: ['3-60', '5-60', '9-60', '6-60', '4-60'],
      preferredBits: ['R', 'LR', 'T', 'P', 'LF'],
      launchTip: '穩定高速發射，靠連續 X 衝刺削弱敵方防線',
      matchupTip: '收錄神軸 R 的高價值套組；單發破壞力較溫和'
    },
    {
      id: 'crimson-garuda', code: 'BX-38', name: '緋紅迦樓羅', aka: '朱雀 / 紅鳥', en: 'Crimson Garuda', type: 'attack', line: 'BX', spin: 'R', weight: 35.4, tier: 'A',
      img: './assets/parts/blades/crimson-garuda.webp', stock: { ratchet: '4-70', bit: 'TP' },
      features: ['雙層不對稱翼刃', '原裝附 TP 變形軸'],
      release: 'BX-38 增強包（朱雀致敬機）', launcher: '旋風發射器／長拉條發射器',
      desc: '致敬經典四聖獸朱雀！傾斜多段翼刃可依軸心高度切換猛擊與拉打節奏。',
      stats: { atk: 86, def: 66, sta: 64, dash: 84, burst: 78, lad: 62 },
      preferredRatchets: ['3-60', '5-60', '7-60', '4-70', '9-60'],
      preferredBits: ['TP', 'P', 'R', 'LR', 'T', 'L'],
      launchTip: '依對手高度調整斜射角度，善用 TP 軸雙高度切換',
      matchupTip: '中盤游擊靈活；可當平衡反攻型使用'
    },
    // X-Over Attack Classics
    {
      id: 'dragoon-storm', code: 'BX-00', name: '初代青龍風暴', aka: '爆旋青龍 / 初代青龍', en: 'Dragoon Storm', type: 'attack', line: 'XOVER', spin: 'L', weight: 29.8, tier: 'B+',
      img: './assets/parts/blades/dragoon-storm.webp', stock: { ratchet: '4-60', bit: 'RA' },
      features: ['X-Over復刻', '無印爆旋主角', '左迴旋＋附RA橡膠軸'],
      release: 'BX-00 25週年紀念套組（X-Over Project）', launcher: '左旋專用發射器',
      desc: '經典初代爆旋陀螺木之宮龍愛機 X 世代復刻！左迴旋四刃原汁原味重現並附橡膠加速軸！',
      stats: { atk: 84, def: 52, sta: 52, dash: 86, burst: 70, lad: 72 },
      preferredRatchets: ['5-60', '1-60', '3-60', '4-60'],
      preferredBits: ['RA', 'LR', 'R', 'E', 'LF'],
      launchTip: '全力左旋拉射搶前段爆發，情懷與樂趣滿分',
      matchupTip: '復刻機重量偏輕，適合娛樂對戰與經典主題賽'
    },
    {
      id: 'storm-pegasis', code: 'BX-00', name: '暴風天馬', aka: '鋼鐵天馬 / 銀河天馬', en: 'Storm Pegasis', type: 'attack', line: 'XOVER', spin: 'R', weight: 31.8, tier: 'A',
      img: './assets/parts/blades/storm-pegasis.webp', stock: { ratchet: '3-70', bit: 'RA' },
      features: ['X-Over復刻', '鋼鐵戰魂主角', '原裝附RA橡膠軸'],
      release: 'BX-00 25週年紀念套組（X-Over Project）', launcher: '長拉條發射器',
      desc: '鋼鐵戰魂世代人氣主角鋼銀河的暴風天馬正式登陸 X 世代！三翼星爆暴走衝刺還原度滿點。',
      stats: { atk: 86, def: 56, sta: 52, dash: 90, burst: 74, lad: 50 },
      preferredRatchets: ['3-60', '1-60', '3-70', '5-60'],
      preferredBits: ['RA', 'LR', 'R', 'LF', 'F'],
      launchTip: '斜射切入盤心打出鋼鐵世代經典星爆衝擊',
      matchupTip: '換裝 3-60 LR 實戰手感比原裝穩健許多'
    },
    {
      id: 'lightning-ldrago', code: 'BX-00', name: '雷霆魔龍', aka: '鋼鐵左旋龍 / 龍牙', en: 'Lightning L-Drago', type: 'attack', line: 'XOVER', spin: 'L', weight: 33.8, tier: 'A',
      img: './assets/parts/blades/lightning-ldrago.webp', stock: { ratchet: '1-60', bit: 'F' },
      features: ['X-Over復刻', '鋼鐵戰魂左旋霸主', '強連打上挑三龍首'],
      release: 'BX-00 雷霆魔龍隨機包（上挑／連打兩型）', launcher: '左旋專用發射器',
      desc: '鋼鐵戰魂龍牙專屬左旋禁斷魔龍復刻！三龍首上挑刃搭 1-60 具備驚人逆旋爆發力。',
      stats: { atk: 88, def: 58, sta: 60, dash: 86, burst: 74, lad: 78 },
      preferredRatchets: ['1-60', '5-60', '9-60', '3-60'],
      preferredBits: ['LR', 'E', 'LF', 'F', 'L'],
      launchTip: '左旋全力猛攻或改搭 E 軸體驗經典吸收旋轉！',
      matchupTip: 'X-Over 復刻系列中實戰強度名列前茅的人氣機'
    },
    {
      id: 'xeno-xcalibur', code: 'BX-00', name: '異端聖劍', aka: '爆裂大劍 / 聖劍', en: 'Xeno Xcalibur', type: 'attack', line: 'XOVER', spin: 'R', weight: 35.6, tier: 'A+',
      img: './assets/parts/blades/xeno-xcalibur.webp', stock: { ratchet: '3-60', bit: 'GF' },
      features: ['X-Over復刻', '爆裂世代人氣大劍', '單點重擊'],
      release: 'BX-00 X-Over 爆裂世代復刻強化組', launcher: '長拉條發射器（附聖劍拉條）',
      desc: '爆裂世代最具代表性的一擊必殺聖劍復刻！巨劍刃尖搭配低重心固鎖破壞力驚人。',
      stats: { atk: 93, def: 54, sta: 46, dash: 92, burst: 74, lad: 44 },
      preferredRatchets: ['1-60', '3-60', '5-60', '7-60'],
      preferredBits: ['LF', 'LR', 'GF', 'F', 'R'],
      launchTip: '將 1-60 凸刃對齊聖劍尖端，一擊直接擊飛對手',
      matchupTip: '復刻機中重量高達 35.6g，實戰一擊威力逼近爆刃！'
    },

    // ================= STAMINA =================
    {
      id: 'wizard-rod', code: 'UX-03', name: '魔導神杖', aka: '神杖 / 黃棒', en: 'Wizard Rod', type: 'stamina', line: 'UX', spin: 'R', weight: 35.6, tier: 'S+',
      img: './assets/parts/blades/wizard-rod.webp', stock: { ratchet: '5-70', bit: 'DB' },
      features: ['超大外徑圓環', 'UX極致外重心', '當代持久王'],
      release: 'UX-03 增強包', launcher: '長拉條發射器（平射滿轉）',
      desc: '公認當代最強持久王者！UX 超大外徑圓環設計，遠心力與轉速留存無人能敵。',
      stats: { atk: 54, def: 84, sta: 99, dash: 58, burst: 74, lad: 92 },
      preferredRatchets: ['1-60', '9-60', '3-60', '5-60', '5-70', '0-70'],
      preferredBits: ['H', 'B', 'FB', 'LO', 'WB', 'O', 'G', 'DB'],
      launchTip: '強力平射搶佔中心，面對快攻微斜避開首波軌道',
      matchupTip: '制霸絕大多數持久內戰；注意左旋龍騎士 E 軸'
    },
    {
      id: 'silver-wolf', code: 'UX-08', name: '霜輝銀狼', aka: '銀狼', en: 'Silver Wolf', type: 'stamina', line: 'UX', spin: 'R', weight: 36.9, tier: 'S+',
      img: './assets/parts/blades/silver-wolf.webp', stock: { ratchet: '3-80', bit: 'FB' },
      features: ['自由旋轉卸力環', '36.9g重裝持久', 'UX外重心'],
      release: 'UX-08 入門組（附拉條發射器）', launcher: '長拉條發射器／旋風發射器',
      desc: '搭載「自由旋轉外環」的 UX 持久防禦神機，能有效卸除對手衝撞動能並反制持久。',
      stats: { atk: 60, def: 90, sta: 94, dash: 56, burst: 82, lad: 86 },
      preferredRatchets: ['9-60', '3-80', '0-80', '9-70', '5-60', '7-60'],
      preferredBits: ['FB', 'E', 'H', 'B', 'LO', 'WB', 'O'],
      launchTip: '中高速平射，利用 80 高重心讓自由旋轉環承接撞擊',
      matchupTip: '高重心可卸力鳳凰/衝擊；持久僅略遜魔導神杖'
    },
    {
      id: 'clock-mirage', code: 'UX-16', name: '時鐘幻影', aka: '時鐘 / 幻影鐘', en: 'Clock Mirage', type: 'stamina', line: 'UX', spin: 'R', weight: 37.2, tier: 'S+',
      img: './assets/parts/blades/clock-mirage.webp', stock: { ratchet: '9-65', bit: 'LO' },
      features: ['極致正圓鐘盤', 'UX外重心持久新星', '原裝附 9-65'],
      release: 'UX-16 時鐘幻影隨機強化包', launcher: '長拉條發射器（純平射）',
      desc: '外觀幾乎完美正圓的新世代 UX 持久巨頭！極高圓滑度與 37g 重量直接威脅魔導神杖王座。',
      stats: { atk: 52, def: 86, sta: 98, dash: 54, burst: 78, lad: 92 },
      preferredRatchets: ['4-55', '7-55', '9-65', '9-60', '5-60', '0-70'],
      preferredBits: ['LO', 'B', 'FB', 'H', 'WB', 'O'],
      launchTip: '全力穩定平射佔據盤心，靠超圓滑外周拖垮對手',
      matchupTip: '與魔導神杖並稱雙持久天花板，3on3 必備錨點'
    },
    {
      id: 'cerberus-flame', code: 'CX-08', name: '地獄三頭犬', aka: '炎獄三頭犬 / 三頭犬', en: 'Cerberus Flame', type: 'stamina', line: 'CX', spin: 'R', weight: 32.8, tier: 'S+',
      img: './assets/parts/blades/cerberus-flame.webp', stock: { assist: 'W', ratchet: '5-80', bit: 'WB' },
      features: ['CX三層客製', '原裝附神輔助 W 巨輪', '附 WB 圍牆球'],
      release: 'CX-08 隨機強化組 Vol.7 頭獎', launcher: '長拉條發射器（平射穩盤）',
      desc: 'CX 持久防禦頂點！自帶超重 W 巨輪輔助刃與 WB 圍牆球軸，合體重量突破 40g 大關！',
      stats: { atk: 60, def: 88, sta: 93, dash: 56, burst: 82, lad: 88 },
      preferredAssists: ['W', 'F', 'R', 'B', 'H'],
      preferredRatchets: ['9-60', '5-60', '0-70', '5-80', '7-60'],
      preferredBits: ['B', 'FB', 'WB', 'LO', 'H', 'G'],
      launchTip: '改搭 9-60＋B/FB 並保留 W 輔助刃，化身超重持久坦克',
      matchupTip: 'CX 玩家必收商品，W 輔助刃全環境泛用度滿分！'
    },
    {
      id: 'wolf-hunt', code: 'CX-09', name: '銀狼狩獵', aka: 'CX銀狼 / 狩獵狼', en: 'Wolf Hunt', type: 'stamina', line: 'CX', spin: 'R', weight: 33.4, tier: 'S',
      img: './assets/parts/blades/wolf-hunt.webp', stock: { assist: 'F', ratchet: '0-60', bit: 'DB' },
      features: ['CX三層客製', '附 F 自由輔助環', '附 0-60 無刃低固鎖'],
      release: 'CX-09 銀狼狩獵強化組', launcher: '長拉條發射器（平射卸力）',
      desc: '銀狼進軍 CX 客製系列的進化體！搭載 F 自由輔助刃與稀有 0-60 無刃低重心固鎖。',
      stats: { atk: 62, def: 88, sta: 92, dash: 58, burst: 82, lad: 86 },
      preferredAssists: ['F', 'W', 'R', 'B', 'H'],
      preferredRatchets: ['0-60', '9-60', '5-60', '0-70', '3-80'],
      preferredBits: ['FB', 'B', 'LO', 'H', 'WB', 'DB'],
      launchTip: '搭配 F 輔助環＋0-60＋FB 軸，打造極致卸力持久體系',
      matchupTip: '附帶神級 0-60 固鎖與 F 輔助刃，改裝價值極高'
    },
    {
      id: 'wizard-arc', code: 'CX-02', name: '魔導至尊', aka: 'CX魔導 / 至尊魔導', en: 'Wizard Arc', type: 'stamina', line: 'CX', spin: 'R', weight: 32.4, tier: 'S',
      img: './assets/parts/blades/wizard-arc.webp', stock: { assist: 'R', ratchet: '4-55', bit: 'LO' },
      features: ['CX三層客製', '附 4-55 超低固鎖', '附 LO 低小球軸'],
      release: 'CX-02 起始入門組（附拉條發射器）', launcher: '長拉條發射器（平射）',
      desc: '魔導神杖的 CX 客製系譜新作！圓弧主刃配 R 輔助刃兼顧流暢持久，內含超實用 LO 軸與 4-55。',
      stats: { atk: 58, def: 82, sta: 93, dash: 56, burst: 76, lad: 88 },
      preferredAssists: ['W', 'R', 'F', 'B'],
      preferredRatchets: ['9-60', '5-60', '0-60', '4-55', '3-60'],
      preferredBits: ['LO', 'B', 'FB', 'H', 'WB', 'O'],
      launchTip: '升級 W 輔助刃＋9-60＋B/LO 即可大幅強化持久耐力',
      matchupTip: '新手入門 CX 持久系與取得 LO 軸的最佳首選'
    },
    {
      id: 'phoenix-rudder', code: 'UX-07', name: '鳳凰尾翼', aka: '橘鳳凰 / 舵翼鳳凰', en: 'Phoenix Rudder', type: 'stamina', line: 'UX', spin: 'R', weight: 34.6, tier: 'A+',
      img: './assets/parts/blades/phoenix-rudder.webp', stock: { ratchet: '9-70', bit: 'G' },
      features: ['金屬烤漆', '逆向擾流持久', 'UX外重心'],
      release: 'UX-07 鳳凰尾翼三入組（附 9-70 / G 軸）', launcher: '旋風發射器（穩控入盤）',
      desc: '鳳凰系列的 UX 持久進化版，平滑流線雙翼外周結合低摩擦滑行軸，能穩定消耗對手體力。',
      stats: { atk: 62, def: 76, sta: 89, dash: 60, burst: 78, lad: 86 },
      preferredRatchets: ['9-60', '9-70', '5-60', '3-60', '0-70'],
      preferredBits: ['G', 'B', 'FB', 'O', 'LO', 'H'],
      launchTip: '平射搶佔中心並靠圓潤翼刃卸除側面攻擊',
      matchupTip: '附帶極實用 9-70 固鎖；尾盤姿態極為平穩'
    },
    {
      id: 'hells-scythe', code: 'BX-02', name: '地獄鐮刀', aka: '死神 / 鐮刀', en: 'Hells Scythe', type: 'stamina', line: 'BX', spin: 'R', weight: 33.0, tier: 'A',
      img: './assets/parts/blades/hells-scythe.webp', stock: { ratchet: '4-60', bit: 'T' },
      features: ['四鐮圓滑外周', '重心極度均衡'],
      release: 'BX-02 起始入門組（附拉條發射器）', launcher: '旋風發射器（穩定平射）',
      desc: '經典圓滑四鐮刃，重心極為均衡且穩定，是持久／平衡泛用度極高的元老強機。',
      stats: { atk: 66, def: 74, sta: 88, dash: 64, burst: 76, lad: 84 },
      preferredRatchets: ['9-60', '5-60', '3-60', '5-70', '4-60'],
      preferredBits: ['B', 'O', 'FB', 'P', 'H', 'T'],
      launchTip: '穩定平射，靠圓滑外型消耗對手並維持中心',
      matchupTip: 'CP值極高的新手入門持久機；重量略輕於 UX'
    },
    {
      id: 'viper-tail', code: 'BX-16', name: '毒蛇之尾', aka: '蛇尾 / 毒蛇', en: 'Viper Tail', type: 'stamina', line: 'BX', spin: 'R', weight: 34.4, tier: 'A',
      img: './assets/parts/blades/viper-tail.webp', stock: { ratchet: '5-80', bit: 'O' },
      features: ['高位下壓蛇尾', '削弱對手姿態'],
      release: 'BX-16 毒蛇之尾隨機組', launcher: '旋風發射器（微傾下壓）',
      desc: '以向下斜切刃面壓制對手平衡為特色，搭配小球軸能邊閃避邊打亂對方重心。',
      stats: { atk: 70, def: 70, sta: 84, dash: 66, burst: 74, lad: 78 },
      preferredRatchets: ['5-60', '9-60', '5-80', '3-60', '5-70'],
      preferredBits: ['O', 'B', 'LO', 'P', 'H'],
      launchTip: '中高速平射，靠高位下壓打點讓對手失去平衡',
      matchupTip: '適合干擾低位持久型；怕重裝爆發正撞'
    },
    {
      id: 'wizard-arrow', code: 'BX-03', name: '魔導幻箭', aka: '神箭 / 初代魔導', en: 'Wizard Arrow', type: 'stamina', line: 'BX', spin: 'R', weight: 32.1, tier: 'A',
      img: './assets/parts/blades/wizard-arrow.webp', stock: { ratchet: '4-80', bit: 'B' },
      features: ['原裝附 B 球軸', '元祖持久入門'],
      release: 'BX-03 起始入門組（附拉條發射器）', launcher: '長拉條發射器（平射）',
      desc: '戰鬥陀螺 X 初代持久代表機，原裝即附環境神軸 B（球軸），外型圓潤易於上手。',
      stats: { atk: 50, def: 72, sta: 86, dash: 52, burst: 70, lad: 82 },
      preferredRatchets: ['9-60', '5-60', '3-60', '4-80'],
      preferredBits: ['B', 'O', 'FB', 'LO', 'HN'],
      launchTip: '純平射搶盤心，避開對手強攻首波爆發',
      matchupTip: '新手取得 B 軸最佳途徑；重量較輕需慎防被擊飛'
    },
    {
      id: 'ghost-circle', code: 'UX-12', name: '幽影圓環', aka: '鬼環 / 幽靈環', en: 'Ghost Circle', type: 'stamina', line: 'UX', spin: 'R', weight: 26.8, tier: 'B+',
      img: './assets/parts/blades/ghost-circle.webp', stock: { ratchet: '0-80', bit: 'GB' },
      features: ['極致小徑圓環', '超輕量迴避', '原裝附 0-80'],
      release: 'UX-12 隨機強化組 Vol.5 頭獎', launcher: '旋風發射器（靈巧走位）',
      desc: '系列直徑最小、重量最輕的特殊圓環 UX 戰刃，靠極小受擊面積閃躲攻擊，內含稀有無刃固鎖 0-80！',
      stats: { atk: 42, def: 66, sta: 84, dash: 58, burst: 76, lad: 84 },
      preferredRatchets: ['0-80', '9-60', '0-70', '5-60'],
      preferredBits: ['GB', 'B', 'FB', 'LO', 'O', 'H'],
      launchTip: '斜射外圈游走，避開正面對撞拖入持久戰',
      matchupTip: '奇兵趣味度滿分；但被重機正中極易飛出場外'
    },

    // ================= DEFENSE =================
    {
      id: 'knight-mail', code: 'UX-10', name: '騎士圓甲', aka: '鋼珠騎士 / 鎖甲騎士', en: 'Knight Mail', type: 'defense', line: 'UX', spin: 'R', weight: 36.8, tier: 'S+',
      img: './assets/parts/blades/knight-mail.webp', stock: { ratchet: '3-80', bit: 'B' },
      features: ['內藏吸震鋼珠', 'UX重裝防反', '36.8g重防'],
      release: 'UX-10 騎士圓甲豪華改造組', launcher: '旋風發射器（微傾駐防）',
      desc: '內藏三顆金屬吸震鋼珠的 UX 重裝防禦刃，防反能力極強且能反擊打飛快攻手。',
      stats: { atk: 76, def: 95, sta: 80, dash: 68, burst: 90, lad: 74 },
      preferredRatchets: ['7-60', '9-60', '5-60', '3-60', '1-60'],
      preferredBits: ['H', 'UN', 'B', 'P', 'R', 'D'],
      launchTip: '略斜 10° 穩守中盤，利用鋼珠慣性彈開強攻',
      matchupTip: '強攻型剋星，防爆與駐場表現極為優秀'
    },
    {
      id: 'leon-crest', code: 'UX-06', name: '雄獅紋章', aka: '獅王盾 / 厚獅', en: 'Leon Crest', type: 'defense', line: 'UX', spin: 'R', weight: 34.8, tier: 'S',
      img: './assets/parts/blades/leon-crest.webp', stock: { ratchet: '7-60', bit: 'GN' },
      features: ['極厚實七角重壁', '原裝附 7-60 神固鎖', 'UX外重心'],
      release: 'UX-06 增強包', launcher: '長拉條發射器（低重心硬扛）',
      desc: '擁有全系列數一數二超厚實塑膠＋金屬防壁的鐵壁防禦神機，更附帶超重 7-60 固鎖！',
      stats: { atk: 70, def: 96, sta: 76, dash: 60, burst: 92, lad: 70 },
      preferredRatchets: ['7-60', '9-60', '5-60', '0-80', '7-70'],
      preferredBits: ['H', 'UN', 'D', 'W', 'GN', 'B', 'O'],
      launchTip: '穩健平射鎮守中心，用超厚實護壁直接彈飛攻擊手',
      matchupTip: '防禦爆發首選，且為取得 7-60 固鎖必買商品'
    },
    {
      id: 'perseus-dark', code: 'CX-03', name: '英仙幽冥', aka: 'CX英仙 / 冥神', en: 'Perseus Dark', type: 'defense', line: 'CX', spin: 'R', weight: 33.1, tier: 'S',
      img: './assets/parts/blades/perseus-dark.webp', stock: { assist: 'B', ratchet: '6-80', bit: 'W' },
      features: ['CX三層客製', '厚重反擊防禦', '原裝附 W 楔形軸'],
      release: 'CX-03 增強包', launcher: '旋風發射器（穩守反彈）',
      desc: 'CX 防禦反擊代表機！厚實暗黑護盾搭 B 或 W 輔助刃能硬扛猛攻並強烈反彈。',
      stats: { atk: 74, def: 92, sta: 78, dash: 62, burst: 88, lad: 74 },
      preferredAssists: ['W', 'B', 'H', 'M', 'F'],
      preferredRatchets: ['9-60', '7-60', '0-60', '6-80', '5-60'],
      preferredBits: ['H', 'W', 'UN', 'B', 'D', 'WB'],
      launchTip: '搭配 W/B 輔助刃與 H/W 軸，穩居中盤反震快攻手',
      matchupTip: '換裝低重心 60 固鎖後穩定度遠勝原裝 6-80'
    },
    {
      id: 'golem-rock', code: 'UX-13', name: '魔像巨岩', aka: '石像鬼 / 岩石魔像', en: 'Golem Rock', type: 'defense', line: 'UX', spin: 'R', weight: 34.4, tier: 'A+',
      img: './assets/parts/blades/golem-rock.webp', stock: { ratchet: '1-60', bit: 'UN' },
      features: ['極致低矮岩甲', '原裝附 UN 下沉針', '反震型防禦'],
      release: 'UX-13 增強包', launcher: '旋風發射器（超低姿態穩射）',
      desc: '極致低矮緊湊的岩甲防禦刃，配合下沉針軸能貼地防禦並從低位反震對手。',
      stats: { atk: 72, def: 94, sta: 78, dash: 64, burst: 92, lad: 72 },
      preferredRatchets: ['1-60', '7-60', '9-60', '5-60', '6-60'],
      preferredBits: ['UN', 'H', 'W', 'O', 'LO', 'D', 'HN'],
      launchTip: '貼盤穩定發射，用極低高度卡死對手撞擊角度',
      matchupTip: '專克高重心攻擊型與反打快攻'
    },
    {
      id: 'tricera-press', code: 'BX-44', name: '三角龍重壓', aka: '三角龍', en: 'Tricera Press', type: 'defense', line: 'BX', spin: 'R', weight: 36.2, tier: 'A+',
      img: './assets/parts/blades/tricera-press.webp', stock: { ratchet: 'M-85', bit: 'BS' },
      features: ['36g厚重防禦三盾', '重裝駐盤'],
      release: 'BX 增強包（恐龍系重防）', launcher: '旋風發射器（平射鎮壓）',
      desc: '擁有厚重 36g 質量的三盾重壓防禦刃，搭配低重心防爆固鎖在盤心抗擊飛表現亮眼。',
      stats: { atk: 72, def: 91, sta: 76, dash: 62, burst: 86, lad: 70 },
      preferredRatchets: ['7-60', '9-60', '5-60', '0-70', '3-85'],
      preferredBits: ['H', 'UN', 'BS', 'D', 'B', 'W'],
      launchTip: '改搭 7-60＋H 軸將防禦質量發揮到極致',
      matchupTip: '高重量 BX 防禦好手，不怕輕中量攻擊手'
    },
    {
      id: 'black-shell', code: 'BX-35', name: '黑甲玄武', aka: '玄武 / 烏龜', en: 'Black Shell', type: 'defense', line: 'BX', spin: 'R', weight: 32.8, tier: 'A',
      img: './assets/parts/blades/black-shell.webp', stock: { ratchet: '4-60', bit: 'D' },
      features: ['玄武重殼致敬', '低位圓盾護甲', '原裝附 D 圓點軸'],
      release: 'BX-35 隨機強化組 Vol.4 頭獎', launcher: '旋風發射器（穩守盤心）',
      desc: '致敬經典四聖獸玄武！低矮平滑龜殼輪廓能將攻擊導向斜上方卸力，搭 D 軸穩固防禦。',
      stats: { atk: 62, def: 90, sta: 78, dash: 58, burst: 84, lad: 74 },
      preferredRatchets: ['9-60', '7-60', '5-60', '4-60', '0-70'],
      preferredBits: ['H', 'D', 'UN', 'B', 'O', 'HN'],
      launchTip: '低角度平射，讓平滑甲殼化開對方的直線猛攻',
      matchupTip: '經典防禦好手；偏輕重量建議靠 7-60＋H 補強'
    },
    {
      id: 'knight-shield', code: 'BX-04', name: '騎士重盾', aka: '綠騎士 / 盾騎士', en: 'Knight Shield', type: 'defense', line: 'BX', spin: 'R', weight: 32.6, tier: 'A',
      img: './assets/parts/blades/knight-shield.webp', stock: { ratchet: '3-80', bit: 'N' },
      features: ['三段吸震斜盾', '元祖防禦入門'],
      release: 'BX-04 起始入門組（附拉條發射器）', launcher: '旋風發射器（略斜入盤）',
      desc: '初代騎士防禦機體，三片圓弧吸震護盾能有效緩衝衝擊，適合防反與新手練習防守站位。',
      stats: { atk: 60, def: 86, sta: 80, dash: 56, burst: 80, lad: 76 },
      preferredRatchets: ['9-60', '5-60', '7-60', '3-80'],
      preferredBits: ['H', 'HN', 'B', 'N', 'O'],
      launchTip: '微斜 10° 避免開局被直線推入角落口袋',
      matchupTip: '經典防禦入門機，改搭 H 或 B 軸戰力大增'
    },
    {
      id: 'knight-lance', code: 'BX-13', name: '騎士長槍', aka: '槍騎士', en: 'Knight Lance', type: 'defense', line: 'BX', spin: 'R', weight: 33.1, tier: 'A',
      img: './assets/parts/blades/knight-lance.webp', stock: { ratchet: '4-80', bit: 'HN' },
      features: ['高位長槍反擊', '原裝附 HN 高針軸'],
      release: 'BX-13 增強包', launcher: '長拉條發射器（斜射反擊）',
      desc: '具備三道銳利反擊槍刃的高位防禦機，承受撞擊同時能強勢彈飛攻擊型對手。',
      stats: { atk: 74, def: 85, sta: 74, dash: 62, burst: 80, lad: 68 },
      preferredRatchets: ['9-60', '7-60', '5-60', '4-80'],
      preferredBits: ['HN', 'H', 'P', 'UN', 'O'],
      launchTip: '微傾 15° 迎擊，發揮三槍刃反彈威懾力',
      matchupTip: '反擊爆發優於騎士重盾；注意保持轉速'
    },
    {
      id: 'wyvern-gale', code: 'BX-24', name: '飛龍疾風', aka: '疾風飛龍 / 綠龍', en: 'Wyvern Gale', type: 'defense', line: 'BX', spin: 'R', weight: 32.0, tier: 'A',
      img: './assets/parts/blades/wyvern-gale.webp', stock: { ratchet: '5-80', bit: 'GB' },
      features: ['四翼流線減阻', '圓滑持久防禦'],
      release: 'BX-24 隨機強化組 Vol.2 頭獎', launcher: '旋風發射器（純平射）',
      desc: '擁有流線空力外型的持久向防禦戰刃，圓滑邊緣能大幅減少對撞時的反作用力。',
      stats: { atk: 54, def: 82, sta: 88, dash: 56, burst: 76, lad: 84 },
      preferredRatchets: ['9-60', '5-60', '5-80', '0-80'],
      preferredBits: ['B', 'O', 'FB', 'GB', 'H'],
      launchTip: '標準平射走持久消耗，靠平滑翼面卸掉衝擊',
      matchupTip: '雖歸類防禦但非常適合當持久機使用！'
    },
    {
      id: 'rhino-horn', code: 'BX-19', name: '犀牛鐵角', aka: '小犀牛 / 迷你盾', en: 'Rhino Horn', type: 'defense', line: 'BX', spin: 'R', weight: 32.8, tier: 'B+',
      img: './assets/parts/blades/rhino-horn.webp', stock: { ratchet: '3-80', bit: 'S' },
      features: ['緊湊內聚小徑', '厚實圓桶反彈'],
      release: 'BX-19 增強包', launcher: '旋風發射器（低空強發）',
      desc: '體積緊湊、金屬往內聚攏的奇兵防禦機，配低重心攻擊軸反而能打出出乎意料的彈射暴擊！',
      stats: { atk: 70, def: 80, sta: 66, dash: 70, burst: 80, lad: 58 },
      preferredRatchets: ['1-60', '3-60', '9-60', '3-80'],
      preferredBits: ['LF', 'R', 'H', 'HN', 'UN'],
      launchTip: '反其道改裝低平/突襲軸打小體積爆彈奇襲超好玩！',
      matchupTip: '趣味改造神機；純防禦易因直徑小失衡'
    },
    {
      id: 'shinobi-shadow', code: 'UX-05', name: '忍影疾風', aka: '忍者 / 輕量忍', en: 'Shinobi Shadow', type: 'defense', line: 'UX', spin: 'R', weight: 28.4, tier: 'B+',
      img: './assets/parts/blades/shinobi-shadow.webp', stock: { ratchet: '1-80', bit: 'MN' },
      features: ['超輕量流線閃避', '原裝附 MN 金屬針'],
      release: 'UX-05 隨機強化包', launcher: '旋風發射器（外圈閃避）',
      desc: '超輕量高機動 UX 忍者戰刃，主打以高速滑步閃開致命衝擊，並首發金屬尖端 MN 軸！',
      stats: { atk: 54, def: 74, sta: 78, dash: 66, burst: 76, lad: 72 },
      preferredRatchets: ['9-60', '1-80', '1-60', '5-60'],
      preferredBits: ['MN', 'O', 'LO', 'B', 'H'],
      launchTip: '斜射繞盤閃避強攻，別與 38g 重裝機正面硬拚',
      matchupTip: '娛樂與收藏特色滿點（注意金屬針對盤面磨耗）'
    },
    {
      id: 'sphinx-cowl', code: 'BX-27', name: '獅身面甲', aka: '獅身人面 / 法老', en: 'Sphinx Cowl', type: 'defense', line: 'BX', spin: 'R', weight: 32.9, tier: 'B+',
      img: './assets/parts/blades/sphinx-cowl.webp', stock: { ratchet: '9-80', bit: 'GN' },
      features: ['九連連打凸面', '原裝附 9-80 固鎖'],
      release: 'BX-27 隨機強化組', launcher: '旋風發射器（中盤駐守）',
      desc: '外周分布九處密集防禦連打點，能透過細碎反震消耗進攻對手的體力。',
      stats: { atk: 66, def: 84, sta: 74, dash: 60, burst: 82, lad: 68 },
      preferredRatchets: ['9-60', '9-80', '7-60', '5-60'],
      preferredBits: ['H', 'GN', 'UN', 'D', 'O'],
      launchTip: '穩定駐守中盤，利用九點外周削弱快攻手轉速',
      matchupTip: '搭 9-60 或 9-80 可與外周九點完美對齊'
    },
    // X-Over Defense Classics
    {
      id: 'rock-leone', code: 'BX-00', name: '巨岩雄獅', aka: '鋼鐵獅子 / 盾神雄獅', en: 'Rock Leone', type: 'defense', line: 'XOVER', spin: 'R', weight: 32.4, tier: 'A',
      img: './assets/parts/blades/rock-leone.webp', stock: { ratchet: '6-80', bit: 'WB' },
      features: ['X-Over復刻', '鋼鐵戰魂盾神京谷', '原裝附 WB 圍牆球'],
      release: 'BX-00 X-Over 鋼鐵戰魂復刻', launcher: '旋風發射器（穩守盤心）',
      desc: '鋼鐵戰魂人氣角色盾神京谷的巨岩雄獅復刻！六塊岩壁輪廓配 WB 圍牆球穩如泰山。',
      stats: { atk: 60, def: 88, sta: 84, dash: 56, burst: 82, lad: 82 },
      preferredRatchets: ['9-60', '7-60', '6-80', '5-60'],
      preferredBits: ['WB', 'H', 'B', 'D', 'UN'],
      launchTip: '穩定平射發揮六面岩壁防禦與 WB 軸止倒能力',
      matchupTip: '復刻機中兼顧防禦與持久的優異選擇'
    },
    {
      id: 'draciel-shield', code: 'BX-00', name: '堅甲戰龜', aka: '初代玄武 / 爆旋玄武', en: 'Draciel Shield', type: 'defense', line: 'XOVER', spin: 'R', weight: 28.6, tier: 'B+',
      img: './assets/parts/blades/draciel-shield.webp', stock: { ratchet: '7-60', bit: 'D' },
      features: ['X-Over復刻', '無印爆旋四聖獸玄武', '附 7-60 / D 軸'],
      release: 'BX-00 X-Over 初代四聖獸復刻包', launcher: '旋風發射器',
      desc: '爆旋陀螺初代麥克斯愛機堅甲戰龜復刻！原裝直接附帶超實用的 7-60 固鎖與 D 圓點軸！',
      stats: { atk: 52, def: 82, sta: 76, dash: 52, burst: 80, lad: 72 },
      preferredRatchets: ['7-60', '9-60', '5-60'],
      preferredBits: ['D', 'H', 'B', 'UN'],
      launchTip: '穩守盤心體驗經典四聖獸對決',
      matchupTip: '必收情懷包且零件 7-60 實戰價值極高'
    },

    // ================= BALANCE =================
    {
      id: 'tyranno-beat', code: 'BX-31', name: '暴龍霸擊', aka: '紅暴龍 / 暴龍', en: 'Tyranno Beat', type: 'balance', line: 'BX', spin: 'R', weight: 37.2, tier: 'S+',
      img: './assets/parts/blades/tyranno-beat.webp', stock: { ratchet: '4-70', bit: 'Q' },
      features: ['37.2g厚重連擊', '不規則反震重刃', '全能霸主'],
      release: 'BX-31 隨機強化組 Vol.3 頭獎', launcher: '長拉條發射器／旋風發射器',
      desc: '厚重 37g 不規則暴龍重擊刃，強大上下連擊反震力讓它成為環境最強平衡反殺王！',
      stats: { atk: 91, def: 82, sta: 70, dash: 84, burst: 88, lad: 68 },
      preferredRatchets: ['5-60', '7-60', '7-70', '1-60', '3-60', '9-60'],
      preferredBits: ['P', 'R', 'LR', 'H', 'L', 'K', 'T', 'Q'],
      launchTip: '斜射切入主動換血，搭 P 軸兼顧前期猛攻與尾盤',
      matchupTip: '無死角全能型，對攻與打持久皆具高度威脅'
    },
    {
      id: 'scorpio-spear', code: 'UX-14', name: '毒蠍長矛', aka: '天蠍 / 蠍子', en: 'Scorpio Spear', type: 'balance', line: 'UX', spin: 'R', weight: 39.4, tier: 'S+',
      img: './assets/parts/blades/scorpio-spear.webp', stock: { ratchet: '0-70', bit: 'K' },
      features: ['近40g超重量級', '模式切換機構', 'UX外重心'],
      release: 'UX-14 豪華組（附長拉條發射器）', launcher: '長拉條發射器（發揮39g慣性）',
      desc: '擁有模式切換機構的超重量級 UX 平衡戰刃，接近 40g 的厚實身軀攻守一體。',
      stats: { atk: 90, def: 86, sta: 76, dash: 82, burst: 88, lad: 74 },
      preferredRatchets: ['9-60', '7-60', '0-70', '5-60', '3-60', '0-80'],
      preferredBits: ['P', 'K', 'H', 'L', 'R', 'FB', 'U'],
      launchTip: '強力平射兼顧防守，依對手站位切換斜射重擊',
      matchupTip: '超重機身在對撞中極佔優勢，全面壓制中輕量型'
    },
    {
      id: 'emperor-might', code: 'CX-10', name: '帝王威能', aka: '黑帝王 / CX帝王', en: 'Emperor Might', type: 'balance', line: 'CX', spin: 'R', weight: 36.2, tier: 'S+',
      img: './assets/parts/blades/emperor-might.webp', stock: { assist: 'H', ratchet: '7-60', bit: 'M' },
      features: ['CX三層客製', '黑金烤漆', '超重43g+合體'],
      release: 'CX-10 帝王威能豪華改造組', launcher: '長拉條發射器（重裝對撞）',
      desc: 'CX 客製世代終極重裝帝王！搭 H 重裝輔助刃與金屬鎖定晶片，總質量輕鬆突破 BX/UX 上限！',
      stats: { atk: 94, def: 88, sta: 78, dash: 84, burst: 88, lad: 76 },
      preferredAssists: ['H', 'W', 'M', 'T', 'A'],
      preferredRatchets: ['7-60', '9-60', '5-60', '3-60', '0-60'],
      preferredBits: ['R', 'LR', 'P', 'H', 'L', 'M', 'K'],
      launchTip: '靠壓倒性總重量中盤正面硬碰，攻守皆具統治力',
      matchupTip: 'CX 陣容絕對王牌，搭 H 輔助刃＋7-60＋R/H 強勢無比'
    },
    {
      id: 'hells-reaper', code: 'CX-05', name: '地獄收割者', aka: 'CX死神 / 收割者', en: 'Hells Reaper', type: 'balance', line: 'CX', spin: 'R', weight: 33.4, tier: 'S',
      img: './assets/parts/blades/hells-reaper.webp', stock: { assist: 'T', ratchet: '4-70', bit: 'K' },
      features: ['CX三層客製', '附 T 翻轉輔助刃', '附 K 踢擊神軸'],
      release: 'CX-05 隨機強化組 Vol.6 頭獎', launcher: '旋風發射器／長拉條發射器',
      desc: '地獄系列進軍 CX 客製線的王牌！五鐮主刃搭配可雙面切換的 T 輔助刃與 K 踢擊軸，戰術多變。',
      stats: { atk: 88, def: 80, sta: 78, dash: 84, burst: 84, lad: 76 },
      preferredAssists: ['T', 'W', 'H', 'S', 'B'],
      preferredRatchets: ['5-60', '9-60', '3-60', '7-60', '4-70'],
      preferredBits: ['K', 'P', 'L', 'H', 'R', 'TK'],
      launchTip: '可依對手翻轉 T 輔助刃調整攻擊或防禦模式',
      matchupTip: '集結高顏值、T 輔助刃與 K 踢擊軸的萬用平衡機'
    },
    {
      id: 'whale-wave', code: 'BX-36', name: '巨鯨浪濤', aka: '鯨魚 / 藍鯨', en: 'Whale Wave', type: 'balance', line: 'BX', spin: 'R', weight: 38.4, tier: 'S',
      img: './assets/parts/blades/whale-wave.webp', stock: { ratchet: '5-80', bit: 'E' },
      features: ['38.4g重型下壓', '原裝附 E 升降神軸'],
      release: 'BX-36 隨機強化組（收錄神軸 E）', launcher: '長拉條發射器（微傾下壓）',
      desc: '超過 38g 的重型巨浪三刃，向下壓制力驚人，原裝更附帶逆旋神軸 E（升降軸）！',
      stats: { atk: 93, def: 78, sta: 64, dash: 84, burst: 82, lad: 66 },
      preferredRatchets: ['5-60', '7-60', '9-60', '3-60', '1-60', '5-80'],
      preferredBits: ['L', 'P', 'R', 'LR', 'E', 'K', 'U'],
      launchTip: '微高角度大力壓射，發揮重質量向下鎮壓對手',
      matchupTip: '極擅長壓制輕量持久型；本身也是入手 E 軸的焦點機'
    },
    {
      id: 'samurai-calibur', code: 'BX-45', name: '武士聖劍', aka: '聖劍武士 / BX武士', en: 'Samurai Calibur', type: 'balance', line: 'BX', spin: 'R', weight: 36.8, tier: 'S',
      img: './assets/parts/blades/samurai-calibur.webp', stock: { ratchet: '6-70', bit: 'M' },
      features: ['厚實四刃斬擊', '高均衡攻防', '附 M 融合軸'],
      release: 'BX-45 增強包（武士系列新作）', launcher: '旋風發射器／長拉條發射器',
      desc: '武士軍刀的 BX 重裝進化形態，兼顧厚實斬擊與圓滑防反，實戰全面度極佳。',
      stats: { atk: 88, def: 82, sta: 78, dash: 82, burst: 86, lad: 76 },
      preferredRatchets: ['9-60', '5-60', '7-60', '3-60', '6-60'],
      preferredBits: ['P', 'L', 'K', 'H', 'R', 'M'],
      launchTip: '依對手切換平射防反或斜射斬擊，手感極穩',
      matchupTip: '高重量無短板平衡戰刃，極適合 3on3 中堅位'
    },
    {
      id: 'unicorn-sting', code: 'BX-26', name: '獨角刺針', aka: '獨角獸', en: 'Unicorn Sting', type: 'balance', line: 'BX', spin: 'R', weight: 33.7, tier: 'S',
      img: './assets/parts/blades/unicorn-sting.webp', stock: { ratchet: '5-60', bit: 'GP' },
      features: ['半圓防禦＋半銳攻擊', '超強攻守平衡'],
      release: 'BX-26 增強包（附 5-60 / GP 軸）', launcher: '旋風發射器（精準控盤）',
      desc: '半側圓滑防禦、半側銳利反擊的經典不對稱結構，比賽中非常擅長以柔克剛並偷襲擊飛。',
      stats: { atk: 78, def: 86, sta: 86, dash: 74, burst: 84, lad: 82 },
      preferredRatchets: ['9-60', '5-60', '3-60', '7-60'],
      preferredBits: ['B', 'P', 'H', 'O', 'GP', 'LO', 'U'],
      launchTip: '依對手類型切換平射持久或微斜反打，非常吃手控',
      matchupTip: '改搭 B 或 H 軸具備極佳持久抗打性，高階玩家愛用'
    },
    {
      id: 'samurai-saber', code: 'UX-09', name: '武士軍刀', aka: '武士刀 / 紫武士', en: 'Samurai Saber', type: 'balance', line: 'UX', spin: 'R', weight: 36.6, tier: 'A+',
      img: './assets/parts/blades/samurai-saber.webp', stock: { ratchet: '2-70', bit: 'L' },
      features: ['高速展開雙微刃', '原裝附 L 水平神軸', 'UX外重心'],
      release: 'UX-09 豪華組（附握把發射器）', launcher: '專用握把長拉條發射器',
      desc: '搭載高速展開式雙微刃的 UX 平衡刃，高速猛攻、低速收刃轉為圓滑持久，原裝附 2.7g L 軸。',
      stats: { atk: 82, def: 80, sta: 84, dash: 80, burst: 84, lad: 80 },
      preferredRatchets: ['9-60', '3-60', '5-60', '7-60', '6-60'],
      preferredBits: ['L', 'P', 'H', 'B', 'T', 'R'],
      launchTip: '全速發射讓可展開雙刃發揮最大切擊威力',
      matchupTip: '攻守切換靈活，配 L 軸擁有極佳尾盤控制力'
    },
    {
      id: 'weiss-tiger', code: 'BX-33', name: '聖白虎', aka: '白虎 / 白虎威牙', en: 'Weiss Tiger', type: 'balance', line: 'BX', spin: 'R', weight: 34.7, tier: 'A+',
      img: './assets/parts/blades/weiss-tiger.webp', stock: { ratchet: '3-60', bit: 'U' },
      features: ['白虎四聖獸致敬', '三功能複合刃', '原裝附 3-60 / U 軸'],
      release: 'BX-33 增強包', launcher: '旋風發射器／長拉條發射器',
      desc: '致敬經典四聖獸白虎！結合大劍強攻、圓弧防禦與連打三段造型，全能表現極為紮實。',
      stats: { atk: 84, def: 78, sta: 76, dash: 80, burst: 82, lad: 74 },
      preferredRatchets: ['3-60', '5-60', '9-60', '7-60'],
      preferredBits: ['P', 'U', 'R', 'T', 'L', 'H'],
      launchTip: '斜射開局搶攻、平射中盤游擊皆非常順手',
      matchupTip: '原裝 3-60U 即可直接開箱實戰的高性價比機體'
    },
    {
      id: 'hells-chain', code: 'BX-21', name: '地獄鎖鏈', aka: '鎖鏈 / 紅鎖鏈', en: 'Hells Chain', type: 'balance', line: 'BX', spin: 'R', weight: 33.1, tier: 'A+',
      img: './assets/parts/blades/hells-chain.webp', stock: { ratchet: '5-60', bit: 'HT' },
      features: ['五連鎖鏈圓刃', '上下雙段防反'],
      release: 'BX-21 地獄鎖鏈套組（3顆裝）', launcher: '旋風發射器（中盤穩控）',
      desc: '五片鎖鏈波浪圓環設計，防反與中盤持久表現極佳，是許多玩家喜愛的穩健型平衡機。',
      stats: { atk: 72, def: 82, sta: 86, dash: 70, burst: 82, lad: 82 },
      preferredRatchets: ['5-60', '9-60', '3-60', '7-60'],
      preferredBits: ['B', 'O', 'P', 'H', 'HT', 'FB'],
      launchTip: '穩定平射搶盤心，靠五連鎖鏈反彈快攻',
      matchupTip: '換裝 B 軸或 O 軸可化身為極穩定的耐久防反機'
    },
    {
      id: 'hells-hammer', code: 'UX-02', name: '地獄重鎚', aka: '鐵鎚 / 鎚子', en: 'Hells Hammer', type: 'balance', line: 'UX', spin: 'R', weight: 33.1, tier: 'A',
      img: './assets/parts/blades/hells-hammer.webp', stock: { ratchet: '3-70', bit: 'H' },
      features: ['三鎚下砸刃', '原裝附 H 六角神軸', 'UX外重心'],
      release: 'UX-02 入門組（附拉條發射器）', launcher: '長拉條發射器（斜射下砸）',
      desc: 'UX 系列三面巨鎚戰刃，擅長由上向下猛砸破壞對手姿態，原裝更附帶超人氣防爆神軸 H（六角）！',
      stats: { atk: 84, def: 74, sta: 68, dash: 78, burst: 82, lad: 66 },
      preferredRatchets: ['3-60', '5-60', '3-70', '1-60', '9-60'],
      preferredBits: ['H', 'P', 'R', 'LR', 'T', 'L'],
      launchTip: '斜射切入發揮三鎚下壓威力',
      matchupTip: '必收神軸 H（六角軸）的核心來源入門組！'
    },
    {
      id: 'shelter-drake', code: 'BX-39', name: '護盾龍神', aka: '盾龍', en: 'Shelter Drake', type: 'balance', line: 'BX', spin: 'R', weight: 32.8, tier: 'A',
      img: './assets/parts/blades/shelter-drake.webp', stock: { ratchet: '7-80', bit: 'GP' },
      features: ['低阻三翼護盾', '流線高速平衡'],
      release: 'BX-39 隨機強化組系列', launcher: '旋風發射器（靈活游擊）',
      desc: '結合斜角防禦斜面與銳利突刺的流線龍翼戰刃，適合中高速反打與持久平衡配置。',
      stats: { atk: 76, def: 80, sta: 80, dash: 76, burst: 80, lad: 76 },
      preferredRatchets: ['9-60', '7-60', '5-60', '3-60'],
      preferredBits: ['P', 'GP', 'H', 'U', 'B', 'T'],
      launchTip: '微傾 10° 入盤，以流線外周彈開敵襲後反攻',
      matchupTip: '改搭低重心 60 固鎖與 P／H 軸能大幅提升實戰強度'
    },
    {
      id: 'leon-claw', code: 'BX-15', name: '雄獅利爪', aka: '獅爪 / 初代獅子', en: 'Leon Claw', type: 'balance', line: 'BX', spin: 'R', weight: 31.4, tier: 'B+',
      img: './assets/parts/blades/leon-claw.webp', stock: { ratchet: '5-60', bit: 'P' },
      features: ['原裝附 5-60 與 P 尖點神軸', '五爪平衡'],
      release: 'BX-15 入門組（附旋風發射器）', launcher: '旋風發射器（角度切換）',
      desc: '初代雄獅平衡機，五爪造型兼顧防禦與突擊，原裝一次附帶 5-60、P 軸與旋風發射器，性價比極高！',
      stats: { atk: 74, def: 74, sta: 74, dash: 74, burst: 78, lad: 72 },
      preferredRatchets: ['5-60', '9-60', '3-60', '7-60'],
      preferredBits: ['P', 'R', 'T', 'H', 'U'],
      launchTip: '依對手調整傾斜角，善用 P 軸雙模式打法',
      matchupTip: '新手入手 5-60＋P 軸＋旋風發射器的必買神包！'
    },
    // X-Over Balance Classics
    {
      id: 'dranzer-spiral', code: 'BX-00', name: '烈焰飛鳳', aka: '初代朱雀 / 爆旋朱雀', en: 'Dranzer Spiral', type: 'balance', line: 'XOVER', spin: 'R', weight: 28.0, tier: 'B+',
      img: './assets/parts/blades/dranzer-spiral.webp', stock: { ratchet: '3-80', bit: 'T' },
      features: ['X-Over復刻', '無印爆旋四聖獸朱雀', '經典雙翼平衡'],
      release: 'BX-00 X-Over 首發紀念款', launcher: '旋風發射器',
      desc: '火渡凱的經典烈焰飛鳳 X 世代復刻！經典雙翼流線造型，滿滿童年回憶。',
      stats: { atk: 72, def: 64, sta: 66, dash: 74, burst: 70, lad: 64 },
      preferredRatchets: ['3-60', '5-60', '3-80', '9-60'],
      preferredBits: ['T', 'P', 'R', 'B'],
      launchTip: '換裝 3-60＋P 軸能提升不少穩定與攻守切換手感',
      matchupTip: '情懷收藏必備款，適合與四聖獸同台競技'
    },
    {
      id: 'driger-slash', code: 'BX-00', name: '銀牙烈虎', aka: '初代白虎 / 爆旋白虎', en: 'Driger Slash', type: 'balance', line: 'XOVER', spin: 'R', weight: 29.0, tier: 'B+',
      img: './assets/parts/blades/driger-slash.webp', stock: { ratchet: '4-80', bit: 'P' },
      features: ['X-Over復刻', '無印爆旋四聖獸白虎', '附 P 尖點神軸'],
      release: 'BX-00 X-Over 四聖獸復刻系列', launcher: '旋風發射器',
      desc: '金李愛機銀牙烈虎復刻！雙虎爪高速平衡刃搭配 P 尖點軸，還原經典攻守雙形態。',
      stats: { atk: 76, def: 66, sta: 66, dash: 76, burst: 72, lad: 66 },
      preferredRatchets: ['3-60', '5-60', '9-60', '4-80'],
      preferredBits: ['P', 'R', 'T', 'U'],
      launchTip: '改搭 3-60＋P 軸打出最順手的銀牙突擊',
      matchupTip: '四聖獸復刻必收款，原裝即附實戰神軸 P'
    }
  ],

  RATCHETS: [
    { id: '9-60', name: '9-60', blades: 9, height: 60, weight: 6.2, burstResist: 96, img: './assets/parts/ratchets/9-60.webp', bestFor: ['stamina', 'defense', 'balance', 'attack'], tag: '防爆之王', desc: '九片極小緊湊凸刃，幾乎無突出弱點，公認全環境最難被擊爆的萬用神固鎖。', mod: { atk: 2, def: 12, sta: 10, dash: 4, burst: 18, lad: 8 } },
    { id: '0-60', name: '0-60', blades: 0, height: 60, weight: 6.9, burstResist: 93, img: './assets/parts/ratchets/0-60.webp', bestFor: ['stamina', 'defense', 'balance'], tag: '無刃低環', desc: '外周完全無凸刃的低重心重環！兼顧低位防掀翻、高重量與超強抗爆裂。', mod: { atk: 4, def: 14, sta: 11, dash: 3, burst: 16, lad: 13 } },
    { id: '3-60', name: '3-60', blades: 3, height: 60, weight: 6.4, burstResist: 85, img: './assets/parts/ratchets/3-60.webp', bestFor: ['attack', 'balance', 'stamina'], tag: '經典低攻', desc: '三瓣均衡低重心設計，與多數三刃強攻戰刃完美對齊，兼具爆發與高安定性。', mod: { atk: 10, def: 6, sta: 6, dash: 10, burst: 8, lad: 6 } },
    { id: '5-60', name: '5-60', blades: 5, height: 60, weight: 6.6, burstResist: 86, img: './assets/parts/ratchets/5-60.webp', bestFor: ['balance', 'stamina', 'attack', 'defense'], tag: '重質圓潤', desc: '五瓣厚實且外緣圓潤，重量高於 3-60，提升外圈慣性與尾盤傾斜穩定（LAD）。', mod: { atk: 8, def: 9, sta: 9, dash: 6, burst: 10, lad: 12 } },
    { id: '1-60', name: '1-60', blades: 1, height: 60, weight: 6.0, burstResist: 82, img: './assets/parts/ratchets/1-60.webp', bestFor: ['attack', 'balance', 'defense'], tag: '偏心一擊', desc: '單側巨大偏心凸刃，將重量集中於一側打出毀滅性暴擊，且具備脫困口袋奇效！', mod: { atk: 16, def: 2, sta: -2, dash: 14, burst: 6, lad: 2 } },
    { id: '7-60', name: '7-60', blades: 7, height: 60, weight: 7.1, burstResist: 90, img: './assets/parts/ratchets/7-60.webp', bestFor: ['defense', 'attack', 'balance'], tag: '超重裝甲', desc: '60 系列最重（超過 7g）的七瓣厚重固鎖，大幅拉低重心並強化撞擊抗飛力。', mod: { atk: 11, def: 14, sta: 5, dash: 7, burst: 13, lad: 10 } },
    { id: '6-60', name: '6-60', blades: 6, height: 60, weight: 6.5, burstResist: 88, img: './assets/parts/ratchets/6-60.webp', bestFor: ['attack', 'balance', 'defense'], tag: '六瓣銳穩', desc: '六瓣對稱低矮輪廓，兼具 3-60 的銳利打擊感與 9-60 的圓潤防爆特性。', mod: { atk: 9, def: 9, sta: 7, dash: 8, burst: 11, lad: 8 } },
    { id: '6-70', name: '6-70', blades: 6, height: 70, weight: 6.6, burstResist: 84, img: './assets/parts/ratchets/6-70.webp', bestFor: ['balance', 'attack', 'defense'], tag: '六瓣中位', desc: '武士聖劍原裝中重心六瓣固鎖，均衡穩定兼顧下壓切擊。', mod: { atk: 8, def: 9, sta: 8, dash: 6, burst: 8, lad: 8 } },
    { id: '4-55', name: '4-55', blades: 4, height: 55, weight: 5.2, burstResist: 70, img: './assets/parts/ratchets/4-55.webp', bestFor: ['attack', 'defense'], tag: '極致超低', desc: '突破 60 下限的 5.5mm 超低重心固鎖！極致貼盤專鑽對手底盤。', mod: { atk: 14, def: 5, sta: 2, dash: 13, burst: -4, lad: 4 } },
    { id: '7-55', name: '7-55', blades: 7, height: 55, weight: 5.8, burstResist: 78, img: './assets/parts/ratchets/7-55.webp', bestFor: ['attack', 'defense', 'balance'], tag: '超低重甲', desc: '5.5mm 超低重心七瓣厚壁固鎖，比 4-55 更圓潤抗爆，適合極低空攻防。', mod: { atk: 13, def: 9, sta: 3, dash: 11, burst: 4, lad: 6 } },
    { id: '9-65', name: '9-65', blades: 9, height: 65, weight: 5.6, burstResist: 86, img: './assets/parts/ratchets/9-65.webp', bestFor: ['stamina', 'defense'], tag: '微高防爆', desc: '時鐘幻影原裝 6.5mm 九齒固鎖，高度介於 60 與 70 之間，兼具圓滑與抗爆。', mod: { atk: 2, def: 11, sta: 11, dash: 3, burst: 13, lad: 9 } },
    { id: '0-70', name: '0-70', blades: 0, height: 70, weight: 7.0, burstResist: 84, img: './assets/parts/ratchets/0-70.webp', bestFor: ['balance', 'stamina', 'defense'], tag: '無刃中位', desc: '外周完全無凸刃的 7.0mm 重質圓環，比 0-80 更低穩且幾乎沒有外露勾爆點。', mod: { atk: 4, def: 14, sta: 10, dash: 2, burst: 11, lad: 13 } },
    { id: '9-70', name: '9-70', blades: 9, height: 70, weight: 6.4, burstResist: 90, img: './assets/parts/ratchets/9-70.webp', bestFor: ['stamina', 'balance', 'defense'], tag: '中位防爆', desc: '九齒防爆結構的中重心 70 版本，適合需要稍微提高打點又想保有頂級抗爆的機體。', mod: { atk: 4, def: 11, sta: 10, dash: 3, burst: 14, lad: 9 } },
    { id: '7-70', name: '7-70', blades: 7, height: 70, weight: 7.3, burstResist: 82, img: './assets/parts/ratchets/7-70.webp', bestFor: ['balance', 'defense'], tag: '重裝中位', desc: '高達 7.3g 的超重中位七瓣固鎖，適合暴龍霸擊等需要重壓反震的重型平衡機。', mod: { atk: 10, def: 13, sta: 6, dash: 5, burst: 8, lad: 10 } },
    { id: '5-70', name: '5-70', blades: 5, height: 70, weight: 6.8, burstResist: 76, img: './assets/parts/ratchets/5-70.webp', bestFor: ['stamina', 'balance'], tag: '中位壓制', desc: '7.0mm 中重心五瓣固鎖，在維持持久慣性的同時提高向下壓制對手的打點。', mod: { atk: 6, def: 6, sta: 10, dash: 4, burst: 2, lad: 9 } },
    { id: '3-70', name: '3-70', blades: 3, height: 70, weight: 6.5, burstResist: 78, img: './assets/parts/ratchets/3-70.webp', bestFor: ['attack', 'balance'], tag: '三瓣中位', desc: '空力天馬與地獄重鎚原裝固鎖，中位高度強化下砸衝擊感。', mod: { atk: 9, def: 6, sta: 6, dash: 8, burst: 4, lad: 6 } },
    { id: '1-70', name: '1-70', blades: 1, height: 70, weight: 6.2, burstResist: 76, img: './assets/parts/ratchets/1-70.webp', bestFor: ['attack', 'balance'], tag: '中位偏心', desc: '單側偏心結構的 7.0mm 版本，兼具偏心重擊與中位下壓角度。', mod: { atk: 14, def: 2, sta: -1, dash: 11, burst: 2, lad: 2 } },
    { id: '4-70', name: '4-70', blades: 4, height: 70, weight: 6.4, burstResist: 68, img: './assets/parts/ratchets/4-70.webp', bestFor: ['balance', 'attack'], tag: '四瓣中位', desc: '暴龍霸擊與地獄收割者原裝固鎖，四角平衡但抗爆表現較一般。', mod: { atk: 8, def: 4, sta: 5, dash: 6, burst: -4, lad: 5 } },
    { id: '4-60', name: '4-60', blades: 4, height: 60, weight: 6.3, burstResist: 72, img: './assets/parts/ratchets/4-60.webp', bestFor: ['attack', 'balance'], tag: '四刃對稱', desc: '四角對稱低重心設計，搭配四刃戰刃外觀與重心一致，但外露尖角較易被抓爆。', mod: { atk: 9, def: 4, sta: 4, dash: 9, burst: -2, lad: 4 } },
    { id: '2-60', name: '2-60', blades: 2, height: 60, weight: 6.2, burstResist: 62, img: './assets/parts/ratchets/2-60.webp', bestFor: ['attack'], tag: '雙翼極攻', desc: '左旋青龍原裝雙刃低重心固鎖，兩側突起較易勾盤，實戰多升級 5-60。', mod: { atk: 11, def: 2, sta: 2, dash: 10, burst: -8, lad: 2 } },
    { id: '2-70', name: '2-70', blades: 2, height: 70, weight: 6.4, burstResist: 64, img: './assets/parts/ratchets/2-70.webp', bestFor: ['balance', 'attack'], tag: '雙翼中位', desc: '武士軍刀原裝雙刃中重心固鎖，對齊雙可展開側刃設計。', mod: { atk: 9, def: 3, sta: 4, dash: 8, burst: -6, lad: 4 } },
    { id: '6-80', name: '6-80', blades: 6, height: 80, weight: 6.8, burstResist: 76, img: './assets/parts/ratchets/6-80.webp', bestFor: ['defense', 'stamina'], tag: '六瓣高位', desc: '英仙幽冥與巨岩雄獅原裝六瓣高重心固鎖，兼顧高位防反與均衡外型。', mod: { atk: 4, def: 10, sta: 8, dash: 2, burst: 4, lad: 7 } },
    { id: '7-80', name: '7-80', blades: 7, height: 80, weight: 7.4, burstResist: 76, img: './assets/parts/ratchets/7-80.webp', bestFor: ['defense', 'balance'], tag: '超重高位', desc: '護盾龍神原裝 7.4g 超重量級 80 高重心七瓣固鎖，高位下壓質量極為可觀。', mod: { atk: 7, def: 13, sta: 7, dash: 2, burst: 4, lad: 9 } },
    { id: '0-80', name: '0-80', blades: 0, height: 80, weight: 7.2, burstResist: 74, img: './assets/parts/ratchets/0-80.webp', bestFor: ['defense', 'stamina'], tag: '無刃厚環', desc: '外周完全無凸刃的平滑厚重 80 高圓環，大幅減少被直接勾爆風險並增添重量。', mod: { atk: 2, def: 14, sta: 9, dash: 0, burst: 4, lad: 11 } },
    { id: '3-80', name: '3-80', blades: 3, height: 80, weight: 6.6, burstResist: 66, img: './assets/parts/ratchets/3-80.webp', bestFor: ['stamina', 'defense'], tag: '高位卸力', desc: '8.0mm 高重心三瓣固鎖，特別適配銀狼，讓上方自由旋轉環直接迎擊敵人。', mod: { atk: 4, def: 8, sta: 11, dash: 2, burst: -4, lad: 6 } },
    { id: '3-85', name: '3-85', blades: 3, height: 85, weight: 5.4, burstResist: 60, img: './assets/parts/ratchets/3-85.webp', bestFor: ['stamina', 'defense'], tag: '超高重心', desc: '高達 8.5mm 的超高重心輕量固鎖，適合高位壓制或特殊奇襲流派。', mod: { atk: 5, def: 6, sta: 8, dash: 1, burst: -8, lad: 5 } },
    { id: 'M-85', name: 'M-85', blades: 3, height: 85, weight: 10.6, burstResist: 72, img: './assets/parts/ratchets/M-85.webp', bestFor: ['defense', 'balance'], tag: '金屬超重環', desc: '三角龍重壓原裝！罕見內建金屬配重、重量突破 10g 的超重量級 85 固鎖！', mod: { atk: 10, def: 16, sta: 6, dash: 2, burst: 2, lad: 8 } },
    { id: '9-80', name: '9-80', blades: 9, height: 80, weight: 6.5, burstResist: 82, img: './assets/parts/ratchets/9-80.webp', bestFor: ['defense', 'stamina'], tag: '高位防爆', desc: '80 高重心系列中抗爆裂最強的九齒固鎖，適合走高打點下壓或銀狼防爆玩法。', mod: { atk: 3, def: 11, sta: 9, dash: 1, burst: 8, lad: 7 } },
    { id: '5-80', name: '5-80', blades: 5, height: 80, weight: 6.9, burstResist: 68, img: './assets/parts/ratchets/5-80.webp', bestFor: ['stamina', 'balance'], tag: '高位重環', desc: '毒蛇之尾與三頭犬原裝固鎖，80 高度提供強大向下壓制與慣性。', mod: { atk: 5, def: 7, sta: 9, dash: 2, burst: -3, lad: 8 } },
    { id: '1-80', name: '1-80', blades: 1, height: 80, weight: 6.2, burstResist: 64, img: './assets/parts/ratchets/1-80.webp', bestFor: ['attack', 'balance'], tag: '高位偏心', desc: '將單側偏心重錘拉高至 8.0mm 的奇襲固鎖，適合高位猛砸流派。', mod: { atk: 12, def: 2, sta: -2, dash: 8, burst: -6, lad: 1 } },
    { id: '4-80', name: '4-80', blades: 4, height: 80, weight: 6.4, burstResist: 58, img: './assets/parts/ratchets/4-80.webp', bestFor: ['stamina', 'defense'], tag: '經典高位', desc: '魔導幻箭與騎士長槍初代原裝高位固鎖，外露四角較易被低攻手擊爆。', mod: { atk: 3, def: 5, sta: 7, dash: 1, burst: -10, lad: 4 } }
  ],

  BITS: [
    // ATTACK
    { id: 'LR', name: 'LR 低突襲軸', en: 'Low Rush', type: 'attack', weight: 1.9, teeth: 10, thickCollar: true, heightMod: -1, img: './assets/parts/bits/LR.webp', tag: '強攻神軸', desc: '降低 1mm 高度＋10齒小齒輪，兼顧低位掀翻力、連續 X 衝刺與優秀控場續航。', mod: { atk: 16, def: 4, sta: 6, dash: 18, burst: 14, lad: 4 } },
    { id: 'R', name: 'R 突襲軸', en: 'Rush', type: 'attack', weight: 2.0, teeth: 10, thickCollar: true, heightMod: 0, img: './assets/parts/bits/R.webp', tag: '連段控場', desc: '10 齒小直徑平底，比傳統平軸更省體力且可打出 2~3 次連續 X 衝刺，極難自爆出界。', mod: { atk: 14, def: 6, sta: 8, dash: 16, burst: 14, lad: 5 } },
    { id: 'UF', name: 'UF 下沉平軸', en: 'Under Flat', type: 'attack', weight: 1.9, teeth: 12, thickCollar: true, heightMod: -2, img: './assets/parts/bits/UF.webp', tag: '極低猛攻', desc: '比 LF 再低一階的極致貼盤平軸！專鑽對手底盤掀翻高重心持久與 CX 機體。', mod: { atk: 19, def: 1, sta: -6, dash: 18, burst: 14, lad: -4 } },
    { id: 'LF', name: 'LF 低平軸', en: 'Low Flat', type: 'attack', weight: 2.1, teeth: 12, thickCollar: true, heightMod: -1, img: './assets/parts/bits/LF.webp', tag: '超低極速', desc: '比標準平軸矮 1mm，初速極為猛烈且切入角度低，專配大刀／紫鯊一擊必殺。', mod: { atk: 18, def: 0, sta: -6, dash: 18, burst: 14, lad: -4 } },
    { id: 'V', name: 'V 漩渦軸', en: 'Vortex', type: 'attack', weight: 2.1, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/V.webp', tag: 'CX右旋加速', desc: '蒼龍勇氣原裝五芒右旋加速軸！右迴旋時抓地力與衝刺加速度比旋風軸更兇猛。', mod: { atk: 16, def: 3, sta: 1, dash: 18, burst: 14, lad: 2 } },
    { id: 'GR', name: 'GR 齒輪突襲', en: 'Gear Rush', type: 'attack', weight: 2.1, teeth: 10, thickCollar: true, heightMod: 0, img: './assets/parts/bits/GR.webp', tag: '咬軌連衝', desc: '九尾妖狐原裝！將 10 齒延伸到底端，保留 R 軸高續航同時大幅強化軌道衝刺頻率。', mod: { atk: 16, def: 4, sta: 5, dash: 19, burst: 14, lad: 3 } },
    { id: 'F', name: 'F 平軸', en: 'Flat', type: 'attack', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/F.webp', tag: '純粹暴走', desc: '經典寬平底＋12 齒 X 齒輪，高速繞盤與暴力 X 衝刺代表，標準強攻起點。', mod: { atk: 16, def: 2, sta: -4, dash: 17, burst: 14, lad: -2 } },
    { id: 'FF', name: 'FF 自由平軸', en: 'Free Flat', type: 'attack', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/FF.webp', tag: '減摩強攻', desc: '具備自由旋轉機構的平底攻擊軸，大幅減少平軸繞盤磨耗，兼顧猛攻與留存。', mod: { atk: 14, def: 5, sta: 6, dash: 15, burst: 14, lad: 5 } },
    { id: 'A', name: 'A 加速軸', en: 'Accel', type: 'attack', weight: 2.6, teeth: 16, thickCollar: true, heightMod: 0, img: './assets/parts/bits/A.webp', tag: '16齒極速', desc: '16 齒大直徑加速齒輪＋寬平底，軌道極限衝刺速度驚人，適合開局速戰速決。', mod: { atk: 17, def: 2, sta: -7, dash: 20, burst: 14, lad: -3 } },
    { id: 'GF', name: 'GF 齒輪平軸', en: 'Gear Flat', type: 'attack', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/GF.webp', tag: '全齒狂衝', desc: '將齒輪一路延伸至軸底的狂暴平軸，咬軌率極高但自控難度也最高。', mod: { atk: 17, def: 0, sta: -8, dash: 19, burst: 14, lad: -5 } },
    { id: 'C', name: 'C 旋風軸', en: 'Cyclone', type: 'attack', weight: 2.1, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/C.webp', tag: '左旋加速', desc: '底端呈五芒星旋風狀的攻擊軸，左迴旋使用時抓地與加速更猛烈，右旋偏靈活游走。', mod: { atk: 14, def: 3, sta: 0, dash: 15, burst: 14, lad: 1 } },
    { id: 'RA', name: 'RA 橡膠加速軸', en: 'Rubber Accel', type: 'attack', weight: 3.1, teeth: 16, thickCollar: true, heightMod: 0, img: './assets/parts/bits/RA.webp', tag: '橡膠超抓地', desc: '底部包覆高摩擦橡膠且重達 3.1g！前 3 秒爆發力與抗擊飛抓地力極強，但耐力極短。', mod: { atk: 19, def: 8, sta: -14, dash: 16, burst: 14, lad: -10 } },
    { id: 'Q', name: 'Q 跳跳軸', en: 'Quake', type: 'attack', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/Q.webp', tag: '跳躍奇襲', desc: '俗稱跳跳軸（震動軸），偏心斜切平底會讓陀螺在盤面彈跳移動，打出空降爆擊！', mod: { atk: 15, def: -4, sta: -10, dash: 14, burst: 12, lad: -8 } },

    // STAMINA
    { id: 'B', name: 'B 球軸', en: 'Ball', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/B.webp', tag: '持久基準', desc: '圓滑低摩擦半球底，自動回中能力與轉速留存度極高，持久型最穩定的冠軍軸心。', mod: { atk: -6, def: 8, sta: 20, dash: -6, burst: -8, lad: 14 } },
    { id: 'FB', name: 'FB 自由球軸', en: 'Free Ball', type: 'stamina', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/FB.webp', tag: '卸力持久', desc: '底端球體與外環分離可自由旋轉，大幅降低盤面摩擦並吸收橫向衝擊，銀狼絕配。', mod: { atk: -6, def: 10, sta: 19, dash: -6, burst: -6, lad: 15 } },
    { id: 'LO', name: 'LO 低小球軸', en: 'Low Orb', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: -1, img: './assets/parts/bits/LO.webp', tag: '低重心持久', desc: '比一般球軸低 1mm 且曲率更緊湊，防掀翻能力優於 B 軸，在持久內戰與抗攻表現極佳。', mod: { atk: -4, def: 11, sta: 18, dash: -4, burst: -5, lad: 13 } },
    { id: 'WB', name: 'WB 圍牆球軸', en: 'Wall Ball', type: 'stamina', weight: 2.3, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/WB.webp', tag: '防倒神球', desc: '球底外圍增設一圈防傾護牆！受撞傾斜時立刻撐住姿態不側翻，三頭犬與雄獅神軸。', mod: { atk: -4, def: 13, sta: 18, dash: -5, burst: -4, lad: 16 } },
    { id: 'O', name: 'O 小球軸', en: 'Orb', type: 'stamina', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/O.webp', tag: '敏捷持久', desc: '小半徑圓球底，移動靈活性比 B 軸高、更能閃避攻擊手首波衝刺軌跡。', mod: { atk: -4, def: 10, sta: 17, dash: -2, burst: -6, lad: 12 } },
    { id: 'G', name: 'G 滑行軸', en: 'Glide', type: 'stamina', weight: 2.5, teeth: 16, thickCollar: false, heightMod: 0, img: './assets/parts/bits/G.webp', tag: 'POM低摩擦', desc: '採用超滑順 POM 材質寬大球底，平轉摩擦極小、穩定滑行能力與持久表現十分出色。', mod: { atk: -5, def: 9, sta: 18, dash: -4, burst: -7, lad: 14 } },
    { id: 'DB', name: 'DB 圓盤球軸', en: 'Disk Ball', type: 'stamina', weight: 3.1, teeth: 12, thickCollar: false, heightMod: 1, img: './assets/parts/bits/DB.webp', tag: '加重外環球', desc: '神杖原裝軸！附帶寬圓盤大幅增重至 3.1g 強化遠心力，但高度較高較易被低攻擊爆。', mod: { atk: -4, def: 6, sta: 18, dash: -6, burst: -12, lad: 12 } },
    { id: 'GB', name: 'GB 齒輪球軸', en: 'Gear Ball', type: 'stamina', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/GB.webp', tag: '主動持久', desc: '延伸齒輪的球軸，在保持持久力的同時更易觸發軌道回防或躲避攻擊。', mod: { atk: 0, def: 7, sta: 15, dash: 4, burst: -8, lad: 10 } },

    // BALANCE
    { id: 'H', name: 'H 六角軸', en: 'Hexa', type: 'balance', weight: 2.6, teeth: 16, thickCollar: true, heightMod: 0, img: './assets/parts/bits/H.webp', tag: '防爆鐵壁', desc: '重達 2.6g 的粗軸頸防爆六角錐底！被猛攻仍能咬盤防擊飛並保有高續航，神杖/騎士必備神軸。', mod: { atk: 6, def: 18, sta: 12, dash: 6, burst: 18, lad: 10 } },
    { id: 'P', name: 'P 尖點軸', en: 'Point', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/P.webp', tag: '攻守切換', desc: '平底中央鑲嵌凸點：平射走中盤持久、斜射變高速猛攻，兼具高防爆粗軸頸的萬用平衡王。', mod: { atk: 12, def: 9, sta: 11, dash: 12, burst: 14, lad: 10 } },
    { id: 'L', name: 'L 水平軸', en: 'Level', type: 'balance', weight: 2.7, teeth: 16, thickCollar: true, heightMod: 0, img: './assets/parts/bits/L.webp', tag: '重質尾盤', desc: '2.7g 超重三階平底＋16 齒大齒輪，姿態補正能力極強，兼顧重擊爆發與優異尾盤穩定。', mod: { atk: 14, def: 10, sta: 9, dash: 14, burst: 14, lad: 14 } },
    { id: 'K', name: 'K 踢擊軸', en: 'Kick', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/K.webp', tag: '六角突擊', desc: '結合六角穩定輪廓與平底推進的進階強攻平衡軸，衝擊時姿態不亂且爆發力強！', mod: { atk: 15, def: 9, sta: 8, dash: 15, burst: 14, lad: 9 } },
    { id: 'TK', name: 'TK 變形踢擊', en: 'Trans Kick', type: 'balance', weight: 2.5, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/TK.webp', tag: '高低變形踢', desc: '踢擊軸的高低變形進化版，軌道加速可切換高度打出多變打點！', mod: { atk: 14, def: 9, sta: 8, dash: 14, burst: 14, lad: 9 } },
    { id: 'E', name: 'E 升降軸', en: 'Elevate', type: 'balance', weight: 3.1, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/E.webp', tag: '逆旋 LAD 神軸', desc: '俗稱飛盤軸／升降軸，寬大圓盤裙邊重達 3.1g！搭左旋青龍具備無敵尾盤吸轉（LAD）反殺能力。', mod: { atk: 8, def: 6, sta: 14, dash: 10, burst: -8, lad: 22 } },
    { id: 'M', name: 'M 融合軸', en: 'Merge', type: 'balance', weight: 2.5, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/M.webp', tag: '橡膠複合平衡', desc: '帝王威能與武士聖劍收錄的新世代平衡軸，融合穩盤與突襲雙重特性。', mod: { atk: 13, def: 11, sta: 9, dash: 13, burst: 14, lad: 10 } },
    { id: 'Z', name: 'Z 閃電軸', en: 'Zap', type: 'balance', weight: 2.3, teeth: 16, thickCollar: true, heightMod: 0, img: './assets/parts/bits/Z.webp', tag: '16齒尖點', desc: '16 齒大齒輪結合尖點軸底，兼具極高速 X 衝刺爆發與中盤定位能力。', mod: { atk: 14, def: 7, sta: 7, dash: 17, burst: 14, lad: 8 } },
    { id: 'T', name: 'T 錐軸', en: 'Taper', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/T.webp', tag: '持久強攻', desc: '斜切平底錐形設計，兼具高速攻擊性與比平軸更優秀的尾盤姿態回復力。', mod: { atk: 13, def: 6, sta: 8, dash: 13, burst: 14, lad: 8 } },
    { id: 'HT', name: 'HT 高錐軸', en: 'High Taper', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 1, img: './assets/parts/bits/HT.webp', tag: '高位強攻', desc: '拉高 1mm 的錐軸，強化由上往下的鎮壓打點，適合地獄鎖鏈或高位強攻配置。', mod: { atk: 12, def: 7, sta: 8, dash: 11, burst: 12, lad: 7 } },
    { id: 'U', name: 'U 聯合軸', en: 'Unite', type: 'balance', weight: 2.2, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/U.webp', tag: '圓滑平衡', desc: '平底結合圓球中心，比 P 軸轉場更順滑，適合中盤駐守兼反擊的平衡型機體。', mod: { atk: 10, def: 10, sta: 12, dash: 10, burst: 14, lad: 11 } },
    { id: 'GP', name: 'GP 齒輪尖點', en: 'Gear Point', type: 'balance', weight: 2.3, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/GP.webp', tag: '強衝尖點', desc: '齒輪延伸至底部的尖點軸，斜射時比 P 軸更容易爆發強力 X 衝刺。', mod: { atk: 13, def: 7, sta: 8, dash: 15, burst: 14, lad: 8 } },
    { id: 'TP', name: 'TP 變形尖點', en: 'Trans Point', type: 'balance', weight: 2.5, teeth: 12, thickCollar: true, heightMod: 0, img: './assets/parts/bits/TP.webp', tag: '雙高度變形', desc: '在軌道加速衝刺時能自動切換高低模式！對戰中動態改變打點高度的特殊軸心。', mod: { atk: 12, def: 8, sta: 9, dash: 13, burst: 14, lad: 9 } },

    // DEFENSE
    { id: 'UN', name: 'UN 下沉針軸', en: 'Under Needle', type: 'defense', weight: 1.9, teeth: 12, thickCollar: false, heightMod: -2, img: './assets/parts/bits/UN.webp', tag: '極低駐防', desc: '大幅壓低高度的尖針底，將整顆陀螺壓至貼盤防禦姿態，極難被攻擊手由下方掀飛。', mod: { atk: 0, def: 18, sta: 13, dash: -4, burst: -2, lad: 8 } },
    { id: 'W', name: 'W 楔形軸', en: 'Wedge', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/W.webp', tag: 'CX細針穩防', desc: '英仙幽冥原裝超細銳利楔形針軸！摩擦極小且定點回中精準，兼顧防守與不錯持久。', mod: { atk: 0, def: 16, sta: 14, dash: -5, burst: -3, lad: 10 } },
    { id: 'D', name: 'D 圓點軸', en: 'Dot', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/D.webp', tag: '多點防滑', desc: '針底周圍環繞多顆止滑凸點，受撞傾斜瞬間立刻剎車止滑，防擊飛表現相當出色。', mod: { atk: 0, def: 16, sta: 12, dash: -5, burst: -3, lad: 9 } },
    { id: 'HN', name: 'HN 高針軸', en: 'High Needle', type: 'defense', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 1, img: './assets/parts/bits/HN.webp', tag: '高位反震', desc: '拉高整體打點的反制針軸，斜角承受撞擊後較不易被擠出盤外。', mod: { atk: 2, def: 15, sta: 11, dash: -6, burst: -4, lad: 6 } },
    { id: 'BS', name: 'BS 彈跳針軸', en: 'Bound Spike', type: 'defense', weight: 2.2, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/BS.webp', tag: '彈簧吸震', desc: '內建垂直避震彈簧的尖針軸，能吸收對手下砸與正撞衝擊，降低被彈出盤外風險。', mod: { atk: 1, def: 16, sta: 10, dash: -5, burst: -2, lad: 7 } },
    { id: 'GN', name: 'GN 齒輪針軸', en: 'Gear Needle', type: 'defense', weight: 2.1, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/GN.webp', tag: '反擊針軸', desc: '獅王盾原裝防禦軸，齒輪延伸到底端使其受撞後能咬軌反擊，不再只被動挨打。', mod: { atk: 4, def: 14, sta: 10, dash: 2, burst: -4, lad: 6 } },
    { id: 'MN', name: 'MN 金屬針軸', en: 'Metal Needle', type: 'defense', weight: 2.7, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/MN.webp', tag: '金屬配重針', desc: '尖端採金屬材質重達 2.7g，大幅拉低重心並提升定點耐力（請注意部分賽事禁用）。', mod: { atk: 2, def: 14, sta: 15, dash: -6, burst: -4, lad: 8 } },
    { id: 'N', name: 'N 針軸', en: 'Needle', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/N.webp', tag: '標準定點', desc: '初代標準定點防禦針軸，穩居盤心不動如山，但抗側面強襲較弱於 HN／H 軸。', mod: { atk: -2, def: 13, sta: 12, dash: -8, burst: -6, lad: 5 } },
    { id: 'S', name: 'S 尖刺軸', en: 'Spike', type: 'defense', weight: 2.0, teeth: 12, thickCollar: false, heightMod: 0, img: './assets/parts/bits/S.webp', tag: '極細定點', desc: '犀牛鐵角原裝極細尖刺底，單點摩擦極低但傾斜後容易失衡。', mod: { atk: -2, def: 12, sta: 11, dash: -8, burst: -6, lad: 4 } }
  ],

  // 依歷屆世界賽／GP總決賽／亞洲賽／台日G1冠軍實戰數據建立各戰刃主流流派
  BLADE_ARCHETYPES: {
    'wizard-rod': [
      { title: '🏆 2025/2026世界冠軍鐵壁流', assist: null, ratchet: '1-60', bit: 'H', desc: '2025東京世界盃＆2026曼谷GP雙料公開組冠軍配置！1-60脫袋＋六角防爆幾乎無解。' },
      { title: '🏆 經典亞洲／WBO冠軍純持久', assist: null, ratchet: '9-60', bit: 'B', desc: '歷屆大賽出場率最高的純持久神配置，防爆 9-60 搭球軸穩收持久勝。' },
      { title: '🏆 台灣 G1 冠軍自由球流', assist: null, ratchet: '1-60', bit: 'FB', desc: '台灣 G1 成人組奪冠思路，結合 1-60 重心脫困與自由球超低摩擦。' },
      { title: '🏆 日本極限盃低重心球軸', assist: null, ratchet: '3-60', bit: 'B', desc: '將 9-60 讓給隊友時的頂尖替代方案，三瓣低穩耐力依舊制霸。' }
    ],
    'shark-scale': [
      { title: '🏆 2026 GP 世界冠軍重攻流', assist: null, ratchet: '7-60', bit: 'LR', desc: '2026 曼谷 GP 世界冠軍 TOKYOMO 愛用！7.1g超重七瓣搭低突襲暴力清場。' },
      { title: '🏆 2025 世界冠軍中重強襲流', assist: null, ratchet: '7-70', bit: 'LR', desc: '2025 東京世界冠軍配置，7.3g 厚重中位結合低突襲連擊壓制。' },
      { title: '🏆 日本 G1／亞洲賽低空連段', assist: null, ratchet: '3-60', bit: 'LR', desc: '最經典的 3-60 低重心高壓追擊，專拆純持久單核陣容。' },
      { title: '🏆 台灣 G1 冠軍六瓣突襲流', assist: null, ratchet: '6-60', bit: 'R', desc: '當 3-60/7-60 讓給隊友時的台灣 G1 奪冠高勝率配置！' }
    ],
    'wyvern-hover': [
      { title: '🏆 2025 世界冠軍奇襲流', assist: null, ratchet: '9-60', bit: 'R', desc: '2025 東京世界大賽公開組冠軍奪冠隊員！防爆 9-60 配突襲軸極限反殺。' },
      { title: '🏆 國際賽主流偏心踢擊流', assist: null, ratchet: '1-60', bit: 'K', desc: 'WBO 與歐美亞主流高勝率配法，長橢圓偏心結合踢擊軸姿態穩健。' },
      { title: '⚡ 超重低突襲清場流', assist: null, ratchet: '7-60', bit: 'LR', desc: '補足質量並壓低重心，用不規則刃面把對手直接彈出盤外。' }
    ],
    'aero-pegasus': [
      { title: '🏆 日本 G1／亞洲冠軍先鋒流', assist: null, ratchet: '7-60', bit: 'L', desc: '亞洲與日本 G1 冠軍常見先鋒！7.1g 重環配水平軸兼具爆發與尾盤回正。' },
      { title: '🏆 日本極限盃極速一擊流', assist: null, ratchet: '1-60', bit: 'LF', desc: '日本 G1 極限盃奪冠快攻位！開局秒殺對手持久錨點。' },
      { title: '🏆 WBO 冠軍偏心突襲流', assist: null, ratchet: '1-60', bit: 'R', desc: '高爆發與多段軌道連衝兼得，極少自爆出界。' },
      { title: '⚡ 經典低突襲三翼對齊', assist: null, ratchet: '3-60', bit: 'LR', desc: '三翼完美對齊 3-60，低空貼盤連擊手感最順。' }
    ],
    'phoenix-wing': [
      { title: '🏆 2024–25 冠軍連段王道流', assist: null, ratchet: '3-60', bit: 'R', desc: '歷屆亞洲賽與 WBO 冠軍常青神配置，三羽對齊 3-60 連發精準 X 衝刺。' },
      { title: '🏆 賽事重壓中位突襲流', assist: null, ratchet: '7-70', bit: 'R', desc: 'WBO 冠軍變體！以 7.3g 中位壓制對手低位防禦，對撞質量極猛。' },
      { title: '💥 偏心低空重砲流', assist: null, ratchet: '1-60', bit: 'LR', desc: '單側集中質量搭配低突襲，直接掀飛持久重機。' },
      { title: '⚖️ 全能中盤反打流', assist: null, ratchet: '5-60', bit: 'P', desc: '斜射猛攻、平射中盤駐守，容錯率極高。' }
    ],
    'cobalt-dragoon': [
      { title: '🏆 歷屆大賽冠軍逆旋神流', assist: null, ratchet: '5-60', bit: 'E', desc: '全環境最經典左旋冠軍配法！五瓣厚環配升降軸尾盤吸轉完克魔導神杖。' },
      { title: '🏆 防爆九齒吸轉流', assist: null, ratchet: '9-60', bit: 'E', desc: 'WBO 大賽高晉級率配法，改搭 9-60 大幅降低對攻被擊爆風險。' },
      { title: '⚔️ 暴力左旋強攻流', assist: null, ratchet: '1-60', bit: 'LR', desc: '放棄吸轉改走正面低空強拆，出奇不意擊飛敵手。' },
      { title: '⚖️ 重軸水平平衡流', assist: null, ratchet: '7-60', bit: 'L', desc: '兼顧左旋衝擊爆發與超強尾盤 LAD 補正。' }
    ],
    'meteor-dragoon': [
      { title: '🏆 UX 左旋超重吸轉流', assist: null, ratchet: '7-60', bit: 'E', desc: '超重左旋外重心搭升降軸，尾盤吸轉與壓迫感滿分。' },
      { title: '🛡️ 九齒防爆吸轉流', assist: null, ratchet: '9-60', bit: 'E', desc: '極大化防爆裂，穩健處理快攻突襲。' },
      { title: '⚔️ 重裝左旋硬拆流', assist: null, ratchet: '5-60', bit: 'L', desc: '水平軸強化正面換血與尾盤穩定性。' }
    ],
    'silver-wolf': [
      { title: '🏆 日本 G1 極限盃控場吸轉流', assist: null, ratchet: '9-60', bit: 'E', desc: '日本極限盃冠軍隊實戰奇招！自由旋轉環配升降軸超強尾盤均衡。' },
      { title: '🏆 經典高位自由卸力流', assist: null, ratchet: '3-80', bit: 'FB', desc: '拉高重心讓自由旋轉外環迎擊並卸除撞擊，台灣賽事高人氣！' },
      { title: '🛡️ 低位防爆六角鐵壁流', assist: null, ratchet: '9-60', bit: 'H', desc: '面對強攻陣容不動如山，反震讓對手耗盡體力。' },
      { title: '🧊 無刃防倒穩盤流', assist: null, ratchet: '0-80', bit: 'WB', desc: '無凸刃厚環配圍牆球，極致抗傾斜防翻車。' }
    ],
    'clock-mirage': [
      { title: '🏆 台灣 G1 超低貼盤持久流', assist: null, ratchet: '4-55', bit: 'LO', desc: '2026 台灣 G1 與國際賽熱門超低重心神配法，極致壓低抗掀翻！' },
      { title: '🏆 7-55 超低厚壁持久流', assist: null, ratchet: '7-55', bit: 'LO', desc: '比 4-55 更重更抗爆，37g 正圓鐘盤長局幾乎不敗。' },
      { title: '⏳ 九齒原裝高耐力流', assist: null, ratchet: '9-65', bit: 'LO', desc: '原裝高容錯防爆持久配置，適合應對連段強攻。' },
      { title: '🛡️ 九齒球軸王道流', assist: null, ratchet: '9-60', bit: 'B', desc: '標準球軸穩居中盤，單挑持久無懈可擊。' }
    ],
    'tyranno-beat': [
      { title: '🏆 台灣賽場偏心水平流', assist: null, ratchet: '1-60', bit: 'L', desc: '台灣巴哈與 G1 賽事高勝率重擊配法，爆發與尾盤姿態補正兼備！' },
      { title: '🏆 WBO 冠軍攻守全能流', assist: null, ratchet: '5-60', bit: 'P', desc: '平射穩守、斜射猛攻，大賽最萬用的反打王牌。' },
      { title: '🔥 超重中位連擊流', assist: null, ratchet: '7-70', bit: 'R', desc: '46g+ 中位重壓砸擊，上下連段反震超猛。' },
      { title: '🛡️ 重裝防反六角流', assist: null, ratchet: '7-60', bit: 'H', desc: '硬吃強攻並靠不規則重刃把對手彈飛。' }
    ],
    'impact-drake': [
      { title: '💥 48g橡膠推土機', assist: null, ratchet: '7-60', bit: 'LR', desc: '超重固鎖配橡膠刃與低突襲，開局前 5 秒暴力清盤。' },
      { title: '⚡ 極速爆裂強拆流', assist: null, ratchet: '9-60', bit: 'LF', desc: '高防爆 9-60 配低平軸，專攻魔導神杖底盤。' },
      { title: '🔥 偏心一發入魂流', assist: null, ratchet: '1-60', bit: 'R', desc: '單側偏心結合橡膠高摩擦，極限擊飛對手。' }
    ],
    'dran-buster': [
      { title: '🏆 大賽一發入魂偏心流', assist: null, ratchet: '1-60', bit: 'LF', desc: '1-60 凸刃對齊劍尖，開局 3 秒一發秒殺持久王！' },
      { title: '⚡ 貼盤超低突襲流', assist: null, ratchet: '1-60', bit: 'LR', desc: '略降自爆風險、保有第二次衝刺補刀機會。' },
      { title: '🔥 下沉平軸狙擊流', assist: null, ratchet: '3-60', bit: 'UF', desc: '極致貼地切入，從正下方把對手整顆鏟飛。' }
    ],
    'emperor-might': [
      { title: '🏆 CX 賽場超重破陣流', assist: 'H', ratchet: '7-60', bit: 'R', desc: '總重 50g+ 輾壓傳統 BX/UX 機體，正面硬拆無敵。' },
      { title: '🛡️ 巨輪防爆鐵壁流', assist: 'W', ratchet: '9-60', bit: 'H', desc: '換裝 W 巨輪輔助刃與六角軸，化身不動如山重堡壘。' },
      { title: '⚖️ 重裝水平全能流', assist: 'H', ratchet: '5-60', bit: 'L', desc: '兼具強襲破壞力與優異尾盤姿態補正。' }
    ],
    'pegasus-blast': [
      { title: '🏆 CX 巨輪超重強攻流', assist: 'W', ratchet: '3-60', bit: 'LR', desc: 'CX 賽場最夯改法：W 輔助刃補滿質量與續航！' },
      { title: '💥 強襲偏心爆發流', assist: 'A', ratchet: '1-60', bit: 'LF', desc: '保留三翼強襲輔助刃，追求開局極限擊飛。' },
      { title: '🔥 重裝踢擊連段流', assist: 'H', ratchet: '7-60', bit: 'K', desc: '超重撞擊配六角踢擊軸，衝擊後姿態不亂。' }
    ],
    'cerberus-flame': [
      { title: '⏳ 巨輪卸力持久流', assist: 'W', ratchet: '9-60', bit: 'FB', desc: 'W 巨輪＋自由球打造 48g 級超重持久坦克。' },
      { title: '🧱 防倒圍牆球流', assist: 'W', ratchet: '0-60', bit: 'WB', desc: '無刃低環配圍牆球，受猛撞仍穩立盤心。' },
      { title: '🛡️ 自由防爆六角流', assist: 'F', ratchet: '7-60', bit: 'H', desc: '自由旋轉輔助環搭六角防爆軸，專克快攻陣。' }
    ],
    'knight-mail': [
      { title: '🛡️ 鋼珠重裝防反流', assist: null, ratchet: '7-60', bit: 'H', desc: '鋼珠吸震＋7.1g 重環＋六角軸，快攻手頭號噩夢。' },
      { title: '🧱 超低貼盤下沉流', assist: null, ratchet: '9-60', bit: 'UN', desc: '壓低車身貼盤駐守，讓攻擊手無法從下方掀翻。' },
      { title: '⚖️ 防禦反攻尖點流', assist: null, ratchet: '5-60', bit: 'P', desc: '具備主動反打能力的攻守兼備型騎士。' }
    ],
    'leon-crest': [
      { title: '🛡️ 七角鐵壁防爆流', assist: null, ratchet: '7-60', bit: 'H', desc: '七瓣重環對齊七角厚盾，搭六角軸硬吃一切強攻。' },
      { title: '🧱 貼盤止滑防禦流', assist: null, ratchet: '9-60', bit: 'D', desc: '圓點軸受撞即剎車，極難被擠出戰鬥盤。' },
      { title: '⏳ 防倒圍牆持久流', assist: null, ratchet: '0-70', bit: 'WB', desc: '厚實無刃環搭圍牆球，穩拿持久分。' }
    ],
    'scorpio-spear': [
      { title: '⚖️ 超重無刃踢擊流', assist: null, ratchet: '0-70', bit: 'K', desc: '近 40g 戰刃配 0-70 無刃環，對撞穩如磐石。' },
      { title: '🛡️ 防爆重裝六角流', assist: null, ratchet: '9-60', bit: 'H', desc: '壓低重心強化防爆，硬扛任何重砲連擊。' },
      { title: '⚔️ 重型低突襲強攻', assist: null, ratchet: '7-60', bit: 'LR', desc: '善用近 49g 總重化作暴力推土機！' }
    ]
  },

  META_COMBOS: [
    { blade: 'wizard-rod', ratchet: '1-60', bit: 'H', tier: '🏆 冠軍', source: '2025 世界盃 & 2026 GP 世界冠軍', role: '雙料世界冠軍鐵壁錨點', note: '2025 東京世界盃與 2026 曼谷 GP 公開組雙冠王同款！1-60 脫袋＋六角粗軸防爆，攻守容錯率當代第一。' },
    { blade: 'shark-scale', ratchet: '7-60', bit: 'LR', tier: '🏆 冠軍', source: '2026 曼谷 GP 世界總決賽冠軍', role: '世界冠軍重裝強攻手', note: 'TOKYOMO 奪冠主力！7.1g 最重 60 固鎖配低突襲，對持久與防禦陣具備毀滅性壓制力。' },
    { blade: 'wyvern-hover', ratchet: '9-60', bit: 'R', tier: '🏆 冠軍', source: '2025 東京世界大賽公開組冠軍', role: '世界冠軍奇襲反殺王', note: '土耳其世界冠軍 Fahreddin 奪冠功臣！不規則長橢圓刃形常在極限邊緣逆轉擊飛。' },
    { blade: 'aero-pegasus', ratchet: '7-60', bit: 'L', tier: '🏆 冠軍', source: '日本 G1／亞洲賽冠軍先鋒', role: 'G1 冠軍全能重擊先鋒', note: '日本與亞洲大賽高奪冠率配置，7-60 補滿質量並靠水平軸穩定尾盤。' },
    { blade: 'wizard-rod', ratchet: '9-60', bit: 'B', tier: '🏆 冠軍', source: '2024–2026 亞洲賽 & WBO 常勝冠軍', role: '純持久環境絕對基準', note: '以最小暴露固鎖 9-60 彌補球軸細軸頸弱點，長局耐力幾乎無人能敵。' },
    { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E', tier: '🏆 冠軍', source: '亞洲賽 & WBO 冠軍逆旋王牌', role: '左旋尾盤吸轉殺手', note: '左旋青龍搭升降軸，歷屆賽事最穩定反殺右旋魔導神杖 9-60B 的冠軍對策。' },
    { blade: 'phoenix-wing', ratchet: '3-60', bit: 'R', tier: '🏆 冠軍', source: '2024–2025 亞洲賽 & WBO 冠軍', role: '歷屆常青連段強攻王', note: '紅鳳凰三羽刃與 3-60 重心對齊，搭 R 軸可打出多次精準 X 衝刺不易自爆。' },
    { blade: 'silver-wolf', ratchet: '9-60', bit: 'E', tier: '🏆 冠軍', source: '日本 G1 極限盃奪冠陣容', role: 'G1 冠軍自由環控場', note: '日本極限盃頂尖實戰配法，以自由旋轉外環結合升降軸奪取尾盤均衡勝。' },
    { blade: 'clock-mirage', ratchet: '4-55', bit: 'LO', tier: '🏆 冠軍', source: '2026 台灣 G1 & 國際賽主流', role: '超低重心正圓持久王', note: '37g 極致正圓鐘盤配 4-55 超低固鎖與低小球，緊貼盤面極難被掀飛。' },
    { blade: 'wizard-rod', ratchet: '1-60', bit: 'FB', tier: '🏆 冠軍', source: '2026 台灣 G1 成人組奪冠思路', role: '台灣 G1 偏心自由球神杖', note: '結合 1-60 口袋脫困與自由球超低摩擦，同時把 9-60 讓給隊友使用。' },
    { blade: 'shark-scale', ratchet: '7-70', bit: 'LR', tier: '🏆 冠軍', source: '2025 世界大賽公開組冠軍', role: '世界冠軍 7-70 壓制鯊', note: '以 7.3g 超重 7-70 固鎖配合低突襲軸，兼具高位下壓與低空衝刺爆發。' },
    { blade: 'aero-pegasus', ratchet: '1-60', bit: 'LF', tier: '🏆 冠軍', source: '日本 G1 極限盃冠軍快攻位', role: '極速破陣爆發天馬', note: '開局極限速度直接強拆對手持久錨點，專門搶 2~3 分終結賽局。' },
    { blade: 'emperor-might', assist: 'H', ratchet: '7-60', bit: 'R', tier: 'T0', source: 'CX 賽場重裝霸主', role: '超重 50g+ CX 破陣王', note: '黑帝王疊加 H 重裝輔助刃與 7-60，總重量輾壓傳統 BX/UX 機體！' },
    { blade: 'pegasus-blast', assist: 'W', ratchet: '3-60', bit: 'LR', tier: 'T0', source: 'CX 頂級強攻', role: '重裝巨輪爆擊天馬', note: 'CX 天馬裝上 W 巨輪輔助刃補滿續航與質量，攻守表現極度恐怖。' },
    { blade: 'shark-scale', ratchet: '3-60', bit: 'LR', tier: 'T0', source: 'Metabeys & 亞洲賽主流', role: '低空高壓連擊手', note: '三瓣低重心持續高壓追擊能力極強，搭 LR 軸能貼盤切入各種重型持久陣。' },
    { blade: 'tyranno-beat', ratchet: '1-60', bit: 'L', tier: 'T0', source: '台灣巴哈 & G1 熱門王牌', role: '偏心重鎚水平反殺流', note: '1-60 強化紅暴龍一擊反震，L 軸確保激烈碰撞後姿態迅速回正。' },
    { blade: 'wyvern-hover', ratchet: '1-60', bit: 'K', tier: 'T0', source: 'WBO 國際賽高勝率配法', role: '偏心踢擊反彈狙擊手', note: '1-60 結合六角踢擊軸，兼顧強襲爆發與防擊飛穩定性。' },
    { blade: 'cerberus-flame', assist: 'W', ratchet: '9-60', bit: 'FB', tier: 'T1', source: 'CX 持久防禦頂點', role: '巨輪卸力三頭犬', note: 'W 巨輪輔助刃＋9-60＋自由球打造超重持久防反堡壘。' },
    { blade: 'meteor-dragoon', ratchet: '7-60', bit: 'E', tier: 'T1', source: 'UX 左旋進化霸主', role: '超重左旋逆轉王', note: '隕石青龍搭重裝 7-60 與升降軸，兼具正撞威嚇與吸轉尾盤。' },
    { blade: 'silver-wolf', ratchet: '3-80', bit: 'FB', tier: 'T1', source: 'BeybladeHub 熱門榜', role: '高位卸力持久防禦', note: '銀狼利用 80 高度讓自由旋轉環迎戰攻擊型撞擊，搭自由球減少磨耗。' },
    { blade: 'tyranno-beat', ratchet: '5-60', bit: 'P', tier: 'T1', source: 'WBO 平衡常勝軍', role: '攻守切換全能反打', note: '紅暴龍依對手發射角度切換猛攻或穩守中盤，極少遇到絕對天敵。' },
    { blade: 'impact-drake', ratchet: '7-60', bit: 'LR', tier: 'T1', source: 'Metabeys 重擊強攻', role: '48g 橡膠推土機', note: '39g 橡膠刃配最重 60 固鎖與低突襲，開局瞬間彈飛任何防線。' },
    { blade: 'dran-buster', ratchet: '1-60', bit: 'LF', tier: 'T1', source: 'BeybladeHub 一擊流', role: '極致偏心一發入魂', note: '大刀對齊 1-60 單凸刃，開局前 3 秒具備擊飛任何持久王的爆發力。' },
    { blade: 'knight-mail', ratchet: '7-60', bit: 'H', tier: 'T1', source: '防反主流代表', role: '鋼珠吸震鐵壁', note: '內置鋼珠配重裝 7-60 與六角軸，硬吃快攻並把對方反震出場。' },
    // === 路人比賽／G3 店家賽最常用配置（高出場率・好入手・開箱微調） ===
    { blade: 'phoenix-wing', ratchet: '9-60', bit: 'R', tier: '👥 路人愛用', source: 'G3 店家賽出場率 Top 1', role: '國民紅鳳凰（只換 R 軸）', note: 'BX-23 原裝就送 9-60！路人比賽最常見改法，只換一顆 R 軸就擁有極高防爆與強攻表現。' },
    { blade: 'silver-wolf', ratchet: '9-70', bit: 'FB', tier: '👥 路人愛用', source: '台灣 G3 店家賽常客', role: '國民防反銀狼', note: '把 9-60 讓給神杖時，路人玩家最常幫銀狼換上 9-70＋原裝 FB 軸，穩扛強攻又好湊。' },
    { blade: 'impact-drake', ratchet: '9-60', bit: 'LR', tier: '👥 路人愛用', source: 'G3 開箱直出神機', role: '免改裝暴力推土機', note: 'UX-11 豪華組原裝即頂配！完全不用額外買改裝零件，買完拆盒就能在路人賽大殺四方。' },
    { blade: 'wizard-rod', ratchet: '5-70', bit: 'B', tier: '👥 路人愛用', source: '新手必組平價神杖', role: '兩盒成形持久王', note: '用 UX-03 原裝 5-70 搭 BX-03 球軸 B，不需搶稀有 9-60/1-60 依然穩贏絕大多數路人局！' },
    { blade: 'shark-scale', ratchet: '1-70', bit: 'LR', tier: '👥 路人愛用', source: '2026 G3 預賽高選用率', role: '店家賽暴力砍擊鯊', note: '2026 年地方 G3 賽場出鏡率爆表，1-70 兼顧偏心爆發與對撞壓制，搶分極快。' },
    { blade: 'phoenix-wing', ratchet: '3-60', bit: 'F', tier: '👥 路人愛用', source: '新手入門平價強攻', role: '經典暴走紅鳳凰', note: '沒有 R/LR 軸時最常見的路人改法！拿蒼龍神劍原裝 3-60F 裝在紅鳳凰上，破壞力直接起飛。' },
    { blade: 'cobalt-dragoon', ratchet: '9-60', bit: 'L', tier: '👥 路人愛用', source: 'G3 路人無 E 軸替代方案', role: '左旋水平強攻青龍', note: '抽不到 E 升降軸時的店家賽最夯改法！改搭 9-60L 正面硬拚且極難被擊爆。' },
    { blade: 'tyranno-beat', ratchet: '3-60', bit: 'R', tier: '👥 路人愛用', source: '台灣路人賽愛用反打', role: '連衝暴龍重擊流', note: '店家賽極常見的高容錯強攻配置，比原裝 4-70Q 穩定十倍，碰撞反震超有感。' },
    { blade: 'weiss-tiger', ratchet: '3-60', bit: 'U', tier: '👥 路人愛用', source: '單盒開箱即戰代表', role: '免改裝萬用聖白虎', note: 'BX-33 原裝 3-60U 體質均衡、不易爆裂，親子組與路人交流賽極常見的高 CP 機體。' },
    { blade: 'dran-sword', ratchet: '3-60', bit: 'R', tier: '👥 路人愛用', source: '元祖主角機微調流', role: '經典控盤蒼龍神劍', note: '把入門組主角機的 F 軸換成 R 突襲軸，立刻減少自爆出界，是許多新手第一套比賽配置。' },
    { blade: 'hells-scythe', ratchet: '9-60', bit: 'B', tier: '👥 路人愛用', source: '平價持久老將', role: '高CP 穩健地獄鐮刀', note: '還沒入手魔導神杖前，店家賽最常見的穩定持久位，重心圓滑非常容易上手。' },
    { blade: 'wizard-arc', assist: 'R', ratchet: '4-55', bit: 'LO', tier: '👥 路人愛用', source: 'CX 路人賽開箱主力', role: '免改裝超低 CX 魔導', note: 'CX-02 原裝就附 4-55 超低固鎖與 LO 低小球軸，CX 剛入坑玩家打路人賽最常直接帶上場！' }
  ],

  DECK_PRESETS: [
    {
      id: 'wc-2025-open', title: '🏆 2025 東京世界大賽冠軍陣', subtitle: '魔導神杖 1-60H ＋ 鮫鯊狂鱗 7-70LR ＋ 懸浮飛龍 9-60R', badge: '2025 世界冠軍實戰',
      combos: [
        { blade: 'wizard-rod', ratchet: '1-60', bit: 'H' },
        { blade: 'shark-scale', ratchet: '7-70', bit: 'LR' },
        { blade: 'wyvern-hover', ratchet: '9-60', bit: 'R' }
      ]
    },
    {
      id: 'gp-2026-final', title: '🏆 2026 曼谷 GP 世界冠軍思路陣', subtitle: '鮫鯊狂鱗 7-60LR ＋ 魔導神杖 1-60H ＋ 左旋青龍 5-60E', badge: '2026 世界總決賽',
      combos: [
        { blade: 'shark-scale', ratchet: '7-60', bit: 'LR' },
        { blade: 'wizard-rod', ratchet: '1-60', bit: 'H' },
        { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E' }
      ]
    },
    {
      id: 'jp-g1-allstar', title: '🏆 日本 G1／亞洲賽冠軍全能陣', subtitle: '空力天馬 7-60L ＋ 魔導神杖 1-60H ＋ 鮫鯊狂鱗 3-60LR', badge: 'G1 亞洲賽冠軍級',
      combos: [
        { blade: 'aero-pegasus', ratchet: '7-60', bit: 'L' },
        { blade: 'wizard-rod', ratchet: '1-60', bit: 'H' },
        { blade: 'shark-scale', ratchet: '3-60', bit: 'LR' }
      ]
    },
    {
      id: 'jp-extreme-cup', title: '🏆 日本 G1 極限盃高機動冠軍陣', subtitle: '霜輝銀狼 9-60E ＋ 魔導神杖 3-60B ＋ 空力天馬 1-60LF', badge: '日本極限盃實戰',
      combos: [
        { blade: 'silver-wolf', ratchet: '9-60', bit: 'E' },
        { blade: 'wizard-rod', ratchet: '3-60', bit: 'B' },
        { blade: 'aero-pegasus', ratchet: '1-60', bit: 'LF' }
      ]
    },
    {
      id: 'tw-g1-champion', title: '🏆 台灣 G1 成人組冠軍風格陣', subtitle: '魔導神杖 1-60FB ＋ 鮫鯊狂鱗 6-60R ＋ 時鐘幻影 4-55LO', badge: '2026 台灣 G1 參考',
      combos: [
        { blade: 'wizard-rod', ratchet: '1-60', bit: 'FB' },
        { blade: 'shark-scale', ratchet: '6-60', bit: 'R' },
        { blade: 'clock-mirage', ratchet: '4-55', bit: 'LO' }
      ]
    },
    {
      id: 'wbo-classic-champ', title: '🏆 亞洲／WBO 王道三巨頭冠軍陣', subtitle: '魔導神杖 9-60B ＋ 左旋青龍 5-60E ＋ 鳳凰飛翼 3-60R', badge: '歷屆最穩王道陣',
      combos: [
        { blade: 'wizard-rod', ratchet: '9-60', bit: 'B' },
        { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E' },
        { blade: 'phoenix-wing', ratchet: '3-60', bit: 'R' }
      ]
    },
    {
      id: 'cx-heavy', title: '🔥 CX 客製超重壓制陣', subtitle: 'CX天馬 A 3-60LR ＋ 黑帝王 H 7-60R ＋ 三頭犬 W 9-60FB', badge: 'CX 賽場最新主流',
      combos: [
        { blade: 'pegasus-blast', assist: 'A', ratchet: '3-60', bit: 'LR' },
        { blade: 'emperor-might', assist: 'H', ratchet: '7-60', bit: 'R' },
        { blade: 'cerberus-flame', assist: 'W', ratchet: '9-60', bit: 'FB' }
      ]
    },
    {
      id: 'tw-aggro-counter', title: '⚡ 暴龍＆重砲快攻冠軍變陣', subtitle: '暴龍霸擊 1-60L ＋ 衝擊龍神 7-60LR ＋ 騎士圓甲 9-60H', badge: '高爆發反打流',
      combos: [
        { blade: 'tyranno-beat', ratchet: '1-60', bit: 'L' },
        { blade: 'impact-drake', ratchet: '7-60', bit: 'LR' },
        { blade: 'knight-mail', ratchet: '9-60', bit: 'H' }
      ]
    },
    {
      id: 'g3-casual-trio', title: '👥 G3 店家賽國民鐵三角', subtitle: '鳳凰飛翼 3-60R ＋ 魔導神杖 9-60B ＋ 霜輝銀狼 9-70FB', badge: '路人賽最常遇見',
      combos: [
        { blade: 'phoenix-wing', ratchet: '3-60', bit: 'R' },
        { blade: 'wizard-rod', ratchet: '9-60', bit: 'B' },
        { blade: 'silver-wolf', ratchet: '9-70', bit: 'FB' }
      ]
    },
    {
      id: 'g3-box-ready', title: '👥 路人開箱免改高CP陣', subtitle: '衝擊龍神 9-60LR ＋ 魔導神杖 5-70B ＋ 聖白虎 3-60U', badge: '買盒即可上場打',
      combos: [
        { blade: 'impact-drake', ratchet: '9-60', bit: 'LR' },
        { blade: 'wizard-rod', ratchet: '5-70', bit: 'B' },
        { blade: 'weiss-tiger', ratchet: '3-60', bit: 'U' }
      ]
    },
    {
      id: 'g3-2026-meta', title: '👥 2026 地方賽高選用三巨頭', subtitle: '魔導神杖 1-60H ＋ 鮫鯊狂鱗 1-70LR ＋ 左旋青龍 5-60E', badge: 'G3 預賽高出場率',
      combos: [
        { blade: 'wizard-rod', ratchet: '1-60', bit: 'H' },
        { blade: 'shark-scale', ratchet: '1-70', bit: 'LR' },
        { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E' }
      ]
    },
    {
      id: 'xover-classic', title: '⭐ 跨世代經典復刻陣', subtitle: '暴風天馬 3-60R ＋ 雷霆魔龍 1-60LR ＋ 巨岩雄獅 9-60WB', badge: '鋼鐵戰魂夢幻隊',
      combos: [
        { blade: 'storm-pegasis', ratchet: '3-60', bit: 'R' },
        { blade: 'lightning-ldrago', ratchet: '1-60', bit: 'LR' },
        { blade: 'rock-leone', ratchet: '9-60', bit: 'WB' }
      ]
    }
  ]
};
