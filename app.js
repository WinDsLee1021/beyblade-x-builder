// BEYBLADE X 全系列陀螺推薦配置系統（優化版：三階段跳轉 + 瀏覽器返回鍵同步 + 階段二精選折疊與篩選 + 強健容錯）

(function () {
  const { TYPES, ASSISTS, BLADES, RATCHETS, BITS, META_COMBOS, DECK_PRESETS } = window.BEY_DATA;
  const STORAGE_KEY = 'beyblade_x_deck_v3';

  const defaultDeck = [
    { blade: 'shark-scale', ratchet: '3-60', bit: 'LR' },
    { blade: 'wizard-rod', ratchet: '9-60', bit: 'B' },
    { blade: 'emperor-might', assist: 'H', ratchet: '7-60', bit: 'R' }
  ];

  function getBlade(id) { return BLADES.find(b => b.id === id) || BLADES[0]; }
  function getAssist(id) { return ASSISTS.find(a => a.id === id) || ASSISTS[0]; }
  function getRatchet(id) { return RATCHETS.find(r => r.id === id) || RATCHETS[0]; }
  function getBit(id) { return BITS.find(b => b.id === id) || BITS[0]; }
  function isCX(blade) { return blade.line === 'CX'; }

  function sanitizeDeckSlot(slot, fallback) {
    const b = BLADES.find(x => x.id === slot?.blade) || getBlade(fallback.blade);
    const r = RATCHETS.find(x => x.id === slot?.ratchet) || getRatchet(fallback.ratchet);
    const bit = BITS.find(x => x.id === slot?.bit) || getBit(fallback.bit);
    const res = { blade: b.id, ratchet: r.id, bit: bit.id };
    if (isCX(b)) {
      const a = ASSISTS.find(x => x.id === slot?.assist) || getAssist(b.stock?.assist || 'W');
      res.assist = a.id;
    }
    return res;
  }

  function loadSavedDeck() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultDeck.map((c, i) => sanitizeDeckSlot(c, defaultDeck[i]));
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 3) {
        return parsed.map((slot, i) => sanitizeDeckSlot(slot, defaultDeck[i]));
      }
    } catch (_) {}
    return defaultDeck.map((c, i) => sanitizeDeckSlot(c, defaultDeck[i]));
  }

  function saveDeck() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.deck)); } catch (_) {}
  }

  const state = {
    activeTab: 'wizard',
    stage: 1,
    selectedType: 'all',
    selectedLine: 'all',
    searchQuery: '',
    selectedBladeId: 'phoenix-wing',
    selectedAssistId: 'W',
    selectedRatchetId: '3-60',
    selectedBitId: 'R',
    // Stage 2 UI refinements
    showAllAssists: false,
    showAllRatchets: false,
    showAllBits: false,
    ratchetHeightFilter: 'all', // all | low | mid | high
    bitTypeFilter: 'all',       // all | attack | stamina | defense | balance
    spinPreview: false,
    // Meta / Catalog
    catalogTab: 'blades',
    catalogQuery: '',
    deck: loadSavedDeck()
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

  // =========================================================================
  // SCORING ENGINE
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
    if (blade.stock && blade.stock.assist === assist.id) {
      reason = `【原裝輔助刃】${reason}`;
    } else if (assist.id === 'W') {
      reason = `【環境神輔助】${reason}`;
    }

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
      score = 99; reason = '【絕配】1-60 單凸刃對齊大劍前端，將偏心爆發與擊飛力推至極限！';
    } else if (blade.id === 'wizard-rod' && ratchet.id === '9-60') {
      score = 99; reason = '【冠軍標配】九齒微凸設計大幅降低持久軸被擊爆風險，幾乎無弱點。';
    } else if (blade.id === 'phoenix-wing' && ratchet.id === '3-60') {
      score = 98; reason = '【黃金對齊】三瓣凸刃與鳳凰三羽刃重心一致，低重心連擊最穩定。';
    } else if (blade.id === 'cobalt-dragoon' && ratchet.id === '5-60') {
      score = 98; reason = '【逆旋絕配】五瓣厚實外圈提供優異尾盤重心，與左旋 E 軸吸轉相性滿分。';
    } else if (blade.id === 'silver-wolf' && (ratchet.id === '3-80' || ratchet.id === '9-60')) {
      score = Math.max(score, 96);
      reason = ratchet.id === '3-80'
        ? '【特色玩法】拉高至 80 重心讓銀狼自由旋轉外環直接迎擊並卸除撞擊！'
        : '【防爆穩健】壓低重心並極大化防爆裂性能，全面應對低位攻擊手。';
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
      score = 99; reason = '【版本解答】左旋吸轉＋寬圓盤極限 LAD，最克制右旋持久王的神級組合！';
    } else if (blade.id === 'wizard-rod' && bit.id === 'B') {
      score = 99; reason = '【持久天花板】最純粹的持久王者配法，搭配 9-60 幾乎鎖定 1 分持久勝。';
    } else if (blade.id === 'wizard-rod' && bit.id === 'H') {
      score = 97; reason = '【防快攻神軸】粗軸頸防爆＋六角抓地，面對強攻猛撞依然穩如泰山。';
    } else if ((blade.id === 'phoenix-wing' || blade.id === 'shark-scale') && (bit.id === 'R' || bit.id === 'LR')) {
      score = 98; reason = '【主流冠軍軸】10 齒小齒輪提供 2~3 次連續 X 衝刺，兼顧爆發與續航控制。';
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
    if (sub) sub.textContent = `${totalParts} 款實物零件圖・選戰刃自動跳轉固鎖與軸心・配置介紹與 3on3 戰鬥順序`;
    const catTitle = document.getElementById('catalog-title');
    if (catTitle) catTitle.textContent = `📖 全系列零件實物圖鑑（共 ${totalParts} 件）`;
  }

  function renderStepper() {
    const blade = getBlade(state.selectedBladeId);
    const assist = isCX(blade) ? getAssist(state.selectedAssistId) : null;
    const ratchet = getRatchet(state.selectedRatchetId);
    const bit = getBit(state.selectedBitId);

    document.getElementById('step1-summary').textContent = `${blade.code} ${blade.name}`;
    document.getElementById('step2-summary').textContent = assist
      ? `輔助 ${assist.id} × ${ratchet.name} × ${bit.id}`
      : `${ratchet.name} × ${bit.name}`;
    document.getElementById('step3-summary').textContent = formatComboName(blade, assist, ratchet, bit);

    [1, 2, 3].forEach(num => {
      const el = document.getElementById(`stepper-${num}`);
      el.classList.remove('active', 'done');
      if (state.stage === num) el.classList.add('active');
      else if (state.stage > num) el.classList.add('done');

      document.getElementById(`stage-${num}`).classList.toggle('hidden', state.stage !== num);
    });
  }

  function renderStage1() {
    const typeInfo = TYPES[state.selectedType] || TYPES.all;
    const typeOrder = ['all', 'attack', 'stamina', 'defense', 'balance'];
    document.getElementById('category-buttons').innerHTML = typeOrder.map(tid => {
      const t = TYPES[tid];
      const count = BLADES.filter(b =>
        (tid === 'all' || b.type === tid) &&
        (state.selectedLine === 'all' || b.line === state.selectedLine)
      ).length;
      return `
        <button class="cat-btn ${t.id === state.selectedType ? 'active' : ''}" data-action="select-type" data-id="${t.id}">
          <span>${t.icon}</span><span>${t.name}</span>
          <span style="font-size:11px;opacity:0.75;">(${count})</span>
        </button>
      `;
    }).join('');

    // Dynamic line pills with live counts for current type
    const lineDefs = [
      { id: 'all', label: '全部系列', cls: '' },
      { id: 'BX', label: 'BX 基礎', cls: '' },
      { id: 'UX', label: 'UX 獨特', cls: '' },
      { id: 'CX', label: 'CX 客製', cls: 'cx-pill' },
      { id: 'XOVER', label: 'X-Over 復刻', cls: '' }
    ];
    document.getElementById('line-filter-pills').innerHTML = lineDefs.map(ld => {
      const cnt = BLADES.filter(b =>
        (state.selectedType === 'all' || b.type === state.selectedType) &&
        (ld.id === 'all' || b.line === ld.id)
      ).length;
      return `<button class="line-pill ${ld.cls} ${state.selectedLine === ld.id ? 'active' : ''}" data-action="filter-line" data-line="${ld.id}">${ld.label} (${cnt})</button>`;
    }).join('');

    const lineStrategyNotes = {
      CX: '<strong>CX 客製系列（Custom Line）：</strong>上蓋可拆換「鎖定晶片＋主戰刃＋輔助刃」，點選下方任一 CX 戰刃後，步驟二會自動展開 <strong>12 款 CX 輔助刃</strong>供自由混搭增重！',
      XOVER: '<strong>X-Over 經典復刻系列：</strong>將無印爆旋、鋼鐵戰魂、爆裂世代歷代人氣神機以 X 世代規格重生！點選任一復刻戰刃即可配裝與編排經典夢幻隊。',
      UX: '<strong>UX 獨特系列（Unique Line）：</strong>採用樹脂發射卡榫、將金屬大幅集中於外緣以強化遠心力與特殊機構（如自由旋轉外環、吸震鋼珠、橡膠接觸面）。',
      BX: '<strong>BX 基礎系列（Basic Line）：</strong>戰鬥陀螺 X 經典標準金屬戰刃線，均衡紮實且包含多款環境常青主力（紅鳳凰、左旋青龍、紅暴龍等）。'
    };
    document.getElementById('type-strategy-banner').innerHTML =
      state.selectedType === 'all' && lineStrategyNotes[state.selectedLine]
        ? lineStrategyNotes[state.selectedLine]
        : typeInfo.strategy;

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

    if (filteredBlades.length === 0) {
      document.getElementById('blade-grid').innerHTML = `
        <div style="grid-column:1 / -1;padding:28px 16px;text-align:center;color:#64748b;background:var(--surface);border-radius:14px;border:1px dashed var(--border-strong);">
          <div style="font-size:14px;font-weight:800;color:#334155;margin-bottom:8px;">找不到符合目前篩選條件的陀螺戰刃</div>
          <button class="btn-soft" data-action="reset-stage1-filters">🔄 重設篩選並顯示全部 ${BLADES.length} 款戰刃</button>
        </div>
      `;
    } else {
      document.getElementById('blade-grid').innerHTML = filteredBlades.map(b => `
        <button class="part-card ${b.line === 'CX' ? 'cx-card' : ''} ${b.id === state.selectedBladeId ? 'selected' : ''}" data-action="pick-blade-next" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(b.img, b.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.code}</span>
                <div style="display:flex;gap:4px;align-items:center;">
                  ${lineBadgeHTML(b.line)}
                  <span class="badge ${b.tier === 'S+' ? 'badge-splus' : b.tier === 'S' ? 'badge-s' : 'badge-a'}">${b.tier}</span>
                </div>
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">
                ${TYPES[b.type].icon} ${TYPES[b.type].name} • ${b.weight}g • <span class="${b.spin === 'L' ? 'spin-left' : ''}">${b.spin === 'L' ? '↺左旋' : '↻右旋'}</span>
              </div>
            </div>
          </div>
          <div class="feature-chips">
            ${b.features.slice(0, 3).map(f => `<span class="feature-chip">${f}</span>`).join('')}
          </div>
          <p class="part-desc">${b.desc}</p>
          <div class="card-cta-hint">
            <span>原裝：${b.stock.assist ? b.stock.assist + ' ' : ''}${b.stock.ratchet} ${b.stock.bit}</span>
            <span>配固鎖與軸心 ➔</span>
          </div>
        </button>
      `).join('');
    }
  }

  // Helper: slice top N while ensuring currently selected item is always included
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

    // Top Active Blade Banner (clean innerHTML, zero outerHTML mutation!)
    document.getElementById('stage2-blade-thumb').innerHTML = safeImg(blade.img, blade.name);
    document.getElementById('stage2-blade-code').textContent = blade.code;
    document.getElementById('stage2-blade-line-host').innerHTML = lineBadgeHTML(blade.line);
    document.getElementById('stage2-blade-type-badge').textContent = `${bladeType.icon} ${bladeType.name}`;
    document.getElementById('stage2-blade-name').innerHTML = `${blade.name}${blade.aka ? ` <span class="aka-tag">${blade.aka}</span>` : ''}`;
    document.getElementById('stage2-blade-sub').textContent = `戰刃重量 ${blade.weight}g • ${blade.spin === 'L' ? '↺ 左迴旋' : '↻ 右迴旋'} • 原裝 ${blade.stock.assist ? blade.stock.assist + ' ' : ''}${blade.stock.ratchet} ${blade.stock.bit}`;

    // CX Assist Blades Section
    const cxSec = document.getElementById('cx-assist-section');
    const jumpAssistBtn = document.getElementById('jump-assist-btn');
    if (isCX(blade)) {
      cxSec.classList.remove('hidden');
      jumpAssistBtn.classList.remove('hidden');
      const allAssists = ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score);
      const { visible: visA, hiddenCount: hidA } = sliceWithSelected(allAssists, state.selectedAssistId, x => x.assist.id, state.showAllAssists, 6);

      document.getElementById('assist-grid').innerHTML = visA.map(item => {
        const rank = allAssists.indexOf(item) + 1;
        const a = item.assist;
        return `
          <button class="part-card cx-card ${a.id === state.selectedAssistId ? 'selected' : ''}" data-action="select-assist" data-id="${a.id}">
            <div class="part-card-top">
              <div class="part-img-frame">${safeImg(a.img, a.name)}</div>
              <div class="part-meta">
                <div class="part-meta-top">
                  <span class="part-code">#${rank} 推薦</span>
                  <span class="badge ${item.badge.cls}">${item.badge.label}</span>
                </div>
                <div class="part-name">${a.name}</div>
                <div class="part-specs">${a.weight}g • ${a.tag}</div>
              </div>
            </div>
            <p class="part-desc">${item.reason}</p>
          </button>
        `;
      }).join('');

      document.getElementById('assist-expand-row').innerHTML = allAssists.length > 6
        ? `<button class="btn-outline" data-action="toggle-expand" data-which="assists">${state.showAllAssists ? '▴ 收合為精選前 6 款輔助刃' : `▾ 展開其餘 ${hidA} 款 CX 輔助刃（共 ${allAssists.length} 款）`}</button>`
        : '';
    } else {
      cxSec.classList.add('hidden');
      jumpAssistBtn.classList.add('hidden');
    }

    // Ratchet Height Filters
    const rHeightOpts = [
      { id: 'all', label: '全部高度' },
      { id: 'low', label: '55~60 低重心' },
      { id: 'mid', label: '65~70 中重心' },
      { id: 'high', label: '80~85 高重心' }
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
    const { visible: visR, hiddenCount: hidR } = sliceWithSelected(filteredRatchets, state.selectedRatchetId, x => x.ratchet.id, forceShowR, 6);

    document.getElementById('ratchet-grid').innerHTML = visR.map(item => {
      const rank = allScoredRatchets.indexOf(item) + 1;
      const r = item.ratchet;
      return `
        <button class="part-card ${r.id === state.selectedRatchetId ? 'selected' : ''}" data-action="select-ratchet" data-id="${r.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(r.img, r.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${rank} 推薦</span>
                <span class="badge ${item.badge.cls}">${item.badge.label}</span>
              </div>
              <div class="part-name">${r.name} <span style="font-size:12px;font-weight:600;color:#64748b;">${r.tag}</span></div>
              <div class="part-specs">${r.weight}g • ${r.blades}凸刃 • ${(r.height / 10).toFixed(1)}mm</div>
            </div>
          </div>
          <p class="part-desc">${item.reason}</p>
        </button>
      `;
    }).join('');

    document.getElementById('ratchet-expand-row').innerHTML = (state.ratchetHeightFilter === 'all' && filteredRatchets.length > 6)
      ? `<button class="btn-outline" data-action="toggle-expand" data-which="ratchets">${state.showAllRatchets ? '▴ 收合只看精選前 6 款固鎖' : `▾ 展開全部 ${filteredRatchets.length} 款固鎖（還有 ${hidR} 款）`}</button>`
      : '';

    // Bit Type Filters
    const bTypeOpts = [
      { id: 'all', label: '全部軸心' },
      { id: 'attack', label: '⚔️ 攻擊軸' },
      { id: 'stamina', label: '⏳ 持久軸' },
      { id: 'defense', label: '🛡️ 防禦軸' },
      { id: 'balance', label: '⚖️ 平衡軸' }
    ];
    document.getElementById('bit-type-filters').innerHTML = bTypeOpts.map(opt =>
      `<button class="line-pill ${state.bitTypeFilter === opt.id ? 'active' : ''}" data-action="filter-bit-type" data-val="${opt.id}">${opt.label}</button>`
    ).join('');

    document.getElementById('rec-combo-name-b').textContent = `${blade.name} ${assist ? assist.id + ' ' : ''}${ratchet.name}`;
    const allScoredBits = BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score);
    const filteredBits = allScoredBits.filter(x => state.bitTypeFilter === 'all' || x.bit.type === state.bitTypeFilter);
    const forceShowB = state.showAllBits || state.bitTypeFilter !== 'all';
    const { visible: visB, hiddenCount: hidB } = sliceWithSelected(filteredBits, state.selectedBitId, x => x.bit.id, forceShowB, 6);

    document.getElementById('bit-grid').innerHTML = visB.map(item => {
      const rank = allScoredBits.indexOf(item) + 1;
      const b = item.bit;
      return `
        <button class="part-card ${b.id === state.selectedBitId ? 'selected' : ''}" data-action="select-bit" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">${safeImg(b.img, b.name)}</div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${rank} 推薦</span>
                <span class="badge ${item.badge.cls}">${item.badge.label}</span>
              </div>
              <div class="part-name">${b.name}</div>
              <div class="part-specs">
                ${b.weight}g • ${b.teeth}齒 • <span class="${b.thickCollar ? 'collar-thick' : 'collar-slim'}">${b.thickCollar ? '粗軸防爆' : '細軸靈活'}</span>
              </div>
            </div>
          </div>
          <p class="part-desc">${item.reason}</p>
        </button>
      `;
    }).join('');

    document.getElementById('bit-expand-row').innerHTML = (state.bitTypeFilter === 'all' && filteredBits.length > 6)
      ? `<button class="btn-outline" data-action="toggle-expand" data-which="bits">${state.showAllBits ? '▴ 收合只看精選前 6 款軸心' : `▾ 展開全部 ${filteredBits.length} 款軸心（還有 ${hidB} 款）`}</button>`
      : '';

    // Sticky Bottom Bar
    const thumbs = [
      safeImg(blade.img, blade.name),
      ...(assist ? [`<img src="${assist.img}" alt="${assist.name}" style="border-color:var(--cx-border);" loading="lazy"/>`] : []),
      safeImg(ratchet.img, ratchet.name),
      safeImg(bit.img, bit.name)
    ].join('');
    document.getElementById('confirm-thumbs-imgs').innerHTML = thumbs;
    document.getElementById('confirm-combo-name').textContent = formatComboName(blade, assist, ratchet, bit);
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

    const spinCls = state.spinPreview ? (blade.spin === 'L' ? 'spin-ccw' : 'spin-cw') : '';
    document.getElementById('preview-blade-top').innerHTML = safeImg(blade.img, blade.name, spinCls);
    document.getElementById('preview-spin-badge').innerHTML = blade.spin === 'L' ? '<span class="spin-left">↺ 左迴旋</span>' : '↻ 右迴旋';
    document.getElementById('toggle-spin-btn').textContent = state.spinPreview ? '⏸ 停止旋轉' : '↻ 旋轉預覽';

    const stackRows = [
      { img: blade.img, title: `戰刃｜${blade.name}`, sub: `${blade.weight}g・${blade.code} (${blade.line})`, cx: false },
      ...(assist ? [{ img: assist.img, title: `輔助刃｜${assist.name}`, sub: `${assist.weight}g・CX 專屬外圈 (${assist.tag})`, cx: true }] : []),
      { img: ratchet.img, title: `固鎖｜${ratchet.name}`, sub: `${ratchet.weight}g・${ratchet.blades}凸刃・${(ratchet.height / 10).toFixed(1)}mm`, cx: false },
      { img: bit.img, title: `軸心｜${bit.name}`, sub: `${bit.weight}g・${bit.teeth}齒・${bit.thickCollar ? '粗軸高防爆' : '細軸高續航'}`, cx: false }
    ];
    document.getElementById('preview-part-stack').innerHTML = stackRows.map(row => `
      <div class="stack-item ${row.cx ? 'cx-assist-row' : ''}">
        <div class="stack-thumb">${safeImg(row.img, row.title)}</div>
        <div class="stack-text">
          <div class="stack-name">${row.title}</div>
          <div class="stack-sub">${row.sub}</div>
        </div>
      </div>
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
          <span style="margin-left:auto;font-size:12px;font-weight:800;color:#0284c7;">套用 ➔</span>
        </div>
      </button>
    `).join('');

    const bIds = state.deck.map(d => d.blade);
    const aIds = state.deck.map(d => isCX(getBlade(d.blade)) ? (d.assist || 'W') : null).filter(Boolean);
    const rIds = state.deck.map(d => d.ratchet);
    const bitIds = state.deck.map(d => d.bit);

    const dupB = [...new Set(bIds.filter((v, i) => bIds.indexOf(v) !== i))];
    const dupA = [...new Set(aIds.filter((v, i) => aIds.indexOf(v) !== i))];
    const dupR = [...new Set(rIds.filter((v, i) => rIds.indexOf(v) !== i))];
    const dupBit = [...new Set(bitIds.filter((v, i) => bitIds.indexOf(v) !== i))];
    const hasConflict = dupB.length > 0 || dupA.length > 0 || dupR.length > 0 || dupBit.length > 0;

    const valBar = document.getElementById('deck-validation-bar');
    if (!hasConflict) {
      const avgSyn = Math.round(state.deck.reduce((acc, d) => {
        const bl = getBlade(d.blade);
        const as = isCX(bl) ? getAssist(d.assist || bl.stock?.assist || 'W') : null;
        return acc + computeComboStats(bl, as, getRatchet(d.ratchet), getBit(d.bit)).synergy;
      }, 0) / 3);
      valBar.className = 'validation-bar validation-ok';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">✅</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#047857;">符合官方 3on3 比賽無重複零件規則！</div>
            <div style="font-size:12px;color:#475569;">三顆上場陀螺的戰刃、CX 輔助刃、固鎖與軸心皆完全獨立，可直接照順序出賽。</div>
          </div>
        </div>
        <div class="mini-pill" style="padding:6px 12px;font-family:monospace;">隊伍平均契合度：${avgSyn} / 100</div>
      `;
    } else {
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
        <button class="btn-primary" style="background:#dc2626;border-color:#dc2626;" data-action="fix-conflicts">🔧 一鍵自動替換衝突零件</button>
      `;
    }

    const roles = ['🥇 1st 先鋒（開場搶分／試探）', '🥈 2nd 中堅（穩局／壓制）', '🥉 3rd 大將（收官／王牌反殺）'];
    document.getElementById('deck-slots-grid').innerHTML = state.deck.map((slot, idx) => {
      const blade = getBlade(slot.blade);
      const assist = isCX(blade) ? getAssist(slot.assist || blade.stock?.assist || 'W') : null;
      const ratchet = getRatchet(slot.ratchet);
      const bit = getBit(slot.bit);
      const calc = computeComboStats(blade, assist, ratchet, bit);
      const typeInfo = TYPES[blade.type];
      return `
        <div class="deck-slot-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);margin-bottom:10px;">
              <span style="font-size:13px;font-weight:900;color:var(--brand-dark);">${roles[idx]}</span>
              <span class="badge ${calc.tierCls}">${calc.tier}</span>
            </div>

            <div class="deck-visual-strip">
              <div class="deck-part-col">${safeImg(blade.img, blade.name)}<span>${blade.name}</span></div>
              ${assist ? `<div class="deck-part-col">${safeImg(assist.img, assist.name)}<span style="color:var(--cx);">輔助 ${assist.id}</span></div>` : ''}
              <div class="deck-part-col">${safeImg(ratchet.img, ratchet.name)}<span>${ratchet.name}</span></div>
              <div class="deck-part-col">${safeImg(bit.img, bit.name)}<span>${bit.id}</span></div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
              <div style="display:flex;gap:5px;align-items:center;">
                <span class="mini-pill">${typeInfo.icon} ${typeInfo.name}</span>
                ${lineBadgeHTML(blade.line)}
              </div>
              <span style="color:#475569;">總重 <strong style="color:#0f172a;">${calc.weight}g</strong></span>
            </div>

            <div class="spec-trio" style="margin-top:10px;padding-top:10px;">
              <div class="spec-cell"><div class="spec-cell-label">攻 / 衝</div><div class="spec-cell-val" style="color:#dc2626;">${calc.stats.atk}/${calc.stats.dash}</div></div>
              <div class="spec-cell"><div class="spec-cell-label">持 / LAD</div><div class="spec-cell-val" style="color:#d97706;">${calc.stats.sta}/${calc.stats.lad}</div></div>
              <div class="spec-cell"><div class="spec-cell-label">防 / 抗爆</div><div class="spec-cell-val" style="color:#059669;">${calc.stats.def}/${calc.stats.burst}</div></div>
            </div>
          </div>

          <div style="display:flex;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
            <button class="btn-soft" style="flex:1;" data-action="edit-slot" data-idx="${idx}">✏️ 調整此陀螺零件</button>
            ${idx > 0 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx - 1}" title="順序往前移">◀ 提前</button>` : ''}
            ${idx < 2 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx + 1}" title="順序往後移">延後 ▶</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    const counts = { attack: 0, stamina: 0, defense: 0, balance: 0 };
    let hasLeft = false, hasCX = false, burstSum = 0;
    state.deck.forEach(d => {
      const b = getBlade(d.blade);
      const as = isCX(b) ? getAssist(d.assist || 'W') : null;
      counts[b.type]++;
      if (b.spin === 'L') hasLeft = true;
      if (isCX(b)) hasCX = true;
      burstSum += computeComboStats(b, as, getRatchet(d.ratchet), getBit(d.bit)).stats.burst;
    });

    document.getElementById('deck-strategy-analysis').innerHTML = `
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🧩 隊伍類型構成</div>
        攻擊 ×${counts.attack}｜持久 ×${counts.stamina}｜防禦 ×${counts.defense}｜平衡 ×${counts.balance}<br/>
        ${counts.attack >= 1 && (counts.stamina >= 1 || counts.defense >= 1)
          ? '✅ 攻守平衡，兼具搶 2~3 分爆發與穩拿 1 分錨點。'
          : counts.attack === 3 ? '⚡ 純極限快攻陣容，講求前 10 秒速戰終結！'
          : '🛡️ 偏重持久與防反控場，面對快攻陣容優勢明顯。'}
      </div>
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🌀 系列與抗爆評估</div>
        平均抗爆裂：<strong>${Math.round(burstSum / 3)} / 100</strong><br/>
        ${hasLeft ? '✅ 含<strong>左迴旋機體</strong>，有效壓制右旋持久王。' : '💡 全右旋配置，建議善用重攻破陣。'}
        ${hasCX ? ' ｜ 🔥 含 <strong>CX 客製超重機體</strong>！' : ''}
      </div>
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🎯 戰鬥順序建議</div>
        先鋒 <strong>${getBlade(state.deck[0].blade).name}</strong> 搶首局節奏 ➔ 中堅 <strong>${getBlade(state.deck[1].blade).name}</strong> 穩固比分 ➔ 大將 <strong>${getBlade(state.deck[2].blade).name}</strong> 決勝收官！
      </div>
    `;
  }

  function renderMetaView() {
    document.getElementById('meta-combos-grid').innerHTML = META_COMBOS.map(m => {
      const blade = getBlade(m.blade);
      const assist = isCX(blade) ? getAssist(m.assist || blade.stock?.assist || 'W') : null;
      const ratchet = getRatchet(m.ratchet);
      const bit = getBit(m.bit);
      const calc = computeComboStats(blade, assist, ratchet, bit);
      return `
        <div class="meta-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <div style="display:flex;gap:5px;align-items:center;">
                <span class="badge ${m.tier === 'T0' ? 'badge-splus' : 'badge-s'}">${m.tier}</span>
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
            直接查看配置介紹與排入戰鬥順序 ➔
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
      renderStepper();
      if (state.stage === 1) renderStage1();
      if (state.stage === 2) renderStage2();
      if (state.stage === 3) renderStage3();
    } else {
      renderMetaView();
    }
  }

  // =========================================================================
  // NAVIGATION & BROWSER BACK-BUTTON SYNC
  // =========================================================================

  function pushHash(hash) {
    try {
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash);
      }
    } catch (_) {}
  }

  function goToStage(num, shouldScroll = true, recordHistory = true) {
    state.activeTab = 'wizard';
    state.stage = num;
    if (recordHistory) pushHash(`#stage-${num}`);
    renderAll();
    if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash;
    if (h === '#meta') {
      state.activeTab = 'meta';
      renderAll();
    } else if (h === '#stage-2') {
      goToStage(2, true, false);
    } else if (h === '#stage-3') {
      goToStage(3, true, false);
    } else {
      goToStage(1, true, false);
    }
  });

  function applyBestForBlade(bladeId) {
    const blade = getBlade(bladeId);
    state.selectedBladeId = blade.id;
    if (isCX(blade)) {
      const bestA = ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score)[0].assist;
      state.selectedAssistId = bestA.id;
    }
    const bestR = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score)[0].ratchet;
    state.selectedRatchetId = bestR.id;
    const bestB = BITS.map(b => scoreBitForCombo(b, blade, bestR)).sort((a, b) => b.score - a.score)[0].bit;
    state.selectedBitId = bestB.id;
    // Reset Stage 2 collapse & sub-filters for a clean fresh view
    state.showAllAssists = false;
    state.showAllRatchets = false;
    state.showAllBits = false;
    state.ratchetHeightFilter = 'all';
    state.bitTypeFilter = 'all';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  // Live search inputs
  document.getElementById('blade-search')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderStage1();
  });
  document.getElementById('catalog-search')?.addEventListener('input', (e) => {
    state.catalogQuery = e.target.value;
    renderFullCatalog();
  });

  // Delegated click handler
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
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
    } else if (action === 'select-type') {
      state.selectedType = btn.dataset.id;
      renderStage1();
    } else if (action === 'filter-line') {
      state.selectedLine = btn.dataset.line;
      renderStage1();
    } else if (action === 'reset-stage1-filters') {
      state.selectedType = 'all';
      state.selectedLine = 'all';
      state.searchQuery = '';
      const inp = document.getElementById('blade-search');
      if (inp) inp.value = '';
      renderStage1();
    } else if (action === 'pick-blade-next') {
      applyBestForBlade(btn.dataset.id);
      const b = getBlade(btn.dataset.id);
      goToStage(2);
      showToast(`已選擇「${b.name}」，請確認推薦${isCX(b) ? '輔助刃、' : ''}固鎖與軸心！`);
    } else if (action === 'select-assist') {
      state.selectedAssistId = btn.dataset.id;
      renderStepper();
      renderStage2();
    } else if (action === 'select-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      renderStepper();
      renderStage2();
    } else if (action === 'select-bit') {
      state.selectedBitId = btn.dataset.id;
      renderStepper();
      renderStage2();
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
      applyBestForBlade(state.selectedBladeId);
      renderAll();
      showToast(`已為 ${getBlade(state.selectedBladeId).name} 套用最佳推薦配置！`);
    } else if (action === 'apply-stock') {
      const b = getBlade(state.selectedBladeId);
      if (isCX(b) && b.stock.assist && ASSISTS.some(a => a.id === b.stock.assist)) state.selectedAssistId = b.stock.assist;
      if (RATCHETS.some(r => r.id === b.stock.ratchet)) state.selectedRatchetId = b.stock.ratchet;
      if (BITS.some(x => x.id === b.stock.bit)) state.selectedBitId = b.stock.bit;
      renderAll();
      showToast(`已切換為官方原裝配置：${b.name} ${b.stock.assist ? b.stock.assist + ' ' : ''}${b.stock.ratchet} ${b.stock.bit}`);
    } else if (action === 'toggle-spin') {
      state.spinPreview = !state.spinPreview;
      renderStage3();
    } else if (action === 'copy-combo') {
      const b = getBlade(state.selectedBladeId);
      const as = isCX(b) ? getAssist(state.selectedAssistId) : null;
      const r = getRatchet(state.selectedRatchetId);
      const bit = getBit(state.selectedBitId);
      const text = `${b.code} ${formatComboName(b, as, r, bit)} (${b.en}${as ? ' ' + as.en : ''} ${r.name} ${bit.en})`;
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => showToast(`已複製配置：${text}`)).catch(() => showToast(text));
      else showToast(text);
    } else if (action === 'assign-deck') {
      const idx = Number(btn.dataset.idx);
      const b = getBlade(state.selectedBladeId);
      state.deck[idx] = {
        blade: b.id,
        ...(isCX(b) ? { assist: state.selectedAssistId } : {}),
        ratchet: state.selectedRatchetId,
        bit: state.selectedBitId
      };
      saveDeck();
      renderDeckSection();
      const labels = ['1st 先鋒', '2nd 中堅', '3rd 大將'];
      showToast(`已將「${formatComboName(b, isCX(b) ? getAssist(state.selectedAssistId) : null, getRatchet(state.selectedRatchetId), getBit(state.selectedBitId))}」排入 ${labels[idx]}！`);
    } else if (action === 'apply-preset') {
      const p = DECK_PRESETS.find(x => x.id === btn.dataset.id);
      if (!p) return;
      state.deck = p.combos.map(c => ({ ...c }));
      saveDeck();
      renderDeckSection();
      showToast(`已套用「${p.title}」戰鬥順序！`);
    } else if (action === 'auto-deck') {
      const pools = [
        BLADES.filter(b => b.type === 'attack' && (b.tier === 'S+' || b.tier === 'S')),
        BLADES.filter(b => b.type === 'stamina' && (b.tier === 'S+' || b.tier === 'S')),
        BLADES.filter(b => (b.type === 'balance' || b.type === 'defense') && (b.tier === 'S+' || b.tier === 'S'))
      ];
      const usedA = new Set(), usedR = new Set(), usedBit = new Set();
      state.deck = pools.map(pool => {
        const blade = pool[Math.floor(Math.random() * pool.length)];
        let assistId;
        if (isCX(blade)) {
          const pickedA = ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score).find(x => !usedA.has(x.assist.id))?.assist || ASSISTS[0];
          assistId = pickedA.id;
          usedA.add(assistId);
        }
        const pickedR = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score).find(x => !usedR.has(x.ratchet.id))?.ratchet || RATCHETS[0];
        usedR.add(pickedR.id);
        const pickedB = BITS.map(b => scoreBitForCombo(b, blade, pickedR)).sort((a, b) => b.score - a.score).find(x => !usedBit.has(x.bit.id))?.bit || BITS[0];
        usedBit.add(pickedB.id);
        return { blade: blade.id, ...(assistId ? { assist: assistId } : {}), ratchet: pickedR.id, bit: pickedB.id };
      });
      saveDeck();
      renderDeckSection();
      showToast('已智慧生成無重複零件 3on3 戰鬥順序！');
    } else if (action === 'fix-conflicts') {
      const usedB = new Set(), usedA = new Set(), usedR = new Set(), usedBit = new Set();
      state.deck = state.deck.map(slot => {
        let bId = slot.blade;
        if (usedB.has(bId)) bId = (BLADES.find(b => !usedB.has(b.id)) || BLADES[0]).id;
        usedB.add(bId);
        const blade = getBlade(bId);

        let aId;
        if (isCX(blade)) {
          aId = slot.assist || blade.stock?.assist || 'W';
          if (usedA.has(aId)) {
            aId = (ASSISTS.map(a => scoreAssistForBlade(a, blade)).sort((x, y) => y.score - x.score).find(x => !usedA.has(x.assist.id))?.assist || ASSISTS[0]).id;
          }
          usedA.add(aId);
        }

        let rId = slot.ratchet;
        if (usedR.has(rId)) {
          rId = (RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score).find(x => !usedR.has(x.ratchet.id))?.ratchet || RATCHETS[0]).id;
        }
        usedR.add(rId);
        const ratchet = getRatchet(rId);

        let bitId = slot.bit;
        if (usedBit.has(bitId)) {
          bitId = (BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score).find(x => !usedBit.has(x.bit.id))?.bit || BITS[0]).id;
        }
        usedBit.add(bitId);

        return { blade: bId, ...(aId ? { assist: aId } : {}), ratchet: rId, bit: bitId };
      });
      saveDeck();
      renderDeckSection();
      showToast('已自動替換重複零件並保留最高契合度！');
    } else if (action === 'edit-slot') {
      const idx = Number(btn.dataset.idx);
      const slot = state.deck[idx];
      const blade = getBlade(slot.blade);
      state.selectedBladeId = blade.id;
      if (isCX(blade)) state.selectedAssistId = slot.assist || blade.stock?.assist || 'W';
      state.selectedRatchetId = slot.ratchet;
      state.selectedBitId = slot.bit;
      goToStage(2);
      showToast(`已載入第 ${idx + 1} 順位「${blade.name}」至固鎖與軸心介面微調`);
    } else if (action === 'swap-slot') {
      const a = Number(btn.dataset.a), b = Number(btn.dataset.b);
      [state.deck[a], state.deck[b]] = [state.deck[b], state.deck[a]];
      saveDeck();
      renderDeckSection();
      showToast('已調整 3on3 出戰順序！');
    } else if (action === 'load-meta') {
      const blade = getBlade(btn.dataset.blade);
      state.selectedBladeId = blade.id;
      if (isCX(blade)) state.selectedAssistId = btn.dataset.assist || blade.stock?.assist || 'W';
      state.selectedRatchetId = btn.dataset.ratchet;
      state.selectedBitId = btn.dataset.bit;
      goToStage(3);
      showToast(`已載入主流配置：${formatComboName(blade, isCX(blade) ? getAssist(state.selectedAssistId) : null, getRatchet(state.selectedRatchetId), getBit(state.selectedBitId))}`);
    } else if (action === 'switch-catalog') {
      state.catalogTab = btn.dataset.cat;
      renderFullCatalog();
    } else if (action === 'catalog-pick-blade') {
      applyBestForBlade(btn.dataset.id);
      goToStage(2);
      showToast(`已從圖鑑選擇「${getBlade(btn.dataset.id).name}」，進入固鎖與軸心配置`);
    } else if (action === 'catalog-pick-assist') {
      if (!isCX(getBlade(state.selectedBladeId))) applyBestForBlade('emperor-might');
      state.selectedAssistId = btn.dataset.id;
      goToStage(2);
      showToast(`已套用 CX 輔助刃：${getAssist(btn.dataset.id).name}`);
    } else if (action === 'catalog-pick-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      goToStage(2);
      showToast(`已套用固鎖：${btn.dataset.id}`);
    } else if (action === 'catalog-pick-bit') {
      state.selectedBitId = btn.dataset.id;
      goToStage(2);
      showToast(`已套用軸心：${getBit(btn.dataset.id).name}`);
    }
  });

  // Initialize from current URL hash if present
  const initHash = window.location.hash;
  if (initHash === '#meta') state.activeTab = 'meta';
  else if (initHash === '#stage-2') state.stage = 2;
  else if (initHash === '#stage-3') state.stage = 3;
  renderAll();
})();
