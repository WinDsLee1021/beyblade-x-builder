// BEYBLADE X 全系列陀螺推薦配置系統
// 整合所有配置去重 + 自由挑選 1st/2nd/3rd 出戰順序 + 全流程防重複零件遞補 + 配件自動置中跳轉

(function () {
  const { TYPES, ASSISTS, BLADES, RATCHETS, BITS, BLADE_ARCHETYPES, META_COMBOS, DECK_PRESETS } = window.BEY_DATA;
  const STORAGE_KEY = 'beyblade_x_deck_v4';
  const SLOT_SHORT = ['1st 先鋒', '2nd 中堅', '3rd 大將'];
  const SLOT_ICON = ['🥇', '🥈', '🥉'];

  function getBlade(id) { return BLADES.find(b => b.id === id) || BLADES[0]; }
  function getAssist(id) { return ASSISTS.find(a => a.id === id) || ASSISTS[0]; }
  function getRatchet(id) { return RATCHETS.find(r => r.id === id) || RATCHETS[0]; }
  function getBit(id) { return BITS.find(b => b.id === id) || BITS[0]; }
  function isCX(blade) { return blade.line === 'CX'; }
  function firstPartStepForBlade(blade) { return isCX(blade) ? 'assist' : 'ratchet'; }

  function sanitizeDeckSlot(slot) {
    if (!slot || !slot.blade) return null;
    const b = BLADES.find(x => x.id === slot.blade);
    const r = RATCHETS.find(x => x.id === slot.ratchet);
    const bit = BITS.find(x => x.id === slot.bit);
    if (!b || !r || !bit) return null;
    const res = { blade: b.id, ratchet: r.id, bit: bit.id };
    if (isCX(b)) {
      const a = ASSISTS.find(x => x.id === slot.assist) || getAssist(b.stock?.assist || 'W');
      res.assist = a.id;
    }
    if (Array.isArray(slot.fallbackNotes) && slot.fallbackNotes.length > 0) {
      res.fallbackNotes = slot.fallbackNotes;
    }
    return res;
  }

  function loadSavedDeck() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [null, null, null];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 3) {
        return parsed.map(slot => sanitizeDeckSlot(slot));
      }
    } catch (_) {}
    return [null, null, null];
  }

  function saveDeck() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.deck)); } catch (_) {}
  }

  const initialDeck = loadSavedDeck();
  const firstEmpty = initialDeck.findIndex(x => !x);

  const state = {
    activeTab: 'wizard',
    stage: 1,
    stage2SubStep: 'ratchet', // 'assist' | 'ratchet' | 'bit' | 'archetypes'（選擇配件自動跳轉下一個配件介面）
    targetSlot: firstEmpty >= 0 ? firstEmpty : 0, // 當前玩家正在自由選擇的出戰順位 (0=1st, 1=2nd, 2=3rd)
    selectedType: 'all',
    selectedLine: 'all',
    searchQuery: '',
    selectedBladeId: initialDeck[0]?.blade || 'wizard-rod',
    selectedAssistId: initialDeck[0]?.assist || 'W',
    selectedRatchetId: initialDeck[0]?.ratchet || '1-60',
    selectedBitId: initialDeck[0]?.bit || 'H',
    enforceNoDup: true,
    lastFallbackNotes: [],
    showAllAssists: false,
    showAllRatchets: false,
    showAllBits: false,
    ratchetHeightFilter: 'all',
    bitTypeFilter: 'all',
    spinPreview: false,
    metaFilter: 'all',
    catalogTab: 'blades',
    catalogQuery: '',
    deck: initialDeck // [slot0 | null, slot1 | null, slot2 | null]
  };

  function formatComboName(blade, assist, ratchet, bit) {
    return isCX(blade) && assist
      ? `${blade.name} ${assist.id} ${ratchet.name} ${bit.id}`
      : `${blade.name} ${ratchet.name} ${bit.id}`;
  }

  function lineBadgeHTML(line) {
    if (line === 'CX') return '<span class="badge badge-cx">CX 客製</span>';
    if (line === 'XOVER') return '<span class="badge badge-xover">X-Over 復刻</span>';
    if (line === 'UX') return '<span class="badge badge-s">UX 獨特</span>';
    return '<span class="badge badge-b">BX 基礎</span>';
  }

  function safeImg(src, alt, cls = '') {
    const c = cls ? ` class="${cls}"` : '';
    return `<img src="${src}" alt="${alt}"${c} loading="lazy" decoding="async" onerror="this.onerror=null;this.src='./assets/icons/logo.png';this.style.opacity='0.35';"/>`;
  }

  function countFilledSlots() {
    return state.deck.filter(Boolean).length;
  }

  // =========================================================================
  // 3on3 已上場零件追蹤（僅追蹤已填入的其他順位，絕不誤鎖目前正在編輯的目標順位）
  // =========================================================================

  function getOccupiedParts(excludeSlotIdx = null) {
    const occ = { blades: {}, assists: {}, ratchets: {}, bits: {} };
    state.deck.forEach((slot, idx) => {
      if (!slot) return;
      if (excludeSlotIdx !== null && idx === excludeSlotIdx) return;
      const b = getBlade(slot.blade);
      occ.blades[b.id] = idx;
      if (isCX(b) && slot.assist) occ.assists[slot.assist] = idx;
      if (slot.ratchet) occ.ratchets[slot.ratchet] = idx;
      if (slot.bit) occ.bits[slot.bit] = idx;
    });
    return occ;
  }

  // =========================================================================
  // SCORING ENGINE（歷屆冠軍實戰權重校準）
  // =========================================================================

  function scoreAssistForBlade(assist, blade) {
    let score = 60;
    const prefs = blade.preferredAssists || [];
    const idx = prefs.indexOf(assist.id);
    if (idx === 0) score += 36;
    else if (idx === 1) score += 29;
    else if (idx === 2) score += 22;
    else if (idx === 3) score += 15;
    else if (idx >= 4) score += 9;

    if (assist.bestFor[0] === blade.type) score += 6;
    else if (assist.bestFor.includes(blade.type)) score += 3;

    let reason = assist.desc;
    if (blade.stock && blade.stock.assist === assist.id) reason = `【原裝輔助刃】${reason}`;
    else if (assist.id === 'W') reason = `【環境神輔助】${reason}`;

    score = Math.max(40, Math.min(99, score));
    const badge = score >= 93 ? { label: 'S+ 絕配', cls: 'badge-splus' }
      : score >= 82 ? { label: 'S 推薦', cls: 'badge-s' }
      : score >= 68 ? { label: 'A 可用', cls: 'badge-a' }
      : { label: 'B 偏門', cls: 'badge-b' };
    return { assist, score, reason, badge };
  }

  function scoreRatchetForBlade(ratchet, blade) {
    let score = 58;
    const prefIndex = blade.preferredRatchets.indexOf(ratchet.id);
    if (prefIndex === 0) score += 37;
    else if (prefIndex === 1) score += 30;
    else if (prefIndex === 2) score += 23;
    else if (prefIndex === 3) score += 17;
    else if (prefIndex === 4) score += 12;
    else if (prefIndex >= 5) score += 7;

    if (ratchet.bestFor[0] === blade.type) score += 6;
    else if (ratchet.bestFor.includes(blade.type)) score += 3;

    let reason = ratchet.desc;
    if (blade.id === 'dran-buster' && ratchet.id === '1-60') {
      score = 99; reason = '【大賽絕配】1-60 單凸刃對齊大劍前端，將偏心爆發與擊飛力推至極限！';
    } else if (blade.id === 'wizard-rod' && ratchet.id === '1-60') {
      score = 99; reason = '【2025/2026 世界冠軍標配】1-60 提供口袋脫困與防飛反彈，配六角軸成就世界冠軍鐵壁神杖！';
    } else if (blade.id === 'wizard-rod' && ratchet.id === '9-60') {
      score = 98; reason = '【亞洲／WBO 冠軍標配】九齒微凸設計大幅降低球軸被擊爆風險，純持久對局幾乎無弱點。';
    } else if (blade.id === 'shark-scale' && (ratchet.id === '7-60' || ratchet.id === '7-70')) {
      score = 99; reason = ratchet.id === '7-60'
        ? '【2026 GP 世界冠軍配法】7.1g 超重七瓣拉低重心與質量，配低突襲稱霸世界總決賽！'
        : '【2025 東京世界冠軍配法】7.3g 厚重中位七瓣結合低突襲，兼顧下壓與強襲連段！';
    } else if (blade.id === 'wyvern-hover' && ratchet.id === '9-60') {
      score = 99; reason = '【2025 世界冠軍配法】九齒高防爆保護不規則橢圓飛龍，穩健打出極限反殺！';
    } else if (blade.id === 'aero-pegasus' && (ratchet.id === '7-60' || ratchet.id === '1-60')) {
      score = 98; reason = ratchet.id === '7-60'
        ? '【日本 G1／亞洲賽冠軍配法】7.1g 超重七瓣配水平軸，打造攻守兼備的 G1 頂級先鋒！'
        : '【日本極限盃冠軍配法】單側偏心 1-60 爆發開局極速擊飛！';
    } else if (blade.id === 'clock-mirage' && (ratchet.id === '4-55' || ratchet.id === '7-55')) {
      score = 98; reason = '【2026 台灣 G1 熱門配法】超低重心 55 系列搭配 37g 正圓鐘盤，緊貼盤面極難被掀飛！';
    } else if (blade.id === 'phoenix-wing' && ratchet.id === '3-60') {
      score = 98; reason = '【歷屆冠軍黃金對齊】三瓣凸刃與鳳凰三羽刃重心一致，低重心連擊最穩定。';
    } else if (blade.id === 'cobalt-dragoon' && ratchet.id === '5-60') {
      score = 98; reason = '【歷屆冠軍逆旋絕配】五瓣厚實外圈提供優異尾盤重心，與左旋 E 軸吸轉相性滿分。';
    } else if (blade.id === 'silver-wolf' && (ratchet.id === '9-60' || ratchet.id === '3-80')) {
      score = Math.max(score, 97);
      reason = ratchet.id === '9-60'
        ? '【日本極限盃冠軍配法】九齒極致防爆配自由旋轉外環，搭 E 軸或 FB 軸皆穩如磐石！'
        : '【經典高位卸力玩法】拉高至 80 重心讓銀狼自由旋轉外環直接迎擊並卸除撞擊！';
    } else if (blade.type === 'attack' && ratchet.height >= 80) {
      score -= 18; reason = '高重心較不利於攻擊型鑽擊對手底盤，僅適合特殊下壓戰術。';
    }

    if (blade.stock && blade.stock.ratchet === ratchet.id && score < 95) {
      reason = `【原裝固鎖】${reason}`;
    }

    score = Math.max(35, Math.min(99, score));
    const badge = score >= 93 ? { label: 'S+ 絕配', cls: 'badge-splus' }
      : score >= 82 ? { label: 'S 推薦', cls: 'badge-s' }
      : score >= 68 ? { label: 'A 可用', cls: 'badge-a' }
      : { label: 'B 偏門', cls: 'badge-b' };
    return { ratchet, score, reason, badge };
  }

  function scoreBitForCombo(bit, blade, ratchet) {
    let score = 54;
    const prefIndex = blade.preferredBits.indexOf(bit.id);
    if (prefIndex === 0) score += 39;
    else if (prefIndex === 1) score += 32;
    else if (prefIndex === 2) score += 25;
    else if (prefIndex === 3) score += 18;
    else if (prefIndex === 4) score += 12;
    else if (prefIndex >= 5) score += 7;

    if (bit.type === blade.type) score += 6;
    if (!bit.thickCollar && ratchet.burstResist >= 90) score += 4;
    if (!bit.thickCollar && ratchet.burstResist < 75) score -= 8;
    if (bit.thickCollar && blade.type === 'attack') score += 4;

    let reason = bit.desc;
    if ((blade.id === 'cobalt-dragoon' || blade.id === 'meteor-dragoon') && bit.id === 'E') {
      score = 99; reason = '【歷屆冠軍逆旋解答】左旋吸轉＋寬圓盤極限 LAD，最克制右旋持久王的神級組合！';
    } else if (blade.id === 'wizard-rod' && bit.id === 'H') {
      score = 99; reason = '【2025/2026 雙料世界冠軍軸】粗軸頸防爆＋六角抓地，硬吃強攻又保有驚人續航！';
    } else if (blade.id === 'wizard-rod' && bit.id === 'B') {
      score = 98; reason = '【亞洲／WBO 冠軍持久王】最純粹的持久天花板，搭配 9-60 或 3-60 穩拿持久分。';
    } else if (blade.id === 'shark-scale' && bit.id === 'LR') {
      score = 99; reason = '【2025/2026 世界冠軍強攻軸】低突襲 10 齒小齒輪提供超低位連續 X 衝刺，制霸全球大賽！';
    } else if (blade.id === 'wyvern-hover' && (bit.id === 'R' || bit.id === 'K')) {
      score = 98; reason = bit.id === 'R'
        ? '【2025 東京世界冠軍軸】突襲軸完美掌控洋芋片反彈軌跡，極限邊緣逆轉神技！'
        : '【WBO 國際賽高勝率軸】六角踢擊軸兼具強襲爆發與抗飛穩定度！';
    } else if (blade.id === 'aero-pegasus' && (bit.id === 'L' || bit.id === 'LR')) {
      score = 98; reason = bit.id === 'L'
        ? '【日本 G1／亞洲冠軍軸】2.7g 水平軸強化重擊並確保激烈對撞後姿態迅速回正！'
        : '【大賽熱門先鋒軸】低突襲連續高壓 X 衝刺，快速擊潰持久陣容！';
    } else if (blade.id === 'phoenix-wing' && (bit.id === 'R' || bit.id === 'LR')) {
      score = 98; reason = '【歷屆冠軍常青軸】10 齒小齒輪提供 2~3 次連續 X 衝刺，兼顧爆發與續航控制。';
    } else if (blade.id === 'dran-buster' && bit.id === 'LF') {
      score = 98; reason = '【一擊必殺】極低姿態高速切入，讓大劍單點重擊直轟對手固鎖！';
    } else if (!bit.thickCollar && ratchet.burstResist < 75) {
      reason = `⚠️ 細軸頸搭配 ${ratchet.name} 防爆風險偏高，建議固鎖改用 9-60 或軸心換粗軸頸（H / P）。`;
    }

    if (blade.stock && blade.stock.bit === bit.id && score < 95) {
      reason = `【原裝軸心】${reason}`;
    }

    score = Math.max(30, Math.min(99, score));
    const badge = score >= 93 ? { label: 'S+ 絕配', cls: 'badge-splus' }
      : score >= 82 ? { label: 'S 推薦', cls: 'badge-s' }
      : score >= 68 ? { label: 'A 可用', cls: 'badge-a' }
      : { label: 'B 偏門', cls: 'badge-b' };
    return { bit, score, reason, badge };
  }

  // =========================================================================
  // 核心防重複自動遞補引擎 + 整合去重主流流派 + 空位智慧搭檔建議
  // =========================================================================

  function pickBestAvailableForBlade(blade, occ, desired = null) {
    const notes = [];

    let assistId = null;
    if (isCX(blade)) {
      const rankedA = ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score);
      if (desired?.assist && !(desired.assist in occ.assists)) {
        assistId = desired.assist;
      } else {
        const pickedIdx = rankedA.findIndex(x => !(x.assist.id in occ.assists));
        const picked = pickedIdx >= 0 ? rankedA[pickedIdx] : rankedA[0];
        assistId = picked.assist.id;
        if (desired?.assist && (desired.assist in occ.assists)) {
          notes.push(`CX輔助刃「${desired.assist}」已由 ${SLOT_SHORT[occ.assists[desired.assist]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${assistId}」`);
        } else if (pickedIdx > 0) {
          const topId = rankedA[0].assist.id;
          notes.push(`首選輔助刃「${topId}」已由 ${SLOT_SHORT[occ.assists[topId]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${assistId}」`);
        }
      }
    }

    const rankedR = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((x, y) => y.score - x.score);
    let ratchetId = null;
    if (desired?.ratchet && !(desired.ratchet in occ.ratchets)) {
      ratchetId = desired.ratchet;
    } else {
      const pickedIdx = rankedR.findIndex(x => !(x.ratchet.id in occ.ratchets));
      const picked = pickedIdx >= 0 ? rankedR[pickedIdx] : rankedR[0];
      ratchetId = picked.ratchet.id;
      if (desired?.ratchet && (desired.ratchet in occ.ratchets)) {
        notes.push(`固鎖「${desired.ratchet}」已由 ${SLOT_SHORT[occ.ratchets[desired.ratchet]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${ratchetId}」`);
      } else if (pickedIdx > 0) {
        const topId = rankedR[0].ratchet.id;
        notes.push(`首選固鎖「${topId}」已由 ${SLOT_SHORT[occ.ratchets[topId]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${ratchetId}」`);
      }
    }
    const ratchetObj = getRatchet(ratchetId);

    const rankedB = BITS.map(b => scoreBitForCombo(b, blade, ratchetObj)).sort((x, y) => y.score - x.score);
    let bitId = null;
    if (desired?.bit && !(desired.bit in occ.bits)) {
      bitId = desired.bit;
    } else {
      const pickedIdx = rankedB.findIndex(x => !(x.bit.id in occ.bits));
      const picked = pickedIdx >= 0 ? rankedB[pickedIdx] : rankedB[0];
      bitId = picked.bit.id;
      if (desired?.bit && (desired.bit in occ.bits)) {
        notes.push(`軸心「${desired.bit}」已由 ${SLOT_SHORT[occ.bits[desired.bit]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${getBit(bitId).name}」`);
      } else if (pickedIdx > 0) {
        const topId = rankedB[0].bit.id;
        notes.push(`首選軸心「${topId}」已由 ${SLOT_SHORT[occ.bits[topId]]} 使用 ➔ 自動遞補為第 ${pickedIdx + 1} 合適「${getBit(bitId).name}」`);
      }
    }

    return { assistId, ratchetId, bitId, notes };
  }

  // 整合 BLADE_ARCHETYPES + META_COMBOS + 自動生成流派，並嚴格去重（同一組 assist/ratchet/bit 不重複出現）
  function getArchetypesForBlade(blade) {
    const merged = [];
    const seen = new Set();

    function addUnique(entry) {
      const key = `${isCX(blade) ? (entry.assist || '') : ''}|${entry.ratchet}|${entry.bit}`;
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(entry);
    }

    if (BLADE_ARCHETYPES && BLADE_ARCHETYPES[blade.id]) {
      BLADE_ARCHETYPES[blade.id].forEach(a => addUnique({ ...a }));
    }

    // 整合 META_COMBOS（含冠軍與路人賽最常用配置）
    META_COMBOS.filter(m => m.blade === blade.id).forEach(m => {
      addUnique({
        title: `${m.tier} ${m.role}`,
        assist: isCX(blade) ? (m.assist || blade.stock?.assist || 'W') : null,
        ratchet: m.ratchet,
        bit: m.bit,
        desc: `${m.source}：${m.note}`
      });
    });

    // 若該戰刃流派不足 3 套，自動補齊去重推薦流派
    if (merged.length < 3) {
      const rList = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score);
      const aList = isCX(blade) ? ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((a, b) => b.score - a.score) : [];
      const bList1 = BITS.map(b => scoreBitForCombo(b, blade, rList[0].ratchet)).sort((a, b) => b.score - a.score);
      const bList2 = BITS.map(b => scoreBitForCombo(b, blade, rList[1].ratchet)).sort((a, b) => b.score - a.score);

      addUnique({
        title: '🏆 首選王道主流',
        assist: isCX(blade) ? aList[0].assist.id : null,
        ratchet: rList[0].ratchet.id,
        bit: bList1[0].bit.id,
        desc: `最契合 ${blade.name} 特性的第一順位配置，發揮最大實戰上限。`
      });
      addUnique({
        title: '⚡ 次選避重實戰流',
        assist: isCX(blade) ? (aList[1]?.assist.id || aList[0].assist.id) : null,
        ratchet: rList[1].ratchet.id,
        bit: (bList2.find(x => x.bit.id !== bList1[0].bit.id) || bList2[1]).bit.id,
        desc: '錯開首選零件的第二推薦方案，非常適合 3on3 避重上場。'
      });
      addUnique({
        title: '🛡️ 防爆穩健容錯流',
        assist: isCX(blade) ? (ASSISTS.some(a => a.id === 'W') ? 'W' : aList[0].assist.id) : null,
        ratchet: '9-60',
        bit: 'H',
        desc: '搭配 9-60 與高防爆粗軸頸六角軸，大幅降低被強攻爆裂的風險。'
      });
    }

    return merged.slice(0, 6);
  }

  // 針對「尚未填滿的空位」產生不重複的智慧建議搭檔（只提供建議卡片，絕不擅自幫玩家帶入！）
  function generatePartnerSuggestions() {
    const filled = state.deck.filter(Boolean);
    const emptySlotIdx = state.deck.findIndex(x => !x);
    if (emptySlotIdx < 0) return [];

    const occ = getOccupiedParts(null);
    const haveTypes = new Set(filled.map(s => getBlade(s.blade).type));
    const haveLeft = filled.some(s => getBlade(s.blade).spin === 'L');

    // 依目前隊伍缺口優先推薦互補戰刃類型（不重複戰刃、固鎖、軸心、輔助刃）
    const candidateGroups = [];
    if (!haveTypes.has('stamina')) {
      candidateGroups.push({ tag: '⏳ 補齊持久穩分核心', ids: ['wizard-rod', 'clock-mirage', 'silver-wolf', 'cerberus-flame'] });
    }
    if (!haveTypes.has('attack')) {
      candidateGroups.push({ tag: '⚔️ 補齊高爆發搶分主力', ids: ['shark-scale', 'phoenix-wing', 'wyvern-hover', 'aero-pegasus', 'impact-drake'] });
    }
    if (!haveLeft) {
      candidateGroups.push({ tag: '🌀 補齊左旋逆轉王牌', ids: ['cobalt-dragoon', 'meteor-dragoon'] });
    }
    if (!haveTypes.has('defense') && !haveTypes.has('balance')) {
      candidateGroups.push({ tag: '🛡️ 補齊防反／全能中堅', ids: ['emperor-might', 'tyranno-beat', 'knight-mail', 'scorpio-spear'] });
    }
    // 額外備選強機確保一律有 3 顆建議
    candidateGroups.push({ tag: '🔥 賽場高勝率補強', ids: ['shark-scale', 'wizard-rod', 'phoenix-wing', 'tyranno-beat', 'pegasus-blast', 'silver-wolf', 'knight-mail'] });

    const suggestions = [];
    const pickedBlades = new Set(Object.keys(occ.blades));
    for (const grp of candidateGroups) {
      if (suggestions.length >= 3) break;
      const bId = grp.ids.find(id => !pickedBlades.has(id));
      if (!bId) continue;
      pickedBlades.add(bId);
      const blade = getBlade(bId);
      const picked = pickBestAvailableForBlade(blade, occ, null);
      suggestions.push({
        tag: grp.tag,
        targetSlotIdx: emptySlotIdx,
        blade: blade.id,
        assist: isCX(blade) ? picked.assistId : null,
        ratchet: picked.ratchetId,
        bit: picked.bitId,
        notes: picked.notes
      });
    }
    return suggestions;
  }

  function computeComboStats(blade, assist, ratchet, bit) {
    const clamp = v => Math.max(20, Math.min(100, Math.round(v)));
    const am = (isCX(blade) && assist) ? assist.mod : { atk: 0, def: 0, sta: 0, dash: 0, burst: 0, lad: 0 };
    const stats = {
      atk: clamp(blade.stats.atk + am.atk + ratchet.mod.atk + bit.mod.atk),
      def: clamp(blade.stats.def + am.def + ratchet.mod.def + bit.mod.def),
      sta: clamp(blade.stats.sta + am.sta + ratchet.mod.sta + bit.mod.sta),
      dash: clamp(blade.stats.dash + am.dash + ratchet.mod.dash + bit.mod.dash),
      burst: clamp(blade.stats.burst + am.burst + ratchet.mod.burst + bit.mod.burst),
      lad: clamp(blade.stats.lad + am.lad + ratchet.mod.lad + bit.mod.lad)
    };
    const assistWt = (isCX(blade) && assist) ? assist.weight : 0;
    const weight = (blade.weight + assistWt + ratchet.weight + bit.weight).toFixed(1);
    const rScore = scoreRatchetForBlade(ratchet, blade).score;
    const bScore = scoreBitForCombo(bit, blade, ratchet).score;
    const aScore = (isCX(blade) && assist) ? scoreAssistForBlade(assist, blade).score : null;
    const synergy = aScore !== null
      ? Math.round(aScore * 0.25 + rScore * 0.35 + bScore * 0.40)
      : Math.round(rScore * 0.42 + bScore * 0.58);

    const tier = synergy >= 94 ? 'T0 賽場頂級' : synergy >= 85 ? 'T1 主流強力' : synergy >= 73 ? 'T2 實用配置' : '趣味娛樂';
    const tierCls = synergy >= 94 ? 'badge-splus' : synergy >= 85 ? 'badge-s' : synergy >= 73 ? 'badge-a' : 'badge-b';
    const cxTall = isCX(blade) ? 0.5 : 0;
    const totalHeightMm = (ratchet.height / 10 + (bit.heightMod || 0) + cxTall).toFixed(1);

    return { stats, weight, synergy, tier, tierCls, totalHeightMm };
  }

  function renderRadarSVG(stats) {
    const labels = [
      { key: 'atk', text: '攻擊力' }, { key: 'dash', text: 'X衝刺' }, { key: 'burst', text: '抗爆裂' },
      { key: 'def', text: '防禦力' }, { key: 'sta', text: '持久力' }, { key: 'lad', text: '尾盤LAD' }
    ];
    const cx = 130, cy = 104, maxR = 66;
    const step = (Math.PI * 2) / 6;
    const pt = (i, r) => [cx + Math.cos(-Math.PI / 2 + i * step) * maxR * r, cy + Math.sin(-Math.PI / 2 + i * step) * maxR * r];
    const rings = [0.25, 0.5, 0.75, 1].map(r => `<polygon points="${labels.map((_, i) => pt(i, r).join(',')).join(' ')}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`).join('');
    const axes = labels.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cbd5e1" stroke-width="1"/>`; }).join('');
    const dataPts = labels.map((l, i) => pt(i, stats[l.key] / 100));
    const poly = dataPts.map(p => p.join(',')).join(' ');
    const dots = dataPts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#0284c7"/>`).join('');
    const lbls = labels.map((l, i) => { const [x, y] = pt(i, 1.26); return `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">${l.text}</text>`; }).join('');
    return `<svg viewBox="0 0 260 212" width="248" height="202">${rings}${axes}<polygon points="${poly}" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2.2"/>${dots}${lbls}</svg>`;
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function updateDynamicCounts() {
    const totalParts = BLADES.length + ASSISTS.length + RATCHETS.length + BITS.length;
    const sub = document.getElementById('header-part-summary');
    if (sub) sub.textContent = `${totalParts} 款實物零件圖・自由挑選一二三出戰順位・已配零件全域防重複遞補`;
    const catTitle = document.getElementById('catalog-title');
    if (catTitle) catTitle.textContent = `📖 全系列零件實物圖鑑（共 ${totalParts} 件）`;
  }

  function renderLineupDock() {
    const filledCount = countFilledSlots();
    const dock = document.getElementById('lineup-dock');
    if (!dock) return;

    dock.innerHTML = `
      <div class="lineup-dock-head">
        <div class="lineup-dock-title">
          <span>🏆 目前 3on3 出戰陣容</span>
          <span class="lineup-count-pill ${filledCount === 3 ? 'complete' : ''}">${filledCount} / 3 顆</span>
          <span class="lineup-dock-hint">點擊任一順位即可切換挑選或修改</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${filledCount > 0 ? `<button class="btn-outline" style="padding:5px 11px;font-size:12.5px;" data-action="clear-all-deck">🗑️ 清空重選</button>` : ''}
        </div>
      </div>
      <div class="lineup-dock-grid">
        ${[0, 1, 2].map(idx => {
          const slot = state.deck[idx];
          const isTarget = state.targetSlot === idx;
          if (slot) {
            const b = getBlade(slot.blade);
            const as = isCX(b) ? getAssist(slot.assist || b.stock?.assist || 'W') : null;
            const r = getRatchet(slot.ratchet);
            const bit = getBit(slot.bit);
            const partCode = `${as ? as.id + ' ' : ''}${r.name} ${bit.id}`;
            return `
              <div class="dock-slot filled ${isTarget ? 'targeting' : ''}">
                <button class="dock-slot-main" data-action="select-target-slot" data-idx="${idx}">
                  <div class="dock-slot-thumb">${safeImg(b.img, b.name)}</div>
                  <div class="dock-slot-body">
                    <div class="dock-slot-role">
                      <span>${SLOT_ICON[idx]} ${SLOT_SHORT[idx]}</span>
                      ${isTarget ? '<span class="badge badge-s" style="font-size:10.5px;padding:1px 6px;">編輯中</span>' : ''}
                    </div>
                    <div class="dock-slot-name">${b.name}</div>
                    <div class="dock-slot-parts">${partCode}</div>
                  </div>
                </button>
                <button class="dock-slot-clear" data-action="clear-slot" data-idx="${idx}" title="移除此順位">✕</button>
              </div>
            `;
          }
          return `
            <button class="dock-slot ${isTarget ? 'targeting' : ''}" data-action="select-target-slot" data-idx="${idx}">
              <div class="dock-slot-main" style="pointer-events:none;">
                <div class="dock-slot-thumb">＋</div>
                <div class="dock-slot-body">
                  <div class="dock-slot-role">
                    <span>${SLOT_ICON[idx]} ${SLOT_SHORT[idx]}</span>
                    ${isTarget ? '<span class="badge badge-s" style="font-size:10.5px;padding:1px 6px;">挑選中</span>' : ''}
                  </div>
                  <div class="dock-slot-name" style="color:var(--brand-dark);">點此挑選</div>
                  <div class="dock-slot-parts">尚未配置陀螺</div>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderStepper() {
    const blade = getBlade(state.selectedBladeId);
    const assist = isCX(blade) ? getAssist(state.selectedAssistId) : null;
    const ratchet = getRatchet(state.selectedRatchetId);
    const bit = getBit(state.selectedBitId);
    const slotLabel = `${SLOT_ICON[state.targetSlot]} ${SLOT_SHORT[state.targetSlot]}`;

    document.getElementById('step1-summary').textContent = `${slotLabel}・${blade.name}`;
    document.getElementById('step2-summary').textContent = assist
      ? `輔助 ${assist.id} × ${ratchet.name} × ${bit.id}`
      : `${ratchet.name} × ${bit.name}`;
    document.getElementById('step3-summary').textContent = `已排入 ${countFilledSlots()}/3 顆出戰`;

    const s1Lbl = document.getElementById('stage1-target-slot-label');
    if (s1Lbl) s1Lbl.textContent = slotLabel;
    const s2Btn = document.getElementById('stage2-confirm-btn');
    if (s2Btn) s2Btn.textContent = `確認【${SLOT_SHORT[state.targetSlot]}】查看介紹與戰鬥順序 ➔`;

    [1, 2, 3].forEach(num => {
      const el = document.getElementById(`stepper-${num}`);
      el.classList.remove('active', 'done');
      if (state.stage === num) el.classList.add('active');
      else if (state.stage > num) el.classList.add('done');
      document.getElementById(`stage-${num}`).classList.toggle('hidden', state.stage !== num);
    });
  }

  function renderStage1() {
    const occOther = getOccupiedParts(state.targetSlot); // 鎖定「其他順位」已上場的戰刃！
    const currentSlotBlade = state.deck[state.targetSlot]?.blade || null;

    const typeOrder = ['all', 'attack', 'stamina', 'defense', 'balance'];
    document.getElementById('category-buttons').innerHTML = typeOrder.map(tid => {
      const t = TYPES[tid];
      const count = BLADES.filter(b =>
        (tid === 'all' || b.type === tid) &&
        (state.selectedLine === 'all' || b.line === state.selectedLine)
      ).length;
      const shortName = tid === 'all' ? '全部' : t.name.replace('型', '');
      return `
        <button class="type-pill ${t.id === state.selectedType ? 'active' : ''}" data-action="select-type" data-id="${t.id}">
          <span>${t.icon}</span><span>${shortName}</span>
          <span style="font-size:11px;opacity:0.7;">${count}</span>
        </button>
      `;
    }).join('');

    const lineDefs = [
      { id: 'all', label: '全系列', cls: '' },
      { id: 'BX', label: 'BX', cls: '' },
      { id: 'UX', label: 'UX', cls: '' },
      { id: 'CX', label: 'CX 客製', cls: 'cx-pill' },
      { id: 'XOVER', label: 'X-Over', cls: '' }
    ];
    document.getElementById('line-filter-pills').innerHTML = lineDefs.map(ld => {
      const cnt = BLADES.filter(b =>
        (state.selectedType === 'all' || b.type === state.selectedType) &&
        (ld.id === 'all' || b.line === ld.id)
      ).length;
      return `<button class="line-pill ${ld.cls} ${state.selectedLine === ld.id ? 'active' : ''}" data-action="filter-line" data-line="${ld.id}">${ld.label} (${cnt})</button>`;
    }).join('');

    const q = state.searchQuery.trim().toLowerCase();
    const filteredBlades = BLADES.filter(b => {
      if (state.selectedType !== 'all' && b.type !== state.selectedType) return false;
      if (state.selectedLine !== 'all' && b.line !== state.selectedLine) return false;
      if (q) {
        const hay = `${b.name} ${b.aka || ''} ${b.en} ${b.code} ${b.line} ${b.features.join(' ')} ${b.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countPill = document.getElementById('stage1-count-pill');
    if (countPill) countPill.textContent = `共 ${filteredBlades.length} 款`;

    if (filteredBlades.length === 0) {
      document.getElementById('blade-grid').innerHTML = `
        <div style="grid-column:1 / -1;padding:28px 16px;text-align:center;color:#64748b;background:var(--surface);border-radius:14px;border:1px dashed var(--border-strong);">
          <div style="font-size:14px;font-weight:800;color:#334155;margin-bottom:8px;">找不到符合條件的陀螺</div>
          <button class="btn-soft" data-action="reset-stage1-filters">🔄 顯示全部 ${BLADES.length} 款</button>
        </div>
      `;
    } else {
      document.getElementById('blade-grid').innerHTML = filteredBlades.map(b => {
        const usedByOther = state.enforceNoDup ? occOther.blades[b.id] : undefined;
        const isLocked = usedByOther !== undefined;
        const isCurrentSlot = currentSlotBlade === b.id;
        const shortAka = b.aka ? b.aka.split(' / ')[0] : '';
        const leftBadge = isLocked
          ? `<span class="badge badge-lock">🔒 ${SLOT_SHORT[usedByOther].split(' ')[0]} 已用</span>`
          : isCurrentSlot
          ? `<span class="badge badge-in-deck">🏆 ${SLOT_SHORT[state.targetSlot].split(' ')[0]}</span>`
          : lineBadgeHTML(b.line);
        return `
          <button class="blade-tile ${b.line === 'CX' ? 'cx-card' : ''} ${isCurrentSlot ? 'selected' : ''} ${isLocked ? 'locked' : ''}"
                  data-action="pick-blade-next" data-id="${b.id}" ${isLocked ? 'disabled' : ''}>
            <div class="blade-tile-top">
              ${leftBadge}
              <span class="badge ${b.tier === 'S+' ? 'badge-splus' : b.tier === 'S' ? 'badge-s' : 'badge-a'}">${b.tier}</span>
            </div>
            <div class="blade-tile-img">${safeImg(b.img, b.name)}</div>
            <div class="blade-tile-name">${b.name}</div>
            ${shortAka ? `<div class="blade-tile-aka">${shortAka}</div>` : ''}
            <div class="blade-tile-meta">
              ${TYPES[b.type].icon} ${b.weight}g${b.spin === 'L' ? ' • <span class="spin-left">↺左旋</span>' : ''}
            </div>
          </button>
        `;
      }).join('');
    }
  }

  function sliceWithSelected(list, selectedId, getIdFn, showAll, limit = 6) {
    if (showAll || list.length <= limit) return { visible: list, hiddenCount: 0 };
    const top = list.slice(0, limit);
    if (!top.some(x => getIdFn(x) === selectedId)) {
      const sel = list.find(x => getIdFn(x) === selectedId);
      if (sel) top[limit - 1] = sel;
    }
    return { visible: top, hiddenCount: list.length - top.length };
  }

  function renderStage2() {
    const blade = getBlade(state.selectedBladeId);
    const assist = isCX(blade) ? getAssist(state.selectedAssistId) : null;
    const ratchet = getRatchet(state.selectedRatchetId);
    const bit = getBit(state.selectedBitId);
    const bladeType = TYPES[blade.type];
    const calc = computeComboStats(blade, assist, ratchet, bit);

    const occ = state.enforceNoDup ? getOccupiedParts(state.targetSlot) : { blades: {}, assists: {}, ratchets: {}, bits: {} };

    // 確保非 CX 戰刃不會停留在 assist 分頁
    if (!isCX(blade) && state.stage2SubStep === 'assist') {
      state.stage2SubStep = 'ratchet';
    }
    const subStep = state.stage2SubStep;
    const archetypes = getArchetypesForBlade(blade);

    document.getElementById('stage2-blade-thumb').innerHTML = safeImg(blade.img, blade.name);
    document.getElementById('stage2-blade-code').textContent = blade.code;
    document.getElementById('stage2-blade-line-host').innerHTML = lineBadgeHTML(blade.line);
    document.getElementById('stage2-blade-type-badge').textContent = `${bladeType.icon} ${bladeType.name}`;
    document.getElementById('stage2-blade-name').innerHTML = `${blade.name}${blade.aka ? ` <span class="aka-tag">${blade.aka}</span>` : ''} <span class="badge badge-in-deck">${SLOT_ICON[state.targetSlot]} ${SLOT_SHORT[state.targetSlot]}</span>`;
    document.getElementById('stage2-blade-sub').textContent = `${blade.weight}g • ${blade.spin === 'L' ? '↺ 左迴旋' : '↻ 右迴旋'} • 原裝 ${blade.stock.assist ? blade.stock.assist + ' ' : ''}${blade.stock.ratchet} ${blade.stock.bit}`;

    // 互動式組裝配件分頁條（點哪個配件立即跳轉該介面！）
    const partTabs = [
      {
        action: 'go-stage', attr: 'data-stage="1"', active: false, cx: false,
        thumb: safeImg(blade.img, blade.name), lbl: '戰刃（點擊更換）', val: blade.name
      },
      ...(isCX(blade) && assist ? [{
        action: 'switch-part-step', attr: 'data-step="assist"', active: subStep === 'assist', cx: true,
        thumb: safeImg(assist.img, assist.name), lbl: '① CX 輔助刃', val: `${assist.id} ${assist.tag}`
      }] : []),
      {
        action: 'switch-part-step', attr: 'data-step="ratchet"', active: subStep === 'ratchet', cx: false,
        thumb: safeImg(ratchet.img, ratchet.name), lbl: `${isCX(blade) ? '②' : '①'} 固鎖 Ratchet`, val: ratchet.name
      },
      {
        action: 'switch-part-step', attr: 'data-step="bit"', active: subStep === 'bit', cx: false,
        thumb: safeImg(bit.img, bit.name), lbl: `${isCX(blade) ? '③' : '②'} 軸心 Bit`, val: bit.name
      },
      {
        action: 'switch-part-step', attr: 'data-step="archetypes"', active: subStep === 'archetypes', cx: false,
        thumb: '🎯', lbl: '一鍵套用去重配法', val: `熱門流派 (${archetypes.length})`
      }
    ];
    document.getElementById('stage2-part-tabs').innerHTML = partTabs.map(t => `
      <button class="part-tab-btn ${t.cx ? 'cx-tab' : ''} ${t.active ? 'active' : ''}" data-action="${t.action}" ${t.attr}>
        <div class="part-tab-thumb">${t.thumb}</div>
        <div class="part-tab-info">
          <div class="part-tab-lbl">${t.lbl}</div>
          <div class="part-tab-val">${t.val}</div>
        </div>
      </button>
    `).join('');

    // 切換顯示當前配件的專屬介面
    document.getElementById('cx-assist-section').classList.toggle('hidden', !(isCX(blade) && subStep === 'assist'));
    document.getElementById('ratchet-panel').classList.toggle('hidden', subStep !== 'ratchet');
    document.getElementById('bit-panel').classList.toggle('hidden', subStep !== 'bit');
    document.getElementById('archetypes-panel').classList.toggle('hidden', subStep !== 'archetypes');

    const prevBtn = document.getElementById('stage2-prev-btn');
    if (prevBtn) {
      prevBtn.textContent = subStep === 'bit'
        ? '← 回固鎖'
        : (subStep === 'ratchet' && isCX(blade))
        ? '← 回輔助刃'
        : '← 換戰刃';
    }

    const usedRList = Object.keys(occ.ratchets).map(k => `${k}(${SLOT_SHORT[occ.ratchets[k]].split(' ')[0]})`);
    const usedBList = Object.keys(occ.bits).map(k => `${k}(${SLOT_SHORT[occ.bits[k]].split(' ')[0]})`);
    const usedAList = Object.keys(occ.assists).map(k => `${k}(${SLOT_SHORT[occ.assists[k]].split(' ')[0]})`);
    const hasAnyOtherUsed = usedRList.length > 0 || usedBList.length > 0 || usedAList.length > 0;

    const lockBanner = document.getElementById('stage2-lock-banner');
    if (state.enforceNoDup) {
      lockBanner.style.background = '#fffbeb';
      lockBanner.style.borderColor = '#fcd34d';
      lockBanner.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div style="font-weight:900;color:#92400e;">🔒 3on3 防重複上場：已開啟（已選順位的零件自動鎖定，衝突自動遞補第 2 合適零件）</div>
          <div style="font-size:12px;color:#78350f;margin-top:2px;">
            ${hasAnyOtherUsed
              ? `其他順位已佔用：${usedAList.length ? `輔助[${usedAList.join('、')}] ｜ ` : ''}固鎖[${usedRList.join('、')}] ｜ 軸心[${usedBList.join('、')}]`
              : '目前尚無其他已上場順位，所有零件皆可自由選用！'}
          </div>
        </div>
        <button class="btn-outline" style="font-size:12px;padding:6px 11px;" data-action="toggle-nodup">🔓 切換為自由單顆模式</button>
      `;
    } else {
      lockBanner.style.background = '#f8fafc';
      lockBanner.style.borderColor = '#cbd5e1';
      lockBanner.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div style="font-weight:900;color:#334155;">🔓 自由單顆測試模式（排入 3on3 陣容時仍會自動避重遞補）</div>
        </div>
        <button class="btn-soft" style="font-size:12px;padding:6px 11px;" data-action="toggle-nodup">🔒 開啟 3on3 防重複鎖定</button>
      `;
    }

    const fbEl = document.getElementById('stage2-fallback-notice');
    if (state.enforceNoDup && state.lastFallbackNotes.length > 0) {
      fbEl.classList.remove('hidden');
      fbEl.innerHTML = `<strong>🔁 已自動避開其他順位重複零件並遞補次佳方案：</strong><br/>${state.lastFallbackNotes.map(n => `• ${n}`).join('<br/>')}`;
    } else {
      fbEl.classList.add('hidden');
    }

    // 整合去重後的本戰刃主流配置流派（冠軍＋路人愛用＋主流）
    document.getElementById('archetypes-blade-name').textContent = blade.name;
    document.getElementById('archetypes-grid').innerHTML = archetypes.map((arc, idx) => {
      const aObj = isCX(blade) && arc.assist ? getAssist(arc.assist) : null;
      const rObj = getRatchet(arc.ratchet);
      const bObj = getBit(arc.bit);
      const hasDup = state.enforceNoDup && (
        (aObj && (aObj.id in occ.assists)) ||
        (rObj.id in occ.ratchets) ||
        (bObj.id in occ.bits)
      );
      return `
        <button class="archetype-card" data-action="apply-archetype" data-idx="${idx}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <span style="font-size:13px;font-weight:900;color:var(--text);">${arc.title}</span>
            ${hasDup ? '<span class="badge badge-fallback">自動遞補可用件</span>' : '<span class="badge badge-splus">可直接上場</span>'}
          </div>
          <div class="archetype-thumbs">
            ${aObj ? safeImg(aObj.img, aObj.name) : ''}
            ${safeImg(rObj.img, rObj.name)}
            ${safeImg(bObj.img, bObj.name)}
            <span style="font-size:12.5px;font-weight:800;color:var(--brand-dark);margin-left:4px;">${aObj ? aObj.id + ' ' : ''}${rObj.name} ${bObj.id}</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted);line-height:1.4;">${arc.desc}</div>
        </button>
      `;
    }).join('');

    // CX Assist Blades
    if (isCX(blade)) {
      const allAssists = ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score);
      const { visible: visA, hiddenCount: hidA } = sliceWithSelected(allAssists, state.selectedAssistId, x => x.assist.id, state.showAllAssists, 8);

      document.getElementById('assist-grid').innerHTML = visA.map(item => {
        const rank = allAssists.indexOf(item) + 1;
        const a = item.assist;
        const lockedBy = occ.assists[a.id];
        const isLocked = lockedBy !== undefined;
        return `
          <button class="part-card cx-card ${a.id === state.selectedAssistId ? 'selected' : ''} ${isLocked ? 'locked' : ''}"
                  data-action="select-assist" data-id="${a.id}" ${isLocked ? 'disabled' : ''}>
            <div class="part-card-top">
              <div class="part-img-frame">${safeImg(a.img, a.name)}</div>
              <div class="part-meta">
                <div class="part-meta-top">
                  <span class="part-code">#${rank} 推薦</span>
                  ${isLocked
                    ? `<span class="badge badge-lock">🔒 ${SLOT_SHORT[lockedBy].split(' ')[0]} 已用</span>`
                    : (a.id === state.selectedAssistId && rank > 1 && (allAssists[0].assist.id in occ.assists)
                      ? `<span class="badge badge-fallback">★ 第 ${rank} 合適遞補</span>`
                      : `<span class="badge ${item.badge.cls}">${item.badge.label}</span>`)}
                </div>
                <div class="part-name">${a.name}</div>
                <div class="part-specs">${a.weight}g • ${a.tag}</div>
              </div>
            </div>
            <p class="part-desc">${isLocked ? `此輔助刃已配置於 ${SLOT_SHORT[lockedBy]}，3on3 無法重複上場。` : item.reason}</p>
            ${!isLocked ? '<div class="card-cta-hint"><span>CX 專屬外圈</span><span>點選 ➔ 選固鎖</span></div>' : ''}
          </button>
        `;
      }).join('');

      document.getElementById('assist-expand-row').innerHTML = allAssists.length > 8
        ? `<button class="btn-outline" data-action="toggle-expand" data-which="assists">${state.showAllAssists ? '▴ 收合為精選前 8 款輔助刃' : `▾ 展開其餘 ${hidA} 款 CX 輔助刃（共 ${allAssists.length} 款）`}</button>`
        : '';
    }

    // Ratchets
    const rHeightOpts = [
      { id: 'all', label: '全部高度' }, { id: 'low', label: '55~60 低重心' },
      { id: 'mid', label: '65~70 中重心' }, { id: 'high', label: '80~85 高重心' }
    ];
    document.getElementById('ratchet-height-filters').innerHTML = rHeightOpts.map(opt =>
      `<button class="line-pill ${state.ratchetHeightFilter === opt.id ? 'active' : ''}" data-action="filter-ratchet-height" data-val="${opt.id}">${opt.label}</button>`
    ).join('');

    document.getElementById('rec-blade-name-r').textContent = `${bladeType.name}・${blade.name}${assist ? ` (${assist.id}輔助刃)` : ''}`;
    const allScoredRatchets = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score);
    const filteredRatchets = allScoredRatchets.filter(x => {
      const h = x.ratchet.height;
      if (state.ratchetHeightFilter === 'low') return h <= 60;
      if (state.ratchetHeightFilter === 'mid') return h >= 65 && h <= 70;
      if (state.ratchetHeightFilter === 'high') return h >= 80;
      return true;
    });
    const forceShowR = state.showAllRatchets || state.ratchetHeightFilter !== 'all';
    const { visible: visR, hiddenCount: hidR } = sliceWithSelected(filteredRatchets, state.selectedRatchetId, x => x.ratchet.id, forceShowR, 8);

    document.getElementById('ratchet-grid').innerHTML = visR.map(item => {
      const rank = allScoredRatchets.indexOf(item) + 1;
      const r = item.ratchet;
      const lockedBy = occ.ratchets[r.id];
      const isLocked = lockedBy !== undefined;
      return `
        <button class="part-card ${r.id === state.selectedRatchetId ? 'selected' : ''} ${isLocked ? 'locked' : ''}"
                data-action="select-ratchet" data-id="${r.id}" ${isLocked ? 'disabled' : ''}>
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(r.img, r.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${rank} 推薦</span>
                ${isLocked
                  ? `<span class="badge badge-lock">🔒 ${SLOT_SHORT[lockedBy].split(' ')[0]} 已用</span>`
                  : (r.id === state.selectedRatchetId && rank > 1 && (allScoredRatchets[0].ratchet.id in occ.ratchets)
                    ? `<span class="badge badge-fallback">★ 第 ${rank} 合適遞補</span>`
                    : `<span class="badge ${item.badge.cls}">${item.badge.label}</span>`)}
              </div>
              <div class="part-name">${r.name} <span style="font-size:12px;font-weight:600;color:#64748b;">${r.tag}</span></div>
              <div class="part-specs">${r.weight}g • ${r.blades}凸刃 • ${(r.height / 10).toFixed(1)}mm</div>
            </div>
          </div>
          <p class="part-desc">${isLocked ? `此固鎖已配置於 ${SLOT_SHORT[lockedBy]}，3on3 無法重複上場。` : item.reason}</p>
          ${!isLocked ? '<div class="card-cta-hint"><span>固鎖零件</span><span>點選 ➔ 選軸心</span></div>' : ''}
        </button>
      `;
    }).join('');

    document.getElementById('ratchet-expand-row').innerHTML = (state.ratchetHeightFilter === 'all' && filteredRatchets.length > 8)
      ? `<button class="btn-outline" data-action="toggle-expand" data-which="ratchets">${state.showAllRatchets ? '▴ 收合只看精選前 8 款固鎖' : `▾ 展開全部 ${filteredRatchets.length} 款固鎖（還有 ${hidR} 款）`}</button>`
      : '';

    // Bits
    const bTypeOpts = [
      { id: 'all', label: '全部軸心' }, { id: 'attack', label: '⚔️ 攻擊軸' },
      { id: 'stamina', label: '⏳ 持久軸' }, { id: 'defense', label: '🛡️ 防禦軸' }, { id: 'balance', label: '⚖️ 平衡軸' }
    ];
    document.getElementById('bit-type-filters').innerHTML = bTypeOpts.map(opt =>
      `<button class="line-pill ${state.bitTypeFilter === opt.id ? 'active' : ''}" data-action="filter-bit-type" data-val="${opt.id}">${opt.label}</button>`
    ).join('');

    document.getElementById('rec-combo-name-b').textContent = `${blade.name} ${assist ? assist.id + ' ' : ''}${ratchet.name}`;
    const allScoredBits = BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score);
    const filteredBits = allScoredBits.filter(x => state.bitTypeFilter === 'all' || x.bit.type === state.bitTypeFilter);
    const forceShowB = state.showAllBits || state.bitTypeFilter !== 'all';
    const { visible: visB, hiddenCount: hidB } = sliceWithSelected(filteredBits, state.selectedBitId, x => x.bit.id, forceShowB, 8);

    document.getElementById('bit-grid').innerHTML = visB.map(item => {
      const rank = allScoredBits.indexOf(item) + 1;
      const b = item.bit;
      const lockedBy = occ.bits[b.id];
      const isLocked = lockedBy !== undefined;
      return `
        <button class="part-card ${b.id === state.selectedBitId ? 'selected' : ''} ${isLocked ? 'locked' : ''}"
                data-action="select-bit" data-id="${b.id}" ${isLocked ? 'disabled' : ''}>
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(b.img, b.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${rank} 推薦</span>
                ${isLocked
                  ? `<span class="badge badge-lock">🔒 ${SLOT_SHORT[lockedBy].split(' ')[0]} 已用</span>`
                  : (b.id === state.selectedBitId && rank > 1 && (allScoredBits[0].bit.id in occ.bits)
                    ? `<span class="badge badge-fallback">★ 第 ${rank} 合適遞補</span>`
                    : `<span class="badge ${item.badge.cls}">${item.badge.label}</span>`)}
              </div>
              <div class="part-name">${b.name}</div>
              <div class="part-specs">
                ${b.weight}g • ${b.teeth}齒 • <span class="${b.thickCollar ? 'collar-thick' : 'collar-slim'}">${b.thickCollar ? '粗軸防爆' : '細軸靈活'}</span>
              </div>
            </div>
          </div>
          <p class="part-desc">${isLocked ? `此軸心已配置於 ${SLOT_SHORT[lockedBy]}，3on3 無法重複上場。` : item.reason}</p>
          ${!isLocked ? '<div class="card-cta-hint"><span>軸心零件</span><span>點選 ➔ 完成並看介紹</span></div>' : ''}
        </button>
      `;
    }).join('');

    document.getElementById('bit-expand-row').innerHTML = (state.bitTypeFilter === 'all' && filteredBits.length > 8)
      ? `<button class="btn-outline" data-action="toggle-expand" data-which="bits">${state.showAllBits ? '▴ 收合只看精選前 8 款軸心' : `▾ 展開全部 ${filteredBits.length} 款軸心（還有 ${hidB} 款）`}</button>`
      : '';

    // Sticky Bottom Confirm Bar
    const thumbs = [
      safeImg(blade.img, blade.name),
      ...(assist ? [`<img src="${assist.img}" alt="${assist.name}" style="border-color:var(--cx-border);" loading="lazy"/>`] : []),
      safeImg(ratchet.img, ratchet.name),
      safeImg(bit.img, bit.name)
    ].join('');
    document.getElementById('confirm-thumbs-imgs').innerHTML = thumbs;
    document.getElementById('confirm-combo-name').textContent = `${SLOT_ICON[state.targetSlot]} ${formatComboName(blade, assist, ratchet, bit)}`;
    document.getElementById('confirm-combo-meta').textContent = `總重 ${calc.weight}g • 高度 ${calc.totalHeightMm}mm • 契合度 ${calc.synergy}/100 (${calc.tier})`;
  }

  function renderStage3() {
    const blade = getBlade(state.selectedBladeId);
    const assist = isCX(blade) ? getAssist(state.selectedAssistId) : null;
    const ratchet = getRatchet(state.selectedRatchetId);
    const bit = getBit(state.selectedBitId);
    const calc = computeComboStats(blade, assist, ratchet, bit);

    const fullTitle = formatComboName(blade, assist, ratchet, bit);
    document.getElementById('preview-title').textContent = fullTitle;
    document.getElementById('preview-code').textContent = `${blade.code}・${blade.en}${assist ? ' ' + assist.en : ''} ${ratchet.name} ${bit.en}`;
    const tierBadge = document.getElementById('preview-tier-badge');
    tierBadge.textContent = calc.tier;
    tierBadge.className = `badge ${calc.tierCls}`;
    document.getElementById('assign-current-label').textContent = fullTitle;

    // 依目前目標順位凸顯對應的「排入 1st / 2nd / 3rd」主要按鈕
    document.querySelectorAll('.deck-assign-btns [data-action="assign-deck"]').forEach(btn => {
      const isCur = Number(btn.dataset.idx) === state.targetSlot;
      btn.classList.toggle('btn-primary', isCur);
      btn.classList.toggle('btn-soft', !isCur);
    });

    const spinCls = state.spinPreview ? (blade.spin === 'L' ? 'spin-ccw' : 'spin-cw') : '';
    document.getElementById('preview-blade-top').innerHTML = safeImg(blade.img, blade.name, spinCls);
    document.getElementById('preview-spin-badge').innerHTML = blade.spin === 'L' ? '<span class="spin-left">↺ 左迴旋</span>' : '↻ 右迴旋';
    document.getElementById('toggle-spin-btn').textContent = state.spinPreview ? '⏸ 停止旋轉' : '↻ 旋轉預覽';

    const stackRows = [
      { part: 'blade', img: blade.img, title: `戰刃｜${blade.name}`, sub: `${blade.weight}g・${blade.code} (${blade.line})`, cx: false },
      ...(assist ? [{ part: 'assist', img: assist.img, title: `輔助刃｜${assist.name}`, sub: `${assist.weight}g・CX 專屬外圈 (${assist.tag})`, cx: true }] : []),
      { part: 'ratchet', img: ratchet.img, title: `固鎖｜${ratchet.name}`, sub: `${ratchet.weight}g・${ratchet.blades}凸刃・${(ratchet.height / 10).toFixed(1)}mm`, cx: false },
      { part: 'bit', img: bit.img, title: `軸心｜${bit.name}`, sub: `${bit.weight}g・${bit.teeth}齒・${bit.thickCollar ? '粗軸高防爆' : '細軸高續航'}`, cx: false }
    ];
    document.getElementById('preview-part-stack').innerHTML = stackRows.map(row => `
      <button class="stack-item stack-item-btn ${row.cx ? 'cx-assist-row' : ''}" data-action="jump-edit-part" data-part="${row.part}" title="點擊跳轉至此配件選擇介面">
        <div class="stack-thumb">${safeImg(row.img, row.title)}</div>
        <div class="stack-text">
          <div class="stack-name">${row.title}</div>
          <div class="stack-sub">${row.sub}</div>
        </div>
        <span class="stack-edit-hint">更換 ➔</span>
      </button>
    `).join('');

    document.getElementById('spec-weight').textContent = `${calc.weight}g`;
    document.getElementById('spec-height').textContent = `${calc.totalHeightMm}mm`;
    document.getElementById('spec-burst').innerHTML = bit.thickCollar
      ? `<span class="collar-thick">高 (${calc.stats.burst})</span>`
      : `<span class="collar-slim">中低 (${calc.stats.burst})</span>`;

    document.getElementById('combo-synergy-score').textContent = `配置契合度 ${calc.synergy}/100`;
    document.getElementById('radar-container').innerHTML = renderRadarSVG(calc.stats);

    const statDefs = [
      { k: 'atk', label: '攻擊力', color: '#dc2626' }, { k: 'def', label: '防禦力', color: '#059669' },
      { k: 'sta', label: '持久力', color: '#d97706' }, { k: 'dash', label: 'X衝刺', color: '#0284c7' },
      { k: 'burst', label: '抗爆裂', color: '#7c3aed' }, { k: 'lad', label: '尾盤LAD', color: '#0891b2' }
    ];
    document.getElementById('stat-bars').innerHTML = statDefs.map(s => `
      <div>
        <div class="bar-row-top">
          <span style="color:#475569;font-weight:600;">${s.label}</span>
          <span style="font-weight:800;font-family:monospace;">${calc.stats[s.k]}</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${calc.stats[s.k]}%;background:${s.color};"></div></div>
      </div>
    `).join('');

    document.getElementById('dossier-features').innerHTML = [
      ...(blade.aka ? [`網路俗稱：${blade.aka}`] : []),
      ...blade.features
    ].map(f => `<span class="feature-chip" style="background:#ffffff;color:#0369a1;border-color:#bae6fd;">✦ ${f}</span>`).join('');
    document.getElementById('dossier-stock').textContent = `${blade.name} ${blade.stock.assist ? blade.stock.assist + ' ' : ''}${blade.stock.ratchet} ${blade.stock.bit}`;
    document.getElementById('dossier-launcher').textContent = blade.launcher;
    document.getElementById('dossier-release').textContent = blade.release;

    const aText = assist ? `CX輔助刃解析：${scoreAssistForBlade(assist, blade).reason} ` : '';
    const rText = scoreRatchetForBlade(ratchet, blade).reason;
    const bText = scoreBitForCombo(bit, blade, ratchet).reason;
    document.getElementById('combo-analysis-text').textContent = `${aText}固鎖解析：${rText} 軸心解析：${bText}`;
    document.getElementById('combo-launch-tip').textContent = blade.launchTip;
    document.getElementById('combo-matchup-tip').textContent = blade.matchupTip;

    renderDeckSection();
  }

  function renderDeckSection() {
    document.getElementById('deck-presets').innerHTML = DECK_PRESETS.map(p => `
      <button class="preset-card" data-action="apply-preset" data-id="${p.id}">
        <div>
          <span class="badge badge-s">${p.badge}</span>
          <div style="font-size:15px;font-weight:900;margin-top:6px;color:#0f172a;">${p.title}</div>
          <div style="font-size:12px;color:#64748b;margin-top:2px;">${p.subtitle}</div>
        </div>
        <div class="preset-thumbs">
          ${p.combos.map(c => safeImg(getBlade(c.blade).img, getBlade(c.blade).name)).join('')}
          <span style="margin-left:auto;font-size:12px;font-weight:800;color:#0284c7;">採用建議 ➔</span>
        </div>
      </button>
    `).join('');

    const filled = state.deck.filter(Boolean);
    const bIds = filled.map(d => d.blade);
    const aIds = filled.map(d => isCX(getBlade(d.blade)) ? (d.assist || 'W') : null).filter(Boolean);
    const rIds = filled.map(d => d.ratchet);
    const bitIds = filled.map(d => d.bit);

    const dupB = [...new Set(bIds.filter((v, i) => bIds.indexOf(v) !== i))];
    const dupA = [...new Set(aIds.filter((v, i) => aIds.indexOf(v) !== i))];
    const dupR = [...new Set(rIds.filter((v, i) => rIds.indexOf(v) !== i))];
    const dupBit = [...new Set(bitIds.filter((v, i) => bitIds.indexOf(v) !== i))];
    const hasConflict = dupB.length > 0 || dupA.length > 0 || dupR.length > 0 || dupBit.length > 0;

    const valBar = document.getElementById('deck-validation-bar');
    if (filled.length === 0) {
      valBar.className = 'validation-bar';
      valBar.style.background = '#f8fafc';
      valBar.style.borderColor = '#cbd5e1';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">🧩</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#0f172a;">尚未排入上場陀螺（目前 0 / 3 顆）</div>
            <div style="font-size:12px;color:#475569;">點擊上方「排入 1st / 2nd / 3rd」或直接點下方任意空位，自由決定你的三顆出戰順序！</div>
          </div>
        </div>
      `;
    } else if (hasConflict) {
      valBar.style.background = '';
      valBar.style.borderColor = '';
      const msgs = [
        ...dupB.map(id => `戰刃重複：${getBlade(id).name}`),
        ...dupA.map(id => `CX輔助刃重複：${getAssist(id).name}`),
        ...dupR.map(id => `固鎖重複：${id}`),
        ...dupBit.map(id => `軸心重複：${getBit(id).name}`)
      ];
      valBar.className = 'validation-bar validation-err';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">⚠️</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#b91c1c;">偵測到 3on3 零件重複（違反官方規則）</div>
            <div style="font-size:12px;color:#7f1d1d;">${msgs.join(' ｜ ')}</div>
          </div>
        </div>
        <button class="btn-primary" style="background:#dc2626;border-color:#dc2626;" data-action="fix-conflicts">🔧 自動改以第 2 合適零件遞補</button>
      `;
    } else if (filled.length < 3) {
      valBar.style.background = '#f0f9ff';
      valBar.style.borderColor = '#7dd3fc';
      valBar.className = 'validation-bar';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">✅</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#0369a1;">目前已排入 ${filled.length} / 3 顆（零件 100% 無重複！）</div>
            <div style="font-size:12px;color:#475569;">還差 ${3 - filled.length} 顆即可完成 3on3 陣容，你可以自由點空位挑選戰刃，或參考下方不重複搭檔建議。</div>
          </div>
        </div>
      `;
    } else {
      valBar.style.background = '';
      valBar.style.borderColor = '';
      const avgSyn = Math.round(filled.reduce((acc, d) => {
        const bl = getBlade(d.blade);
        const as = isCX(bl) ? getAssist(d.assist || bl.stock?.assist || 'W') : null;
        return acc + computeComboStats(bl, as, getRatchet(d.ratchet), getBit(d.bit)).synergy;
      }, 0) / 3);
      valBar.className = 'validation-bar validation-ok';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">✅</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#047857;">3on3 出戰陣容完成！完全符合官方無重複零件規則</div>
            <div style="font-size:12px;color:#475569;">三顆陀螺的戰刃、CX 輔助刃、固鎖與軸心皆完全獨立，可隨時調整順序或微調零件。</div>
          </div>
        </div>
        <div class="mini-pill" style="padding:6px 12px;font-family:monospace;">隊伍平均契合度：${avgSyn} / 100</div>
      `;
    }

    const roles = ['🥇 1st 先鋒（開場搶分／試探）', '🥈 2nd 中堅（穩局／壓制）', '🥉 3rd 大將（收官／王牌反殺）'];
    document.getElementById('deck-slots-grid').innerHTML = state.deck.map((slot, idx) => {
      if (!slot) {
        return `
          <div class="empty-slot-card ${state.targetSlot === idx ? 'targeting' : ''}">
            <div style="font-size:28px;">${SLOT_ICON[idx]}</div>
            <div style="font-size:14px;font-weight:900;color:var(--brand-dark);">${roles[idx]}</div>
            <div style="font-size:12.5px;color:var(--text-muted);">尚未選擇此順位出戰陀螺</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:4px;">
              <button class="btn-soft" data-action="assign-deck" data-idx="${idx}">排入上方目前配置</button>
            </div>
          </div>
        `;
      }

      const blade = getBlade(slot.blade);
      const assist = isCX(blade) ? getAssist(slot.assist || blade.stock?.assist || 'W') : null;
      const ratchet = getRatchet(slot.ratchet);
      const bit = getBit(slot.bit);
      const calc = computeComboStats(blade, assist, ratchet, bit);
      const typeInfo = TYPES[blade.type];
      const rRank = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score).findIndex(x => x.ratchet.id === ratchet.id) + 1;
      const bRank = BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score).findIndex(x => x.bit.id === bit.id) + 1;

      return `
        <div class="deck-slot-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);margin-bottom:10px;">
              <span style="font-size:12.5px;font-weight:900;color:var(--brand-dark);">${roles[idx]}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="badge ${calc.tierCls}">${calc.tier}</span>
                <button class="dock-slot-clear" data-action="clear-slot" data-idx="${idx}" title="移除此順位">✕</button>
              </div>
            </div>

            <div class="deck-visual-strip">
              <div class="deck-part-col">${safeImg(blade.img, blade.name)}<span>${blade.name}</span></div>
              ${assist ? `<div class="deck-part-col">${safeImg(assist.img, assist.name)}<span style="color:var(--cx);">輔助 ${assist.id}</span></div>` : ''}
              <div class="deck-part-col">${safeImg(ratchet.img, ratchet.name)}<span>${ratchet.name}${rRank > 1 ? ` (#${rRank})` : ''}</span></div>
              <div class="deck-part-col">${safeImg(bit.img, bit.name)}<span>${bit.id}${bRank > 1 ? ` (#${bRank})` : ''}</span></div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
              <div style="display:flex;gap:5px;align-items:center;">
                <span class="mini-pill">${typeInfo.icon} ${typeInfo.name}</span>
                ${lineBadgeHTML(blade.line)}
              </div>
              <span style="color:#475569;">總重 <strong style="color:#0f172a;">${calc.weight}g</strong></span>
            </div>

            ${slot.fallbackNotes && slot.fallbackNotes.length > 0
              ? `<div class="slot-fallback-note">🔁 ${slot.fallbackNotes.join('<br/>🔁 ')}</div>`
              : ''}

            <div class="spec-trio" style="margin-top:10px;padding-top:10px;">
              <div class="spec-cell"><div class="spec-cell-label">攻 / 衝</div><div class="spec-cell-val" style="color:#dc2626;">${calc.stats.atk}/${calc.stats.dash}</div></div>
              <div class="spec-cell"><div class="spec-cell-label">持 / LAD</div><div class="spec-cell-val" style="color:#d97706;">${calc.stats.sta}/${calc.stats.lad}</div></div>
              <div class="spec-cell"><div class="spec-cell-label">防 / 抗爆</div><div class="spec-cell-val" style="color:#059669;">${calc.stats.def}/${calc.stats.burst}</div></div>
            </div>
          </div>

          <div style="display:flex;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
            <button class="btn-soft" style="flex:1;" data-action="edit-slot" data-idx="${idx}">✏️ 調整零件</button>
            ${idx > 0 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx - 1}" title="往前移">◀ 提前</button>` : ''}
            ${idx < 2 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx + 1}" title="往後移">延後 ▶</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // 空位智慧搭檔建議（只推薦不重複零件方案，不強制塞入！）
    const sugBox = document.getElementById('deck-suggestions-box');
    const suggestions = generatePartnerSuggestions();
    if (suggestions.length > 0) {
      const nextEmptyIdx = suggestions[0].targetSlotIdx;
      sugBox.classList.remove('hidden');
      sugBox.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <div style="font-size:14px;font-weight:900;color:var(--brand-dark);">💡 給空位【${SLOT_ICON[nextEmptyIdx]} ${SLOT_SHORT[nextEmptyIdx]}】的智慧搭檔建議（保證與已上場零件完全不重複）</div>
            <div style="font-size:12px;color:var(--text-muted);">以下僅為互補建議參考，你可點「採用建議」排入，或點「自行挑選」去選自己喜歡的戰刃！</div>
          </div>
          <button class="btn-outline" style="font-size:12px;" data-action="pick-new-for-slot" data-idx="${nextEmptyIdx}">自行挑選 ${SLOT_SHORT[nextEmptyIdx]} 戰刃 ➔</button>
        </div>
        <div class="suggestions-grid">
          ${suggestions.map(s => {
            const b = getBlade(s.blade);
            const as = isCX(b) && s.assist ? getAssist(s.assist) : null;
            const r = getRatchet(s.ratchet);
            const bit = getBit(s.bit);
            const c = computeComboStats(b, as, r, bit);
            return `
              <div class="suggestion-card">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
                    <span class="badge badge-s">${s.tag}</span>
                    <span class="badge ${c.tierCls}">${c.tier}</span>
                  </div>
                  <div class="meta-parts-row" style="padding:8px 4px;">
                    ${safeImg(b.img, b.name)}
                    ${as ? safeImg(as.img, as.name) : ''}
                    ${safeImg(r.img, r.name)}
                    ${safeImg(bit.img, bit.name)}
                  </div>
                  <div style="font-size:14px;font-weight:900;margin-top:8px;">${formatComboName(b, as, r, bit)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">總重 ${c.weight}g • ${b.desc}</div>
                  ${s.notes.length > 0 ? `<div class="slot-fallback-note">🔁 ${s.notes[0]}</div>` : ''}
                </div>
                <button class="btn-soft" style="width:100%;" data-action="adopt-suggestion"
                  data-slot="${s.targetSlotIdx}" data-blade="${s.blade}" data-assist="${s.assist || ''}" data-ratchet="${s.ratchet}" data-bit="${s.bit}">
                  ➕ 採用建議排入 ${SLOT_SHORT[s.targetSlotIdx]}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      sugBox.classList.add('hidden');
    }

    // 出場戰術分析
    const counts = { attack: 0, stamina: 0, defense: 0, balance: 0 };
    let hasLeft = false, hasCX = false, burstSum = 0;
    filled.forEach(d => {
      const b = getBlade(d.blade);
      const as = isCX(b) ? getAssist(d.assist || 'W') : null;
      counts[b.type]++;
      if (b.spin === 'L') hasLeft = true;
      if (isCX(b)) hasCX = true;
      burstSum += computeComboStats(b, as, getRatchet(d.ratchet), getBit(d.bit)).stats.burst;
    });

    if (filled.length === 0) {
      document.getElementById('deck-strategy-analysis').innerHTML = `
        <div class="strategy-card" style="grid-column:1 / -1;">
          <strong>💡 自由組隊模式就緒：</strong>先將第 1 顆陀螺排入出戰順位後，此處就會即時分析你的隊伍攻守構成、左旋／CX 戰力覆蓋與出場調度策略。
        </div>
      `;
    } else {
      document.getElementById('deck-strategy-analysis').innerHTML = `
        <div class="strategy-card">
          <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🧩 目前隊伍類型構成（${filled.length}/3）</div>
          攻擊 ×${counts.attack}｜持久 ×${counts.stamina}｜防禦 ×${counts.defense}｜平衡 ×${counts.balance}<br/>
          ${filled.length < 3
            ? `💡 尚餘 ${3 - filled.length} 個空位，建議補強目前為 0 的類型達成攻守互補！`
            : counts.attack >= 1 && (counts.stamina >= 1 || counts.defense >= 1)
            ? '✅ 攻守平衡，兼具搶 2~3 分爆發與穩拿 1 分錨點。'
            : counts.attack === 3 ? '⚡ 純極限快攻陣容，講求前 10 秒速戰終結！'
            : '🛡️ 偏重持久與防反控場，面對快攻陣容優勢明顯。'}
        </div>
        <div class="strategy-card">
          <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🌀 系列與抗爆評估</div>
          平均抗爆裂：<strong>${Math.round(burstSum / filled.length)} / 100</strong><br/>
          ${hasLeft ? '✅ 含<strong>左迴旋機體</strong>，有效壓制右旋持久王。' : '💡 目前為右旋配置，可考慮補入左旋青龍／隕星龍騎士。'}
          ${hasCX ? ' ｜ 🔥 含 <strong>CX 客製超重機體</strong>！' : ''}
        </div>
        <div class="strategy-card">
          <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🎯 戰鬥順序調度</div>
          ${[0, 1, 2].map(i => `${SLOT_ICON[i]} ${state.deck[i] ? `<strong>${getBlade(state.deck[i].blade).name}</strong>` : '<span style="color:#94a3b8;">待挑選</span>'}`).join(' ➔ ')}
        </div>
      `;
    }
  }

  function renderMetaView() {
    const champList = META_COMBOS.filter(m => m.tier.includes('冠軍'));
    const casualList = META_COMBOS.filter(m => m.tier.includes('路人'));
    const tierList = META_COMBOS.filter(m => !m.tier.includes('冠軍') && !m.tier.includes('路人'));

    const metaFilters = [
      { id: 'all', label: `全部配置 (${META_COMBOS.length})` },
      { id: 'champ', label: `🏆 歷屆冠軍 (${champList.length})` },
      { id: 'casual', label: `👥 路人比賽最常用 (${casualList.length})` },
      { id: 'tier', label: `🔥 環境 T0／T1 主流 (${tierList.length})` }
    ];
    const filterEl = document.getElementById('meta-filter-pills');
    if (filterEl) {
      filterEl.innerHTML = metaFilters.map(f =>
        `<button class="line-pill ${state.metaFilter === f.id ? 'active' : ''}" data-action="filter-meta" data-val="${f.id}">${f.label}</button>`
      ).join('');
    }

    const filteredMeta = META_COMBOS.filter(m => {
      if (state.metaFilter === 'champ') return m.tier.includes('冠軍');
      if (state.metaFilter === 'casual') return m.tier.includes('路人');
      if (state.metaFilter === 'tier') return !m.tier.includes('冠軍') && !m.tier.includes('路人');
      return true;
    });

    document.getElementById('meta-combos-grid').innerHTML = filteredMeta.map(m => {
      const blade = getBlade(m.blade);
      const assist = isCX(blade) ? getAssist(m.assist || blade.stock?.assist || 'W') : null;
      const ratchet = getRatchet(m.ratchet);
      const bit = getBit(m.bit);
      const calc = computeComboStats(blade, assist, ratchet, bit);
      const tierCls = m.tier.includes('冠軍') ? 'badge-champ' : m.tier.includes('路人') ? 'badge-casual' : m.tier === 'T0' ? 'badge-splus' : 'badge-s';
      return `
        <div class="meta-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <div style="display:flex;gap:5px;align-items:center;">
                <span class="badge ${tierCls}">${m.tier}</span>
                ${lineBadgeHTML(blade.line)}
              </div>
              <span style="font-size:12px;color:#64748b;">${m.source}</span>
            </div>
            <div class="meta-parts-row">
              ${safeImg(blade.img, blade.name)}
              ${assist ? safeImg(assist.img, assist.name) : ''}
              ${safeImg(ratchet.img, ratchet.name)}
              ${safeImg(bit.img, bit.name)}
            </div>
            <div style="font-size:15px;font-weight:900;margin-top:10px;color:#0f172a;">${formatComboName(blade, assist, ratchet, bit)}</div>
            <div style="font-size:12px;font-weight:700;color:var(--brand-dark);margin-top:2px;">${m.role}・總重 ${calc.weight}g</div>
            <p style="font-size:12.5px;color:#475569;margin:6px 0 0;">${m.note}</p>
          </div>
          <button class="btn-soft" style="width:100%;" data-action="load-meta" data-blade="${m.blade}" data-assist="${assist ? assist.id : ''}" data-ratchet="${m.ratchet}" data-bit="${m.bit}">
            套用至【${SLOT_SHORT[state.targetSlot]}】（自動避重）➔
          </button>
        </div>
      `;
    }).join('');

    renderFullCatalog();
  }

  function renderFullCatalog() {
    const tabDefs = [
      { id: 'blades', label: `全部戰刃 (${BLADES.length})`, cls: '' },
      { id: 'assists', label: `CX 輔助刃 (${ASSISTS.length})`, cls: 'cx-pill' },
      { id: 'ratchets', label: `全部固鎖 (${RATCHETS.length})`, cls: '' },
      { id: 'bits', label: `全部軸心 (${BITS.length})`, cls: '' }
    ];
    document.getElementById('catalog-tabs-bar').innerHTML = tabDefs.map(t =>
      `<button class="line-pill ${t.cls} ${state.catalogTab === t.id ? 'active' : ''}" data-action="switch-catalog" data-cat="${t.id}">${t.label}</button>`
    ).join('');

    const q = state.catalogQuery.trim().toLowerCase();
    const grid = document.getElementById('full-catalog-grid');
    let html = '';

    if (state.catalogTab === 'blades') {
      const list = BLADES.filter(b => !q || `${b.name} ${b.aka || ''} ${b.en} ${b.code} ${b.line}`.toLowerCase().includes(q));
      html = list.map(b => `
        <button class="part-card ${b.line === 'CX' ? 'cx-card' : ''}" data-action="catalog-pick-blade" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(b.img, b.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.code}</span>
                ${lineBadgeHTML(b.line)}
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">${TYPES[b.type].icon} ${TYPES[b.type].name} • ${b.weight}g</div>
            </div>
          </div>
          <div style="font-size:12px;color:#475569;">原裝：<strong>${b.stock.assist ? b.stock.assist + ' ' : ''}${b.stock.ratchet} ${b.stock.bit}</strong></div>
        </button>
      `).join('');
    } else if (state.catalogTab === 'assists') {
      const list = ASSISTS.filter(a => !q || `${a.id} ${a.name} ${a.en} ${a.tag}`.toLowerCase().includes(q));
      html = list.map(a => `
        <button class="part-card cx-card" data-action="catalog-pick-assist" data-id="${a.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(a.img, a.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="badge badge-cx">CX 輔助刃</span>
                <span class="part-code">${a.weight}g</span>
              </div>
              <div class="part-name">${a.name}</div>
              <div class="part-specs">${a.tag}</div>
            </div>
          </div>
          <p class="part-desc">${a.desc}</p>
        </button>
      `).join('');
    } else if (state.catalogTab === 'ratchets') {
      const list = RATCHETS.filter(r => !q || `${r.name} ${r.tag} ${r.desc}`.toLowerCase().includes(q));
      html = list.map(r => `
        <button class="part-card" data-action="catalog-pick-ratchet" data-id="${r.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(r.img, r.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${r.blades}凸刃</span>
                <span class="badge badge-s">${(r.height / 10).toFixed(1)}mm</span>
              </div>
              <div class="part-name">${r.name} ${r.tag}</div>
              <div class="part-specs">${r.weight}g • 抗爆 ${r.burstResist}</div>
            </div>
          </div>
          <p class="part-desc">${r.desc}</p>
        </button>
      `).join('');
    } else {
      const list = BITS.filter(b => !q || `${b.id} ${b.name} ${b.en} ${b.tag}`.toLowerCase().includes(q));
      html = list.map(b => `
        <button class="part-card" data-action="catalog-pick-bit" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(b.img, b.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.teeth}齒</span>
                <span class="badge ${b.thickCollar ? 'badge-splus' : 'badge-a'}">${b.thickCollar ? '粗軸防爆' : '細軸靈活'}</span>
              </div>
              <div class="part-name">${b.name}</div>
              <div class="part-specs">${TYPES[b.type].icon} ${TYPES[b.type].name} • ${b.weight}g</div>
            </div>
          </div>
          <p class="part-desc">${b.desc}</p>
        </button>
      `).join('');
    }

    grid.innerHTML = html || `<div style="grid-column:1 / -1;padding:24px;text-align:center;color:#64748b;background:var(--surface);border-radius:12px;">找不到符合的圖鑑零件。</div>`;
  }

  function renderAll() {
    updateDynamicCounts();
    document.getElementById('view-wizard').classList.toggle('hidden', state.activeTab !== 'wizard');
    document.getElementById('view-meta').classList.toggle('hidden', state.activeTab !== 'meta');
    document.getElementById('tab-wizard').classList.toggle('active', state.activeTab === 'wizard');
    document.getElementById('tab-meta').classList.toggle('active', state.activeTab === 'meta');

    if (state.activeTab === 'wizard') {
      renderLineupDock();
      renderStepper();
      if (state.stage === 1) renderStage1();
      if (state.stage === 2) renderStage2();
      if (state.stage === 3) renderStage3();
    } else {
      renderMetaView();
    }
  }

  // =========================================================================
  // SMART DECK OPERATIONS（自由選擇 + 嚴格防重複遞補）
  // =========================================================================

  function applyBestForBlade(bladeId, desired = null) {
    const blade = getBlade(bladeId);
    state.selectedBladeId = blade.id;

    const occ = state.enforceNoDup ? getOccupiedParts(state.targetSlot) : { blades: {}, assists: {}, ratchets: {}, bits: {} };
    const picked = pickBestAvailableForBlade(blade, occ, desired);

    if (isCX(blade) && picked.assistId) state.selectedAssistId = picked.assistId;
    state.selectedRatchetId = picked.ratchetId;
    state.selectedBitId = picked.bitId;
    state.lastFallbackNotes = picked.notes;

    state.showAllAssists = false;
    state.showAllRatchets = false;
    state.showAllBits = false;
    state.ratchetHeightFilter = 'all';
    state.bitTypeFilter = 'all';
  }

  function optimizeDeckByOrder() {
    const occ = { blades: {}, assists: {}, ratchets: {}, bits: {} };
    let totalFallbacks = 0;

    state.deck = state.deck.map((slot, idx) => {
      if (!slot) return null;
      let bId = slot.blade;
      if (bId in occ.blades) {
        const altB = BLADES.find(b => !(b.id in occ.blades)) || BLADES[0];
        bId = altB.id;
      }
      const blade = getBlade(bId);
      occ.blades[bId] = idx;

      const picked = pickBestAvailableForBlade(blade, occ, null);
      if (isCX(blade) && picked.assistId) occ.assists[picked.assistId] = idx;
      occ.ratchets[picked.ratchetId] = idx;
      occ.bits[picked.bitId] = idx;
      if (picked.notes.length > 0) totalFallbacks++;

      return {
        blade: bId,
        ...(isCX(blade) && picked.assistId ? { assist: picked.assistId } : {}),
        ratchet: picked.ratchetId,
        bit: picked.bitId,
        fallbackNotes: picked.notes
      };
    });

    saveDeck();
    renderAll();
    showToast(totalFallbacks > 0
      ? '已依出戰順序重配零件，衝突處已自動以第 2 合適零件遞補！'
      : '已依目前出戰順序分配最佳無重複零件！');
  }

  function assignComboToSlot(slotIdx, bladeId, assistId, ratchetId, bitId, jumpToNextPick = false) {
    const blade = getBlade(bladeId);
    const otherOcc = getOccupiedParts(slotIdx);

    // 若此戰刃原本已在別的順位，直接調換位置避免重複戰刃
    if (blade.id in otherOcc.blades) {
      const oldIdx = otherOcc.blades[blade.id];
      const prevTarget = state.deck[slotIdx];
      state.deck[slotIdx] = state.deck[oldIdx];
      state.deck[oldIdx] = prevTarget;
    }

    const occNow = getOccupiedParts(slotIdx);
    const desired = {
      assist: isCX(blade) ? assistId : null,
      ratchet: ratchetId,
      bit: bitId
    };
    const picked = pickBestAvailableForBlade(blade, occNow, desired);

    state.deck[slotIdx] = {
      blade: blade.id,
      ...(isCX(blade) && picked.assistId ? { assist: picked.assistId } : {}),
      ratchet: picked.ratchetId,
      bit: picked.bitId,
      fallbackNotes: picked.notes
    };

    // Sync active view
    state.selectedBladeId = blade.id;
    if (isCX(blade) && picked.assistId) state.selectedAssistId = picked.assistId;
    state.selectedRatchetId = picked.ratchetId;
    state.selectedBitId = picked.bitId;
    state.lastFallbackNotes = picked.notes;

    // 貼心自動將下一個目標順位指到剩餘空位
    const nextEmpty = state.deck.findIndex(x => !x);
    state.targetSlot = nextEmpty >= 0 ? nextEmpty : slotIdx;

    if (jumpToNextPick && nextEmpty >= 0) {
      state.activeTab = 'wizard';
      state.stage = 1;
      pushHash('#stage-1');
    }

    saveDeck();
    renderAll();

    // 排入後自動捲動至最上方「目前 3on3 出戰陣容」並加上視覺高亮脈動，方便直接選下一顆陀螺！
    if (jumpToNextPick) {
      scrollToFocusTarget('lineup-dock', false);
      const dock = document.getElementById('lineup-dock');
      if (dock) {
        dock.classList.remove('dock-pulse');
        void dock.offsetWidth;
        dock.classList.add('dock-pulse');
      }
    }

    const finalName = formatComboName(blade, isCX(blade) ? getAssist(picked.assistId) : null, getRatchet(picked.ratchetId), getBit(picked.bitId));
    if (jumpToNextPick && nextEmpty >= 0) {
      showToast(picked.notes.length > 0
        ? `已排入 ${SLOT_SHORT[slotIdx]}（遞補為 ${finalName}）➔ 請挑選下一顆【${SLOT_SHORT[nextEmpty]}】！`
        : `已排入 ${SLOT_SHORT[slotIdx]}「${finalName}」➔ 請挑選下一顆【${SLOT_SHORT[nextEmpty]}】！`);
    } else if (picked.notes.length > 0) {
      showToast(`已排入 ${SLOT_SHORT[slotIdx]}（自動遞補為「${finalName}」）`);
    } else if (nextEmpty === -1) {
      showToast(`🎉 已排入 ${SLOT_SHORT[slotIdx]}「${finalName}」，3on3 陣容完成！`);
    } else {
      showToast(`已將「${finalName}」排入 ${SLOT_SHORT[slotIdx]}！`);
    }
  }

  // =========================================================================
  // NAVIGATION & SMART AUTO-CENTER SCROLL
  // =========================================================================

  function pushHash(hash) {
    try { if (window.location.hash !== hash) window.history.pushState(null, '', hash); } catch (_) {}
  }

  function getActiveStage2PanelId() {
    const blade = getBlade(state.selectedBladeId);
    if (state.stage2SubStep === 'assist' && isCX(blade)) return 'cx-assist-section';
    if (state.stage2SubStep === 'bit') return 'bit-panel';
    if (state.stage2SubStep === 'archetypes') return 'archetypes-panel';
    return 'ratchet-panel';
  }

  // 智慧置中定位：選擇戰刃／輔助刃／固鎖／軸心時直接將配件面板置中（若高於螢幕則對齊頂部），無需手動滑動！
  function scrollToFocusTarget(elId, preferCenter = true) {
    requestAnimationFrame(() => {
      const el = document.getElementById(elId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const stickyPad = state.stage === 2 ? 84 : 16;
      const usableH = vh - stickyPad;
      const currentY = window.scrollY || window.pageYOffset || 0;
      let targetY;
      if (preferCenter && rect.height <= usableH - 20) {
        targetY = currentY + rect.top - Math.max(10, (usableH - rect.height) / 2);
      } else {
        targetY = currentY + rect.top - 10;
      }
      window.scrollTo({ top: Math.max(0, Math.round(targetY)), behavior: 'smooth' });
    });
  }

  function goToStage(num, shouldScroll = true, recordHistory = true) {
    state.activeTab = 'wizard';
    state.stage = num;
    if (recordHistory) pushHash(`#stage-${num}`);
    renderAll();
    if (shouldScroll) {
      if (num === 1) scrollToFocusTarget('stage-1', true);
      else if (num === 2) scrollToFocusTarget(getActiveStage2PanelId(), true);
      else if (num === 3) scrollToFocusTarget('assign-order-hero', false);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash;
    if (h === '#meta') { state.activeTab = 'meta'; renderAll(); }
    else if (h === '#stage-2') goToStage(2, true, false);
    else if (h === '#stage-3') goToStage(3, true, false);
    else goToStage(1, true, false);
  });

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  document.getElementById('blade-search')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderStage1();
  });
  document.getElementById('catalog-search')?.addEventListener('input', (e) => {
    state.catalogQuery = e.target.value;
    renderFullCatalog();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn || btn.disabled) return;
    const action = btn.dataset.action;

    if (action === 'switch-tab') {
      state.activeTab = btn.dataset.tab;
      pushHash(state.activeTab === 'meta' ? '#meta' : `#stage-${state.stage}`);
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'go-stage') {
      goToStage(Number(btn.dataset.stage));
    } else if (action === 'scroll-to') {
      document.getElementById(btn.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'select-target-slot') {
      const idx = Number(btn.dataset.idx);
      state.targetSlot = idx;
      const existing = state.deck[idx];
      if (existing) {
        const b = getBlade(existing.blade);
        state.selectedBladeId = b.id;
        if (isCX(b)) state.selectedAssistId = existing.assist || b.stock?.assist || 'W';
        state.selectedRatchetId = existing.ratchet;
        state.selectedBitId = existing.bit;
        state.lastFallbackNotes = existing.fallbackNotes || [];
        state.stage2SubStep = firstPartStepForBlade(b);
        goToStage(2);
        showToast(`正在編輯【${SLOT_SHORT[idx]}】${b.name}`);
      } else {
        goToStage(1);
        showToast(`請自由挑選【${SLOT_SHORT[idx]}】的出戰戰刃！`);
      }
    } else if (action === 'pick-new-for-slot') {
      const idx = Number(btn.dataset.idx);
      state.targetSlot = idx;
      goToStage(1);
      showToast(`請挑選【${SLOT_SHORT[idx]}】的戰刃！`);
    } else if (action === 'clear-slot') {
      const idx = Number(btn.dataset.idx);
      state.deck[idx] = null;
      state.targetSlot = idx;
      saveDeck();
      renderAll();
      showToast(`已清空【${SLOT_SHORT[idx]}】，可自由重新挑選！`);
    } else if (action === 'clear-all-deck') {
      state.deck = [null, null, null];
      state.targetSlot = 0;
      state.lastFallbackNotes = [];
      saveDeck();
      renderAll();
      showToast('已清空 3on3 陣容，可從第 1 順位開始自由挑選！');
    } else if (action === 'select-type') {
      state.selectedType = btn.dataset.id;
      renderStage1();
    } else if (action === 'filter-line') {
      state.selectedLine = btn.dataset.line;
      renderStage1();
    } else if (action === 'reset-stage1-filters') {
      state.selectedType = 'all'; state.selectedLine = 'all'; state.searchQuery = '';
      const inp = document.getElementById('blade-search');
      if (inp) inp.value = '';
      renderStage1();
    } else if (action === 'pick-blade-next') {
      const b = getBlade(btn.dataset.id);
      applyBestForBlade(b.id, null);
      state.stage2SubStep = firstPartStepForBlade(b);
      goToStage(2);
      showToast(state.lastFallbackNotes.length > 0
        ? `已選「${b.name}」➔ 跳轉${isCX(b) ? 'CX 輔助刃' : '固鎖'}介面（已自動遞補次佳件）`
        : `已選「${b.name}」➔ 自動跳轉${isCX(b) ? 'CX 輔助刃' : '固鎖'}選擇介面！`);
    } else if (action === 'switch-part-step') {
      state.stage2SubStep = btn.dataset.step;
      renderStage2();
      scrollToFocusTarget(getActiveStage2PanelId(), true);
    } else if (action === 'stage2-prev') {
      const blade = getBlade(state.selectedBladeId);
      if (state.stage2SubStep === 'bit') {
        state.stage2SubStep = 'ratchet';
        renderStage2();
        scrollToFocusTarget(getActiveStage2PanelId(), true);
      } else if (state.stage2SubStep === 'ratchet' && isCX(blade)) {
        state.stage2SubStep = 'assist';
        renderStage2();
        scrollToFocusTarget(getActiveStage2PanelId(), true);
      } else {
        goToStage(1);
      }
    } else if (action === 'jump-edit-part') {
      const part = btn.dataset.part;
      if (part === 'blade') {
        goToStage(1);
      } else {
        state.stage2SubStep = part;
        goToStage(2);
        const labels = { assist: 'CX 輔助刃', ratchet: '固鎖', bit: '軸心' };
        showToast(`已自動跳轉至【${labels[part] || '配件'}】選擇介面！`);
      }
    } else if (action === 'toggle-nodup') {
      state.enforceNoDup = !state.enforceNoDup;
      if (state.enforceNoDup) {
        applyBestForBlade(state.selectedBladeId, {
          assist: state.selectedAssistId,
          ratchet: state.selectedRatchetId,
          bit: state.selectedBitId
        });
      } else {
        state.lastFallbackNotes = [];
      }
      renderAll();
      showToast(state.enforceNoDup ? '已開啟 3on3 防重複上場模式（衝突自動遞補次佳零件）' : '已切換為自由單顆測試模式');
    } else if (action === 'apply-archetype') {
      const blade = getBlade(state.selectedBladeId);
      const arc = getArchetypesForBlade(blade)[Number(btn.dataset.idx)];
      if (!arc) return;
      applyBestForBlade(blade.id, { assist: arc.assist, ratchet: arc.ratchet, bit: arc.bit });
      goToStage(3);
      showToast(state.lastFallbackNotes.length > 0
        ? `已套用「${arc.title}」並自動遞補不重複零件 ➔ 跳轉配置介紹！`
        : `已套用「${arc.title}」➔ 自動跳轉配置介紹與戰鬥順序！`);
    } else if (action === 'select-assist') {
      const a = getAssist(btn.dataset.id);
      state.selectedAssistId = a.id;
      state.lastFallbackNotes = [];
      state.stage2SubStep = 'ratchet';
      renderStepper(); renderStage2();
      scrollToFocusTarget('ratchet-panel', true);
      showToast(`已選輔助刃「${a.name}」➔ 自動跳轉固鎖介面！`);
    } else if (action === 'select-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      state.lastFallbackNotes = [];
      state.stage2SubStep = 'bit';
      renderStepper(); renderStage2();
      scrollToFocusTarget('bit-panel', true);
      showToast(`已選固鎖「${btn.dataset.id}」➔ 自動跳轉軸心介面！`);
    } else if (action === 'select-bit') {
      const blade = getBlade(state.selectedBladeId);
      const assist = isCX(blade) ? getAssist(state.selectedAssistId) : null;
      const ratchet = getRatchet(state.selectedRatchetId);
      const bit = getBit(btn.dataset.id);
      state.selectedBitId = bit.id;
      state.lastFallbackNotes = [];
      goToStage(3);
      showToast(`已完成「${formatComboName(blade, assist, ratchet, bit)}」➔ 跳轉配置介紹與戰鬥順序！`);
    } else if (action === 'toggle-expand') {
      if (btn.dataset.which === 'assists') state.showAllAssists = !state.showAllAssists;
      if (btn.dataset.which === 'ratchets') state.showAllRatchets = !state.showAllRatchets;
      if (btn.dataset.which === 'bits') state.showAllBits = !state.showAllBits;
      renderStage2();
    } else if (action === 'filter-ratchet-height') {
      state.ratchetHeightFilter = btn.dataset.val;
      renderStage2();
    } else if (action === 'filter-bit-type') {
      state.bitTypeFilter = btn.dataset.val;
      renderStage2();
    } else if (action === 'apply-best') {
      applyBestForBlade(state.selectedBladeId, null);
      renderAll();
      showToast(state.lastFallbackNotes.length > 0
        ? '已套用不重複最佳配置（衝突自動遞補次佳零件）'
        : `已為 ${getBlade(state.selectedBladeId).name} 套用最佳推薦配置！`);
    } else if (action === 'apply-stock') {
      const b = getBlade(state.selectedBladeId);
      applyBestForBlade(b.id, {
        assist: isCX(b) ? b.stock.assist : null,
        ratchet: b.stock.ratchet,
        bit: b.stock.bit
      });
      renderAll();
      showToast(state.lastFallbackNotes.length > 0
        ? '已套用原裝配置（重複零件已自動遞補次佳方案）'
        : `已切換為官方原裝配置：${b.name} ${b.stock.assist ? b.stock.assist + ' ' : ''}${b.stock.ratchet} ${b.stock.bit}`);
    } else if (action === 'toggle-spin') {
      state.spinPreview = !state.spinPreview;
      renderStage3();
    } else if (action === 'assign-deck') {
      const idx = Number(btn.dataset.idx);
      assignComboToSlot(idx, state.selectedBladeId, state.selectedAssistId, state.selectedRatchetId, state.selectedBitId, true);
    } else if (action === 'adopt-suggestion') {
      const slotIdx = Number(btn.dataset.slot);
      assignComboToSlot(slotIdx, btn.dataset.blade, btn.dataset.assist || null, btn.dataset.ratchet, btn.dataset.bit, false);
    } else if (action === 'optimize-deck-order' || action === 'fix-conflicts') {
      optimizeDeckByOrder();
    } else if (action === 'apply-preset') {
      const p = DECK_PRESETS.find(x => x.id === btn.dataset.id);
      if (!p) return;
      state.deck = p.combos.map(c => ({ ...c, fallbackNotes: [] }));
      state.targetSlot = 0;
      saveDeck();
      renderAll();
      showToast(`已採用建議陣容「${p.title}」！`);
    } else if (action === 'edit-slot') {
      const idx = Number(btn.dataset.idx);
      const slot = state.deck[idx];
      if (!slot) return;
      const blade = getBlade(slot.blade);
      state.targetSlot = idx;
      state.selectedBladeId = blade.id;
      if (isCX(blade)) state.selectedAssistId = slot.assist || blade.stock?.assist || 'W';
      state.selectedRatchetId = slot.ratchet;
      state.selectedBitId = slot.bit;
      state.lastFallbackNotes = slot.fallbackNotes || [];
      state.stage2SubStep = firstPartStepForBlade(blade);
      goToStage(2);
      showToast(`正在微調 ${SLOT_SHORT[idx]}「${blade.name}」`);
    } else if (action === 'swap-slot') {
      const a = Number(btn.dataset.a), b = Number(btn.dataset.b);
      [state.deck[a], state.deck[b]] = [state.deck[b], state.deck[a]];
      saveDeck();
      renderAll();
      showToast('已調整 3on3 出戰順序！');
    } else if (action === 'filter-meta') {
      state.metaFilter = btn.dataset.val;
      renderMetaView();
    } else if (action === 'load-meta') {
      const blade = getBlade(btn.dataset.blade);
      // 若該戰刃已在其他順位上場，自動改為編輯該順位避免衝突
      const existingIdx = state.deck.findIndex(d => d && d.blade === blade.id);
      if (existingIdx >= 0) state.targetSlot = existingIdx;
      applyBestForBlade(blade.id, {
        assist: isCX(blade) ? (btn.dataset.assist || blade.stock?.assist || 'W') : null,
        ratchet: btn.dataset.ratchet,
        bit: btn.dataset.bit
      });
      goToStage(3);
      showToast(state.lastFallbackNotes.length > 0
        ? '已載入配置並自動避開已上場零件遞補次佳方案！'
        : `已載入至【${SLOT_SHORT[state.targetSlot]}】：${formatComboName(blade, isCX(blade) ? getAssist(state.selectedAssistId) : null, getRatchet(state.selectedRatchetId), getBit(state.selectedBitId))}`);
    } else if (action === 'switch-catalog') {
      state.catalogTab = btn.dataset.cat;
      renderFullCatalog();
    } else if (action === 'catalog-pick-blade') {
      const blade = getBlade(btn.dataset.id);
      const existingIdx = state.deck.findIndex(d => d && d.blade === blade.id);
      if (existingIdx >= 0) state.targetSlot = existingIdx;
      applyBestForBlade(blade.id, null);
      state.stage2SubStep = firstPartStepForBlade(blade);
      goToStage(2);
      showToast(`已選擇「${blade.name}」➔ 跳轉${isCX(blade) ? 'CX 輔助刃' : '固鎖'}介面！`);
    } else if (action === 'catalog-pick-assist') {
      if (!isCX(getBlade(state.selectedBladeId))) applyBestForBlade('emperor-might', null);
      state.selectedAssistId = btn.dataset.id;
      state.stage2SubStep = 'assist';
      goToStage(2);
      showToast(`已套用 CX 輔助刃「${getAssist(btn.dataset.id).name}」➔ 跳轉輔助刃介面！`);
    } else if (action === 'catalog-pick-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      state.stage2SubStep = 'ratchet';
      goToStage(2);
      showToast(`已套用固鎖「${btn.dataset.id}」➔ 跳轉固鎖介面！`);
    } else if (action === 'catalog-pick-bit') {
      state.selectedBitId = btn.dataset.id;
      state.stage2SubStep = 'bit';
      goToStage(2);
      showToast(`已套用軸心「${getBit(btn.dataset.id).name}」➔ 跳轉軸心介面！`);
    }
  });

  // Init Splash Launch Animation (smooth ~1.65s reveal, tap anywhere to skip)
  (function initSplash() {
    const splash = document.getElementById('app-splash');
    if (!splash) {
      document.body.classList.remove('splash-active');
      return;
    }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      splash.classList.add('is-done');
      document.body.classList.remove('splash-active');
      return;
    }
    let dismissed = false;
    function dismissSplash() {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('is-leaving');
      document.body.classList.remove('splash-active');
      setTimeout(() => splash.classList.add('is-done'), 440);
    }
    splash.addEventListener('click', dismissSplash, { once: true });
    setTimeout(dismissSplash, 1650);
  })();

  // Init
  const initHash = window.location.hash;
  if (initHash === '#meta') state.activeTab = 'meta';
  else if (initHash === '#stage-2') state.stage = 2;
  else if (initHash === '#stage-3') state.stage = 3;
  renderAll();
})();
