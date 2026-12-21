// BEYBLADE X 陀螺推薦配置系統 - 主邏輯（含搜尋篩選、原裝檔案、完整圖鑑、3on3規則驗證）

(function () {
  const { TYPES, BLADES, RATCHETS, BITS, META_COMBOS, DECK_PRESETS } = window.BEY_DATA;
  const STORAGE_KEY = 'beyblade_x_deck_v2';

  const defaultDeck = [
    { blade: 'phoenix-wing', ratchet: '3-60', bit: 'R' },
    { blade: 'wizard-rod', ratchet: '9-60', bit: 'B' },
    { blade: 'cobalt-dragoon', ratchet: '5-60', bit: 'E' }
  ];

  function loadSavedDeck() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultDeck.map(c => ({ ...c }));
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 3 && parsed.every(x => x.blade && x.ratchet && x.bit)) {
        return parsed;
      }
    } catch (_) {}
    return defaultDeck.map(c => ({ ...c }));
  }

  function saveDeck() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.deck));
    } catch (_) {}
  }

  const state = {
    activeTab: 'builder',
    selectedType: 'attack',
    selectedLine: 'all',
    searchQuery: '',
    selectedBladeId: 'phoenix-wing',
    selectedRatchetId: '3-60',
    selectedBitId: 'R',
    spinPreview: false,
    catalogTab: 'blades',
    deck: loadSavedDeck()
  };

  function getBlade(id) { return BLADES.find(b => b.id === id) || BLADES[0]; }
  function getRatchet(id) { return RATCHETS.find(r => r.id === id) || RATCHETS[0]; }
  function getBit(id) { return BITS.find(b => b.id === id) || BITS[0]; }

  // =========================================================================
  // 依陀螺類別與零件特性進行契合度排序評分
  // =========================================================================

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
      score = 99;
      reason = '【絕配】1-60 單凸刃對齊大劍前端，將偏心爆發與擊飛力推至極限！';
    } else if (blade.id === 'wizard-rod' && ratchet.id === '9-60') {
      score = 99;
      reason = '【冠軍標配】九齒微凸設計大幅降低持久軸被擊爆風險，幾乎無弱點。';
    } else if (blade.id === 'phoenix-wing' && ratchet.id === '3-60') {
      score = 98;
      reason = '【黃金對齊】三瓣凸刃與鳳凰三羽刃重心一致，低重心連擊最穩定。';
    } else if (blade.id === 'shark-scale' && (ratchet.id === '3-60' || ratchet.id === '7-60')) {
      score = Math.max(score, 97);
      reason = ratchet.id === '3-60'
        ? '【高壓首選】三瓣低重心極大化鯊魚鋼鱗的連續追擊與切入穩定性。'
        : '【重裝強化】7.1g 超重七瓣大幅提升對撞質量與抗飛表現。';
    } else if (blade.id === 'silver-wolf' && (ratchet.id === '3-80' || ratchet.id === '9-60')) {
      score = Math.max(score, 96);
      reason = ratchet.id === '3-80'
        ? '【特色玩法】拉高至 80 重心讓銀狼自由旋轉外環直接迎擊並卸除撞擊！'
        : '【防爆穩健】壓低重心並極大化防爆裂性能，全面應對低位攻擊手。';
    } else if (blade.id === 'cobalt-dragoon' && ratchet.id === '5-60') {
      score = 98;
      reason = '【逆旋絕配】五瓣厚實外圈提供優異尾盤重心，與左旋 E 軸吸轉相性滿分。';
    } else if (blade.id === 'impact-drake' && ratchet.id === '7-60') {
      score = 97;
      reason = '【超重壓制】7.1g 最重 60 固鎖配 39g 橡膠戰刃，衝撞質量輾壓全場。';
    } else if (blade.id === 'leon-crest' && ratchet.id === '7-60') {
      score = 98;
      reason = '【七角對齊】原裝超重 7-60 與雄獅七面厚壁防禦盾完美契合，硬吃猛攻！';
    } else if (blade.type === 'attack' && ratchet.height >= 80) {
      score -= 18;
      reason = '高重心較不利於攻擊型鑽擊對手底盤，僅適合特殊下壓戰術。';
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
    if (blade.id === 'cobalt-dragoon' && bit.id === 'E') {
      score = 99;
      reason = '【版本解答】左旋吸轉＋寬圓盤極限 LAD，最克制魔導神杖的神級組合！';
    } else if (blade.id === 'wizard-rod' && bit.id === 'B') {
      score = 99;
      reason = '【持久天花板】最純粹的持久王者配法，搭配 9-60 幾乎鎖定 1 分持久勝。';
    } else if (blade.id === 'wizard-rod' && bit.id === 'H') {
      score = 97;
      reason = '【防快攻神軸】粗軸頸防爆＋六角抓地，面對強攻猛撞依然穩如泰山。';
    } else if ((blade.id === 'phoenix-wing' || blade.id === 'shark-scale') && (bit.id === 'R' || bit.id === 'LR')) {
      score = 98;
      reason = '【主流冠軍軸】10 齒小齒輪提供 2~3 次連續 X 衝刺，兼顧爆發與續航控制。';
    } else if (blade.id === 'dran-buster' && bit.id === 'LF') {
      score = 98;
      reason = '【一擊必殺】極低姿態高速切入，讓大劍單點重擊直轟對手固鎖！';
    } else if (blade.id === 'silver-wolf' && bit.id === 'FB') {
      score = 98;
      reason = '【雙重自由旋轉】戰刃外環＋底部自由球軸雙重卸力，大幅延長尾盤轉速。';
    } else if (blade.id === 'tyranno-beat' && bit.id === 'P') {
      score = 97;
      reason = '【全能王牌】斜射猛攻、平射中盤駐守，最大化發揮暴龍霸擊的高質量反震。';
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

  function computeComboStats(blade, ratchet, bit) {
    const clamp = v => Math.max(20, Math.min(100, Math.round(v)));
    const stats = {
      atk: clamp(blade.stats.atk + ratchet.mod.atk + bit.mod.atk),
      def: clamp(blade.stats.def + ratchet.mod.def + bit.mod.def),
      sta: clamp(blade.stats.sta + ratchet.mod.sta + bit.mod.sta),
      dash: clamp(blade.stats.dash + ratchet.mod.dash + bit.mod.dash),
      burst: clamp(blade.stats.burst + ratchet.mod.burst + bit.mod.burst),
      lad: clamp(blade.stats.lad + ratchet.mod.lad + bit.mod.lad)
    };
    const weight = (blade.weight + ratchet.weight + bit.weight).toFixed(1);
    const rScore = scoreRatchetForBlade(ratchet, blade).score;
    const bScore = scoreBitForCombo(bit, blade, ratchet).score;
    const synergy = Math.round(rScore * 0.42 + bScore * 0.58);
    const tier = synergy >= 94 ? 'T0 賽場頂級' : synergy >= 85 ? 'T1 主流強力' : synergy >= 73 ? 'T2 實用配置' : '趣味娛樂';
    const tierCls = synergy >= 94 ? 'badge-splus' : synergy >= 85 ? 'badge-s' : synergy >= 73 ? 'badge-a' : 'badge-b';
    const totalHeightMm = (ratchet.height / 10 + (bit.heightMod || 0)).toFixed(1);

    return { stats, weight, synergy, tier, tierCls, totalHeightMm };
  }

  function renderRadarSVG(stats) {
    const labels = [
      { key: 'atk', text: '攻擊力' },
      { key: 'dash', text: 'X衝刺' },
      { key: 'burst', text: '抗爆裂' },
      { key: 'def', text: '防禦力' },
      { key: 'sta', text: '持久力' },
      { key: 'lad', text: '尾盤LAD' }
    ];
    const cx = 130, cy = 104, maxR = 66;
    const step = (Math.PI * 2) / 6;
    const pt = (i, r) => {
      const a = -Math.PI / 2 + i * step;
      return [cx + Math.cos(a) * maxR * r, cy + Math.sin(a) * maxR * r];
    };
    const rings = [0.25, 0.5, 0.75, 1].map(r =>
      `<polygon points="${labels.map((_, i) => pt(i, r).join(',')).join(' ')}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`
    ).join('');
    const axes = labels.map((_, i) => {
      const [x, y] = pt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cbd5e1" stroke-width="1"/>`;
    }).join('');
    const dataPts = labels.map((l, i) => pt(i, stats[l.key] / 100));
    const poly = dataPts.map(p => p.join(',')).join(' ');
    const dots = dataPts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#0284c7"/>`).join('');
    const lbls = labels.map((l, i) => {
      const [x, y] = pt(i, 1.26);
      return `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">${l.text}</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 260 212" width="248" height="202">
        ${rings}${axes}
        <polygon points="${poly}" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2.2"/>
        ${dots}${lbls}
      </svg>
    `;
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function renderBuilder() {
    const blade = getBlade(state.selectedBladeId);
    const ratchet = getRatchet(state.selectedRatchetId);
    const bit = getBit(state.selectedBitId);
    const typeInfo = TYPES[state.selectedType] || TYPES.all;
    const bladeTypeInfo = TYPES[blade.type];

    // Categories with live counts
    const typeOrder = ['attack', 'stamina', 'defense', 'balance', 'all'];
    document.getElementById('category-buttons').innerHTML = typeOrder.map(tid => {
      const t = TYPES[tid];
      const count = tid === 'all' ? BLADES.length : BLADES.filter(b => b.type === tid).length;
      return `
        <button class="cat-btn ${t.id === state.selectedType ? 'active' : ''}" data-action="select-type" data-id="${t.id}">
          <span>${t.icon}</span>
          <span>${t.name}</span>
          <span style="font-size:11px;opacity:0.75;">(${count})</span>
        </button>
      `;
    }).join('');

    // Sync line filter pill state
    document.querySelectorAll('[data-action="filter-line"]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.line === state.selectedLine);
    });

    document.getElementById('type-strategy-banner').innerHTML = typeInfo.strategy;

    // Filter Blades by Type + Line + Search Query
    const q = state.searchQuery.trim().toLowerCase();
    const filteredBlades = BLADES.filter(b => {
      if (state.selectedType !== 'all' && b.type !== state.selectedType) return false;
      if (state.selectedLine !== 'all' && b.line !== state.selectedLine) return false;
      if (q) {
        const hay = `${b.name} ${b.aka || ''} ${b.en} ${b.code} ${b.features.join(' ')} ${b.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filteredBlades.length === 0) {
      document.getElementById('blade-grid').innerHTML = `
        <div style="grid-column:1 / -1;padding:22px;text-align:center;color:#64748b;background:var(--surface);border-radius:12px;border:1px dashed var(--border-strong);">
          找不到符合「${state.searchQuery}」的戰刃，請嘗試切換「全部類型」或清除關鍵字。
        </div>
      `;
    } else {
      document.getElementById('blade-grid').innerHTML = filteredBlades.map(b => `
        <button class="part-card ${b.id === state.selectedBladeId ? 'selected' : ''}" data-action="select-blade" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">
              <img src="${b.img}" alt="${b.name}" loading="lazy"/>
            </div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.code}・${b.line}</span>
                <span class="badge ${b.tier === 'S+' ? 'badge-splus' : b.tier === 'S' ? 'badge-s' : 'badge-a'}">${b.tier}</span>
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">
                ${b.weight}g • <span class="${b.spin === 'L' ? 'spin-left' : ''}">${b.spin === 'L' ? '↺ 左旋' : '↻ 右旋'}</span> • 原裝 ${b.stock.ratchet}${b.stock.bit}
              </div>
            </div>
          </div>
          <div class="feature-chips">
            ${b.features.slice(0, 3).map(f => `<span class="feature-chip">${f}</span>`).join('')}
          </div>
          <p class="part-desc">${b.desc}</p>
        </button>
      `).join('');
    }

    // Ratchets (ordered by recommendation score)
    document.getElementById('rec-blade-name-r').textContent = `${bladeTypeInfo.name}・${blade.name}`;
    const scoredRatchets = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score);
    document.getElementById('ratchet-grid').innerHTML = scoredRatchets.map((item, idx) => {
      const r = item.ratchet;
      return `
        <button class="part-card ${r.id === state.selectedRatchetId ? 'selected' : ''}" data-action="select-ratchet" data-id="${r.id}">
          <div class="part-card-top">
            <div class="part-img-frame">
              <img src="${r.img}" alt="固鎖 ${r.name}" loading="lazy"/>
            </div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${idx + 1} 推薦</span>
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

    // Bits (ordered by recommendation score)
    document.getElementById('rec-combo-name-b').textContent = `${blade.name} ${ratchet.name}`;
    const scoredBits = BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score);
    document.getElementById('bit-grid').innerHTML = scoredBits.map((item, idx) => {
      const b = item.bit;
      return `
        <button class="part-card ${b.id === state.selectedBitId ? 'selected' : ''}" data-action="select-bit" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame">
              <img src="${b.img}" alt="${b.name}" loading="lazy"/>
            </div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">#${idx + 1} 推薦</span>
                <span class="badge ${item.badge.cls}">${item.badge.label}</span>
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">
                ${b.weight}g • ${b.teeth}齒 • <span class="${b.thickCollar ? 'collar-thick' : 'collar-slim'}">${b.thickCollar ? '粗軸防爆' : '細軸靈活'}</span>
              </div>
            </div>
          </div>
          <p class="part-desc">${item.reason}</p>
        </button>
      `;
    }).join('');

    // Step Summary Bar
    document.getElementById('step1-summary').textContent = `${blade.code} ${blade.name}`;
    document.getElementById('step2-summary').textContent = `${ratchet.name}（${ratchet.tag}）`;
    document.getElementById('step3-summary').textContent = bit.name;

    // Right Preview Panel
    const calc = computeComboStats(blade, ratchet, bit);
    document.getElementById('preview-title').textContent = `${blade.name} ${ratchet.name} ${bit.id}`;
    document.getElementById('preview-code').textContent = `${blade.code}・${blade.en} ${ratchet.name} ${bit.en}`;
    const tierBadge = document.getElementById('preview-tier-badge');
    tierBadge.textContent = calc.tier;
    tierBadge.className = `badge ${calc.tierCls}`;

    const spinCls = state.spinPreview ? (blade.spin === 'L' ? 'spin-ccw' : 'spin-cw') : '';
    document.getElementById('preview-blade-top').innerHTML = `<img src="${blade.img}" alt="${blade.name}" class="${spinCls}"/>`;
    document.getElementById('preview-spin-badge').innerHTML = blade.spin === 'L'
      ? '<span class="spin-left">↺ 左迴旋</span>'
      : '↻ 右迴旋';
    document.getElementById('toggle-spin-btn').textContent = state.spinPreview ? '⏸ 停止旋轉' : '↻ 旋轉預覽';

    document.getElementById('mini-blade-icon').innerHTML = `<img src="${blade.img}" alt="${blade.name}"/>`;
    document.getElementById('mini-blade-label').textContent = blade.name;
    document.getElementById('mini-blade-wt').textContent = `${blade.weight}g・${blade.code}`;

    document.getElementById('mini-ratchet-icon').innerHTML = `<img src="${ratchet.img}" alt="${ratchet.name}"/>`;
    document.getElementById('mini-ratchet-label').textContent = `固鎖 ${ratchet.name}`;
    document.getElementById('mini-ratchet-wt').textContent = `${ratchet.weight}g・${ratchet.blades}凸刃`;

    document.getElementById('mini-bit-icon').innerHTML = `<img src="${bit.img}" alt="${bit.name}"/>`;
    document.getElementById('mini-bit-label').textContent = bit.name;
    document.getElementById('mini-bit-wt').textContent = `${bit.weight}g・${bit.teeth}齒`;

    document.getElementById('spec-weight').textContent = `${calc.weight}g`;
    document.getElementById('spec-height').textContent = `${calc.totalHeightMm}mm`;
    document.getElementById('spec-burst').innerHTML = bit.thickCollar
      ? `<span class="collar-thick">高 (${calc.stats.burst})</span>`
      : `<span class="collar-slim">中低 (${calc.stats.burst})</span>`;

    document.getElementById('combo-synergy-score').textContent = `配置契合度 ${calc.synergy}/100`;
    document.getElementById('radar-container').innerHTML = renderRadarSVG(calc.stats);

    const statDefs = [
      { k: 'atk', label: '攻擊力', color: '#dc2626' },
      { k: 'def', label: '防禦力', color: '#059669' },
      { k: 'sta', label: '持久力', color: '#d97706' },
      { k: 'dash', label: 'X衝刺', color: '#0284c7' },
      { k: 'burst', label: '抗爆裂', color: '#7c3aed' },
      { k: 'lad', label: '尾盤LAD', color: '#0891b2' }
    ];
    document.getElementById('stat-bars').innerHTML = statDefs.map(s => `
      <div>
        <div class="bar-row-top">
          <span style="color:#475569;font-weight:600;">${s.label}</span>
          <span style="font-weight:800;font-family:monospace;">${calc.stats[s.k]}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${calc.stats[s.k]}%;background:${s.color};"></div>
        </div>
      </div>
    `).join('');

    // Detailed Blade Dossier
    document.getElementById('dossier-features').innerHTML = [
      ...(blade.aka ? [`網路俗稱：${blade.aka}`] : []),
      ...blade.features
    ].map(f =>
      `<span class="feature-chip" style="background:#ffffff;color:#0369a1;border-color:#bae6fd;">✦ ${f}</span>`
    ).join('');
    document.getElementById('dossier-stock').textContent = `${blade.name} ${blade.stock.ratchet} ${blade.stock.bit}`;
    document.getElementById('dossier-launcher').textContent = blade.launcher;
    document.getElementById('dossier-release').textContent = blade.release;

    const rReason = scoreRatchetForBlade(ratchet, blade).reason;
    const bReason = scoreBitForCombo(bit, blade, ratchet).reason;
    document.getElementById('combo-analysis-text').textContent = `${rReason} 軸心搭配解析：${bReason}`;
    document.getElementById('combo-launch-tip').textContent = blade.launchTip;
    document.getElementById('combo-matchup-tip').textContent = blade.matchupTip;
  }

  function renderDeckView() {
    document.getElementById('deck-presets').innerHTML = DECK_PRESETS.map(p => `
      <button class="preset-card" data-action="apply-preset" data-id="${p.id}">
        <div>
          <span class="badge badge-s">${p.badge}</span>
          <div style="font-size:15px;font-weight:900;margin-top:7px;color:#0f172a;">${p.title}</div>
          <div style="font-size:12px;color:#64748b;margin-top:2px;">${p.subtitle}</div>
        </div>
        <div class="preset-thumbs">
          ${p.combos.map(c => `<img src="${getBlade(c.blade).img}" alt="${getBlade(c.blade).name}"/>`).join('')}
          <span style="margin-left:auto;font-size:12px;font-weight:800;color:#0284c7;">套用 ➔</span>
        </div>
      </button>
    `).join('');

    const bIds = state.deck.map(d => d.blade);
    const rIds = state.deck.map(d => d.ratchet);
    const bitIds = state.deck.map(d => d.bit);
    const dupB = bIds.filter((v, i) => bIds.indexOf(v) !== i);
    const dupR = rIds.filter((v, i) => rIds.indexOf(v) !== i);
    const dupBit = bitIds.filter((v, i) => bitIds.indexOf(v) !== i);
    const hasConflict = dupB.length > 0 || dupR.length > 0 || dupBit.length > 0;

    const valBar = document.getElementById('deck-validation-bar');
    if (!hasConflict) {
      const avgSyn = Math.round(
        state.deck.reduce((acc, d) => acc + computeComboStats(getBlade(d.blade), getRatchet(d.ratchet), getBit(d.bit)).synergy, 0) / 3
      );
      valBar.className = 'validation-bar validation-ok';
      valBar.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">✅</span>
          <div>
            <div style="font-size:14px;font-weight:900;color:#047857;">符合官方 3on3 比賽無重複零件規則！</div>
            <div style="font-size:12px;color:#475569;">三顆陀螺的戰刃、固鎖與軸心皆完全獨立，可直接登錄上場對戰。</div>
          </div>
        </div>
        <div class="mini-pill" style="padding:6px 12px;font-family:monospace;">隊伍平均契合度：${avgSyn} / 100</div>
      `;
    } else {
      const msgs = [
        ...dupB.map(id => `戰刃重複：${getBlade(id).name}`),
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

    const roles = ['1st 先鋒（搶分／試探）', '2nd 中堅（穩局／壓制）', '3rd 大將（收官／反殺）'];
    document.getElementById('deck-slots-grid').innerHTML = state.deck.map((slot, idx) => {
      const blade = getBlade(slot.blade);
      const ratchet = getRatchet(slot.ratchet);
      const bit = getBit(slot.bit);
      const calc = computeComboStats(blade, ratchet, bit);
      const typeInfo = TYPES[blade.type];
      return `
        <div class="deck-slot-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);margin-bottom:10px;">
              <span style="font-size:13px;font-weight:900;color:var(--brand-dark);">${roles[idx]}</span>
              <span class="badge ${calc.tierCls}">${calc.tier}</span>
            </div>

            <div class="deck-visual-strip">
              <div class="deck-part-col">
                <img src="${blade.img}" alt="${blade.name}"/>
                <span>${blade.name}</span>
              </div>
              <span style="color:#94a3b8;font-weight:900;">×</span>
              <div class="deck-part-col">
                <img src="${ratchet.img}" alt="${ratchet.name}"/>
                <span>${ratchet.name}</span>
              </div>
              <span style="color:#94a3b8;font-weight:900;">×</span>
              <div class="deck-part-col">
                <img src="${bit.img}" alt="${bit.name}"/>
                <span>${bit.id}</span>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
              <span class="mini-pill">${typeInfo.icon} ${typeInfo.name}</span>
              <span style="color:#475569;">總重 <strong style="color:#0f172a;">${calc.weight}g</strong> • 高度 ${calc.totalHeightMm}mm</span>
            </div>

            <div class="spec-trio" style="margin-top:10px;padding-top:10px;">
              <div class="spec-cell">
                <div class="spec-cell-label">攻 / 衝</div>
                <div class="spec-cell-val" style="color:#dc2626;">${calc.stats.atk}/${calc.stats.dash}</div>
              </div>
              <div class="spec-cell">
                <div class="spec-cell-label">持 / LAD</div>
                <div class="spec-cell-val" style="color:#d97706;">${calc.stats.sta}/${calc.stats.lad}</div>
              </div>
              <div class="spec-cell">
                <div class="spec-cell-label">防 / 抗爆</div>
                <div class="spec-cell-val" style="color:#059669;">${calc.stats.def}/${calc.stats.burst}</div>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
            <button class="btn-soft" style="flex:1;" data-action="edit-slot" data-idx="${idx}">✏️ 編輯零件</button>
            ${idx > 0 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx - 1}" title="往前移">◀</button>` : ''}
            ${idx < 2 ? `<button class="btn-outline" data-action="swap-slot" data-a="${idx}" data-b="${idx + 1}" title="往後移">▶</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    const counts = { attack: 0, stamina: 0, defense: 0, balance: 0 };
    let hasLeft = false, burstSum = 0;
    state.deck.forEach(d => {
      const b = getBlade(d.blade);
      counts[b.type]++;
      if (b.spin === 'L') hasLeft = true;
      burstSum += computeComboStats(b, getRatchet(d.ratchet), getBit(d.bit)).stats.burst;
    });
    const avgBurst = Math.round(burstSum / 3);

    document.getElementById('deck-strategy-analysis').innerHTML = `
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🧩 隊伍類型構成</div>
        攻擊 ×${counts.attack}｜持久 ×${counts.stamina}｜防禦 ×${counts.defense}｜平衡 ×${counts.balance}<br/>
        ${counts.attack >= 1 && (counts.stamina >= 1 || counts.defense >= 1)
          ? '✅ 攻守平衡，既有搶 2~3 分的能力，也有穩拿 1 分的持久錨點。'
          : counts.attack === 3
          ? '⚡ 純極限快攻陣容，主打前 10 秒終結，發射精準度是關鍵。'
          : '🛡️ 偏重持久防禦控場，面對快攻陣容極佔優勢。'}
      </div>
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🌀 逆旋與抗爆評估</div>
        平均抗爆裂指數：<strong>${avgBurst} / 100</strong><br/>
        ${hasLeft
          ? '✅ 隊內含<strong>左迴旋機體</strong>，能有效威脅對手右旋魔導神杖等持久主將！'
          : '💡 目前為全右旋配置，對上純持久陣容時可由高爆發攻擊手優先破陣。'}
      </div>
      <div class="strategy-card">
        <div style="font-weight:800;color:#0f172a;margin-bottom:5px;">🎯 出場調度建議</div>
        首局以 <strong>${getBlade(state.deck[0].blade).name}</strong> 試探對手；領先時由 <strong>${getBlade(state.deck[1].blade).name}</strong> 穩局，將高容錯王牌 <strong>${getBlade(state.deck[2].blade).name}</strong> 留作大將收官。
      </div>
    `;
  }

  function renderMetaView() {
    document.getElementById('meta-combos-grid').innerHTML = META_COMBOS.map(m => {
      const blade = getBlade(m.blade);
      const ratchet = getRatchet(m.ratchet);
      const bit = getBit(m.bit);
      const calc = computeComboStats(blade, ratchet, bit);
      return `
        <div class="meta-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <span class="badge ${m.tier === 'T0' ? 'badge-splus' : 'badge-s'}">${m.tier}</span>
              <span style="font-size:12px;color:#64748b;">${m.source}</span>
            </div>
            <div class="meta-parts-row">
              <img src="${blade.img}" alt="${blade.name}"/>
              <img src="${ratchet.img}" alt="${ratchet.name}"/>
              <img src="${bit.img}" alt="${bit.name}"/>
            </div>
            <div style="font-size:15px;font-weight:900;margin-top:10px;color:#0f172a;">${blade.name} ${ratchet.name} ${bit.id}</div>
            <div style="font-size:12px;font-weight:700;color:var(--brand-dark);margin-top:2px;">${m.role}・總重 ${calc.weight}g</div>
            <p style="font-size:12.5px;color:#475569;margin:6px 0 0;">${m.note}</p>
          </div>
          <button class="btn-soft" style="width:100%;" data-action="load-meta" data-blade="${m.blade}" data-ratchet="${m.ratchet}" data-bit="${m.bit}">
            套用此配置進行檢視 ➔
          </button>
        </div>
      `;
    }).join('');

    renderFullCatalog();
  }

  function renderFullCatalog() {
    ['blades', 'ratchets', 'bits'].forEach(c => {
      const btn = document.getElementById(`cat-tab-${c}`);
      if (btn) btn.classList.toggle('active', state.catalogTab === c);
    });

    const grid = document.getElementById('full-catalog-grid');
    if (state.catalogTab === 'blades') {
      grid.innerHTML = BLADES.map(b => `
        <button class="part-card" data-action="catalog-pick-blade" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame"><img src="${b.img}" alt="${b.name}" loading="lazy"/></div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.code}</span>
                <span class="badge ${b.tier === 'S+' ? 'badge-splus' : b.tier === 'S' ? 'badge-s' : 'badge-a'}">${b.tier}</span>
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">${TYPES[b.type].icon} ${TYPES[b.type].name} • ${b.weight}g</div>
            </div>
          </div>
          <div style="font-size:12px;color:#475569;">原裝：<strong>${b.stock.ratchet} ${b.stock.bit}</strong>｜${b.release}</div>
        </button>
      `).join('');
    } else if (state.catalogTab === 'ratchets') {
      grid.innerHTML = RATCHETS.map(r => `
        <button class="part-card" data-action="catalog-pick-ratchet" data-id="${r.id}">
          <div class="part-card-top">
            <div class="part-img-frame"><img src="${r.img}" alt="${r.name}" loading="lazy"/></div>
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
      grid.innerHTML = BITS.map(b => `
        <button class="part-card" data-action="catalog-pick-bit" data-id="${b.id}">
          <div class="part-card-top">
            <div class="part-img-frame"><img src="${b.img}" alt="${b.name}" loading="lazy"/></div>
            <div class="part-meta">
              <div class="part-meta-top">
                <span class="part-code">${b.teeth}齒</span>
                <span class="badge ${b.thickCollar ? 'badge-splus' : 'badge-a'}">${b.thickCollar ? '粗軸防爆' : '細軸靈活'}</span>
              </div>
              <div class="part-name">${b.name}${b.aka ? ` <span class="aka-tag">${b.aka.split(' / ')[0]}</span>` : ''}</div>
              <div class="part-specs">${TYPES[b.type].icon} ${TYPES[b.type].name} • ${b.weight}g</div>
            </div>
          </div>
          <p class="part-desc">${b.desc}</p>
        </button>
      `).join('');
    }
  }

  // =========================================================================
  // ACTIONS & EVENT HANDLERS
  // =========================================================================

  function switchTab(tab) {
    state.activeTab = tab;
    ['builder', 'deck', 'meta'].forEach(t => {
      document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tab);
      document.getElementById(`tab-${t}`).classList.toggle('active', t === tab);
    });
    if (tab === 'builder') renderBuilder();
    if (tab === 'deck') renderDeckView();
    if (tab === 'meta') renderMetaView();
  }

  function selectBlade(bladeId, autoRec = true) {
    const blade = getBlade(bladeId);
    state.selectedBladeId = blade.id;
    if (state.selectedType !== 'all') state.selectedType = blade.type;
    if (autoRec) {
      const bestR = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score)[0].ratchet;
      state.selectedRatchetId = bestR.id;
      const bestB = BITS.map(b => scoreBitForCombo(b, blade, bestR)).sort((a, b) => b.score - a.score)[0].bit;
      state.selectedBitId = bestB.id;
    }
    renderBuilder();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  // Search input live handler
  const searchEl = document.getElementById('blade-search');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderBuilder();
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'switch-tab') {
      switchTab(btn.dataset.tab);
    } else if (action === 'scroll-to') {
      const el = document.getElementById(btn.dataset.target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'select-type') {
      state.selectedType = btn.dataset.id;
      if (state.selectedType !== 'all') {
        const first = BLADES.find(b => b.type === state.selectedType && (state.selectedLine === 'all' || b.line === state.selectedLine));
        if (first) selectBlade(first.id, true);
        else renderBuilder();
      } else {
        renderBuilder();
      }
    } else if (action === 'filter-line') {
      state.selectedLine = btn.dataset.line;
      renderBuilder();
    } else if (action === 'select-blade') {
      selectBlade(btn.dataset.id, true);
    } else if (action === 'select-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      renderBuilder();
    } else if (action === 'select-bit') {
      state.selectedBitId = btn.dataset.id;
      renderBuilder();
    } else if (action === 'apply-best') {
      selectBlade(state.selectedBladeId, true);
      showToast(`已套用最佳推薦配置：${getBlade(state.selectedBladeId).name} ${state.selectedRatchetId} ${state.selectedBitId}`);
    } else if (action === 'apply-stock') {
      const b = getBlade(state.selectedBladeId);
      const validR = RATCHETS.some(r => r.id === b.stock.ratchet) ? b.stock.ratchet : state.selectedRatchetId;
      const validBit = BITS.some(x => x.id === b.stock.bit) ? b.stock.bit : state.selectedBitId;
      state.selectedRatchetId = validR;
      state.selectedBitId = validBit;
      renderBuilder();
      showToast(`已切換為官方原裝配置：${b.name} ${validR} ${validBit}`);
    } else if (action === 'toggle-spin') {
      state.spinPreview = !state.spinPreview;
      renderBuilder();
    } else if (action === 'copy-combo') {
      const b = getBlade(state.selectedBladeId);
      const r = getRatchet(state.selectedRatchetId);
      const bit = getBit(state.selectedBitId);
      const text = `${b.code} ${b.name} ${r.name} ${bit.id} (${b.en} ${r.name} ${bit.en})`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(`已複製配置：${text}`)).catch(() => showToast(text));
      } else {
        showToast(text);
      }
    } else if (action === 'assign-deck') {
      const idx = Number(btn.dataset.idx);
      state.deck[idx] = { blade: state.selectedBladeId, ratchet: state.selectedRatchetId, bit: state.selectedBitId };
      saveDeck();
      const labels = ['1st 先鋒', '2nd 中堅', '3rd 大將'];
      showToast(`已將「${getBlade(state.selectedBladeId).name} ${state.selectedRatchetId} ${state.selectedBitId}」放入 ${labels[idx]}`);
    } else if (action === 'apply-preset') {
      const p = DECK_PRESETS.find(x => x.id === btn.dataset.id);
      if (!p) return;
      state.deck = p.combos.map(c => ({ ...c }));
      saveDeck();
      renderDeckView();
      showToast(`已套用「${p.title}」上場陣容！`);
    } else if (action === 'auto-deck') {
      const pools = [
        BLADES.filter(b => b.type === 'attack' && (b.tier === 'S+' || b.tier === 'S')),
        BLADES.filter(b => b.type === 'stamina' && (b.tier === 'S+' || b.tier === 'A+')),
        BLADES.filter(b => (b.type === 'balance' || b.type === 'defense') && (b.tier === 'S+' || b.tier === 'S'))
      ];
      const usedR = new Set(), usedBit = new Set();
      state.deck = pools.map(pool => {
        const blade = pool[Math.floor(Math.random() * pool.length)];
        const bestR = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score).find(x => !usedR.has(x.ratchet.id)).ratchet;
        usedR.add(bestR.id);
        const bestB = BITS.map(b => scoreBitForCombo(b, blade, bestR)).sort((a, b) => b.score - a.score).find(x => !usedBit.has(x.bit.id)).bit;
        usedBit.add(bestB.id);
        return { blade: blade.id, ratchet: bestR.id, bit: bestB.id };
      });
      saveDeck();
      renderDeckView();
      showToast('已從高勝率主流機體生成全新無衝突 3on3 上場陣容！');
    } else if (action === 'fix-conflicts') {
      const usedB = new Set(), usedR = new Set(), usedBit = new Set();
      state.deck = state.deck.map(slot => {
        let bId = slot.blade;
        if (usedB.has(bId)) bId = (BLADES.find(b => !usedB.has(b.id)) || BLADES[0]).id;
        usedB.add(bId);
        const blade = getBlade(bId);

        let rId = slot.ratchet;
        if (usedR.has(rId)) {
          rId = RATCHETS.map(r => scoreRatchetForBlade(r, blade)).sort((a, b) => b.score - a.score).find(x => !usedR.has(x.ratchet.id)).ratchet.id;
        }
        usedR.add(rId);
        const ratchet = getRatchet(rId);

        let bitId = slot.bit;
        if (usedBit.has(bitId)) {
          bitId = BITS.map(b => scoreBitForCombo(b, blade, ratchet)).sort((a, b) => b.score - a.score).find(x => !usedBit.has(x.bit.id)).bit.id;
        }
        usedBit.add(bitId);
        return { blade: bId, ratchet: rId, bit: bitId };
      });
      saveDeck();
      renderDeckView();
      showToast('已自動替換重複零件並保留最高契合度！');
    } else if (action === 'edit-slot') {
      const idx = Number(btn.dataset.idx);
      const slot = state.deck[idx];
      const blade = getBlade(slot.blade);
      state.selectedType = blade.type;
      state.selectedBladeId = slot.blade;
      state.selectedRatchetId = slot.ratchet;
      state.selectedBitId = slot.bit;
      switchTab('builder');
      showToast(`已載入第 ${idx + 1} 順位配置進行微調`);
    } else if (action === 'swap-slot') {
      const a = Number(btn.dataset.a), b = Number(btn.dataset.b);
      [state.deck[a], state.deck[b]] = [state.deck[b], state.deck[a]];
      saveDeck();
      renderDeckView();
    } else if (action === 'load-meta') {
      const blade = getBlade(btn.dataset.blade);
      state.selectedType = blade.type;
      state.selectedBladeId = btn.dataset.blade;
      state.selectedRatchetId = btn.dataset.ratchet;
      state.selectedBitId = btn.dataset.bit;
      switchTab('builder');
      showToast(`已載入主流配置：${blade.name} ${btn.dataset.ratchet} ${btn.dataset.bit}`);
    } else if (action === 'switch-catalog') {
      state.catalogTab = btn.dataset.cat;
      renderFullCatalog();
    } else if (action === 'catalog-pick-blade') {
      const b = getBlade(btn.dataset.id);
      state.selectedType = b.type;
      selectBlade(b.id, true);
      switchTab('builder');
      showToast(`已從圖鑑載入戰刃：${b.name}`);
    } else if (action === 'catalog-pick-ratchet') {
      state.selectedRatchetId = btn.dataset.id;
      switchTab('builder');
      showToast(`已套用固鎖：${btn.dataset.id}`);
    } else if (action === 'catalog-pick-bit') {
      state.selectedBitId = btn.dataset.id;
      switchTab('builder');
      showToast(`已套用軸心：${getBit(btn.dataset.id).name}`);
    }
  });

  // Init
  switchTab('builder');
})();
