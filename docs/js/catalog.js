/* Cinderfolio — Complete 18-App Native Apple Studio Catalog */
(function () {
  const APPS = [
    // Logic & Craft
    {
      id: 'leanquest',
      category: 'craft',
      monogram: '⊢',
      color: '#264653',
      nameEn: 'Lean4Quest',
      nameZh: 'Lean4Quest · 证明工坊',
      tagEn: 'iOS · iPadOS · macOS',
      tagZh: 'iOS · iPadOS · macOS',
      descEn:
        'Interactive Lean 4 theorem-proving workshop with live Goal/Infoview state, mobile math keyboard, and 16 hands-on lessons.',
      descZh:
        '原生苹果多平台 Lean 4 定理证明学习工坊，内置实时 Goal/Infoview 推演面板、数学符号键盘与 16 节闯关课程。',
      statusType: 'ready',
      statusEn: 'Next in Queue',
      statusZh: '即将送审 (#2)',
      demoHref: './play/leanquest/',
      demoLabelEn: 'Try Web Sandbox',
      demoLabelZh: '网页试玩',
      siteHref: 'https://cindywu798.github.io/leanquest-site/',
      siteLabelEn: 'Support',
      siteLabelZh: '支持页',
    },
    {
      id: 'chesscraft',
      category: 'craft',
      monogram: '♞',
      color: '#8c5a2b',
      nameEn: 'ChessCraft',
      nameZh: 'ChessCraft · 暖木棋院',
      tagEn: 'iPad & iPhone · Full FIDE',
      tagZh: 'iPad & iPhone · 完整规则',
      descEn:
        'Warm wooden chess academy built for iPad split-view coaching desks, custom vector Staunton pieces, tactics & AI play.',
      descZh:
        '专为 iPad 分屏教练台与 iPhone 打造的暖木质国际象棋学院，内置自定义矢量棋子、经典战术题库与 AI 对弈。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
      demoHref: './play/chesscraft/',
      demoLabelEn: 'Daily Tactics',
      demoLabelZh: '每日残局',
    },
    {
      id: 'lambdapath',
      category: 'craft',
      monogram: 'λ',
      color: '#3d405b',
      nameEn: 'LambdaPath',
      nameZh: 'LambdaPath · 函数式之路',
      tagEn: 'iOS & iPadOS · Offline Mini-GHCi',
      tagZh: 'iOS & iPadOS · 离线求值器',
      descEn:
        'Master Haskell on iOS with an offline Mini-GHCi evaluator, visual mental-model diagrams, and interactive type exercises.',
      descZh:
        '在 iOS 上系统掌握 Haskell，内置离线 Mini-GHCi 求值器、可视化心智模型图解与交互式类型系统练习。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'codeplanet',
      category: 'craft',
      monogram: '{ }',
      color: '#2a6f97',
      nameEn: 'CodePlanet',
      nameZh: 'CodePlanet · 编程星球',
      tagEn: 'Grades 1–6 · CSTA K–5 & AI',
      tagZh: '小学 1–6 年级 · 编程与 AI',
      descEn:
        'Visual coding and AI literacy adventure for elementary learners, completely offline and aligned with CSTA K–5 standards.',
      descZh:
        '面向小学 1–6 年级的游戏化编程与 AI 素养探险，对接 CSTA K–5 标准，纯离线无广告。',
      statusType: 'ready',
      statusEn: 'Release Ready',
      statusZh: '已就绪待排期',
    },

    // Puzzles & Escape Rooms
    {
      id: 'meadowmatch',
      category: 'puzzles',
      monogram: '✿',
      color: '#2d5a43',
      nameEn: 'Meadow Match',
      nameZh: '牧场消消乐 · Meadow Match',
      tagEn: 'iPhone · 100% Solvable',
      tagZh: 'iPhone · 100% 可解牌局',
      descEn:
        'Cozy tile-matching puzzle powered by a constructive forward-play solver guaranteeing every campaign & daily board is solvable.',
      descZh:
        '治愈系多层叠牌消除游戏，采用前向构造求解算法确保全部 40 个战役关卡与全球每日挑战 100% 可无道具通关。',
      statusType: 'review',
      statusEn: 'In App Store Review',
      statusZh: 'App Store 审核中 (#1)',
      siteHref: 'https://cindywu798.github.io/meadow-match-site/',
      siteLabelEn: 'App Page',
      siteLabelZh: '产品页',
    },
    {
      id: 'realescape',
      category: 'puzzles',
      monogram: '🗝',
      color: '#6b3e26',
      nameEn: 'RealEscape',
      nameZh: 'RealEscape · 写实密室',
      tagEn: 'iPad & iPhone · Photorealistic',
      tagZh: 'iPad & iPhone · 实景摄影风',
      descEn:
        'Photorealistic click-to-zoom escape rooms with escalating deduction layers, manual toolbox combining, and 2-step physical locks.',
      descZh:
        '电影级写实摄影风点击缩放密室逃脱，包含手动工具栏组合、两段式物理开锁与层层递进的硬核逻辑谜题。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
      demoHref: 'https://cindywu798.github.io/ChronoVault/realistic-demo/',
      demoLabelEn: 'Play Web Rooms',
      demoLabelZh: '在线试玩',
      externalDemo: true,
    },
    {
      id: 'chronovault',
      category: 'puzzles',
      monogram: '⚙',
      color: '#7c5329',
      nameEn: 'ChronoVault',
      nameZh: 'ChronoVault · 钟表师密室',
      tagEn: 'iPad Landscape · 100 Vaults',
      tagZh: 'iPad 横屏 · 100 间密室',
      descEn:
        'Victorian clockwork & naturalist study escape adventure with PencilKit notebook sketching and 100 Vaults Rush mode.',
      descZh:
        '维多利亚复古钟表机械与博物学密室解谜，支持 Apple Pencil 手写笔记与 100 关极限越狱模式。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
      demoHref: 'https://cindywu798.github.io/ChronoVault/play.html',
      demoLabelEn: 'Play Study Demo',
      demoLabelZh: '在线试玩',
      externalDemo: true,
    },
    {
      id: 'treehouse',
      category: 'puzzles',
      monogram: '☀',
      color: '#c46d2d',
      nameEn: 'SunnyRoom Escape',
      nameZh: 'SunnyRoom · 阳光树屋密室',
      tagEn: 'Ages 6–12 · 30 Unique 3D Rooms',
      tagZh: '6–12 岁 · 30 间 3D 阳光房间',
      descEn:
        'Warm sunlit 3D escape rooms crafted for kids: 9 story rooms + 100 Rooms Rush mode across 13 tactile STEM puzzle mechanics.',
      descZh:
        '专为儿童打造的温暖 3D 室内探索密室：9 间故事房 + 100 关闯关模式，融合 13 种动手解谜与涂鸦画板。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'zenbolts',
      category: 'puzzles',
      monogram: '◎',
      color: '#9c4a2e',
      nameEn: 'ZenBolts',
      nameZh: 'ZenBolts · 桧木禅螺',
      tagEn: 'iPhone & iPad · SpriteKit Physics',
      tagZh: 'iPhone & iPad · 真实物理引擎',
      descEn:
        'Japanese Hinoki wood & Urushi lacquer rigid-body screw puzzle with 54 handcrafted levels and a synchronized UTC Daily Zen.',
      descZh:
        '日式桧木与漆器质感 2D 刚体物理拧螺丝解谜，54 关手工精调关卡 + 全球同步每日禅局。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },

    // Mindful Craft & Daily Tools
    {
      id: 'brewcraft',
      category: 'mindful',
      monogram: '☕',
      color: '#6f422b',
      nameEn: 'BrewCraft',
      nameZh: 'BrewCraft · 手冲萃取志',
      tagEn: 'iPhone · Extraction Physics',
      tagZh: 'iPhone · 咖啡萃取物理模拟',
      descEn:
        'Specialty coffee mastery from seed to cup with a deterministic Extraction Yield & TDS physics simulator and interactive brew lab.',
      descZh:
        '精品手冲咖啡互动实验室，内置确定性萃取率（EY%）与浓度（TDS%）物理引擎、风味雷达与冲煮引导。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
      demoHref: './tools/brewcraft/',
      demoLabelEn: 'Extraction Lab',
      demoLabelZh: '萃取实验室',
    },
    {
      id: 'pulseblock',
      category: 'mindful',
      monogram: '◷',
      color: '#c84b31',
      nameEn: 'PulseBlock',
      nameZh: '慢屿专注 · PulseBlock',
      tagEn: 'iPhone · Tactile Focus Timer',
      tagZh: 'iPhone · 反焦虑视觉专注仪',
      descEn:
        'Anti-anxiety ADHD visual time-blocking, Braun-inspired rotary focus dial, and vintage thermal-receipt daily review.',
      descZh:
        '反焦虑视觉时间积木与博朗风拟物旋钮专注仪，每天结束自动打印一张复古热敏纸今日复盘小票。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'bodycraft',
      category: 'mindful',
      monogram: '▲',
      color: '#344e41',
      nameEn: 'BodyCraft',
      nameZh: '徒手进化树 · BodyCraft',
      tagEn: 'iPhone · 30 Calisthenics Skills',
      tagZh: 'iPhone · RPG 徒手技能树',
      descEn:
        'RPG skill-tree calisthenics trainer spanning 5 trees × 6 tiers from Wall Push-Up to One-Arm Push-Up and Freestanding Handstand.',
      descZh:
        'RPG 技能树式徒手健身应用，覆盖推/拉/核心/下肢/倒立 5 大系 30 阶解锁动作与实时节拍器。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'echotape',
      category: 'mindful',
      monogram: '◉',
      color: '#8b3a3a',
      nameEn: 'EchoTape',
      nameZh: '回声磁带 · EchoTape',
      tagEn: 'iPhone · 100% On-Device Audio',
      tagZh: 'iPhone · 纯本地语音日记',
      descEn:
        'Turn 30–60s spoken reflections into tactile vintage cassette tapes, monthly mood spectrums, and 35mm film cards — 100% offline.',
      descZh:
        '把 30–60 秒的语音随想变成拟物复古磁带、月度情绪光谱与 35mm 胶片卡片，零云端、零账号。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'walletpulse',
      category: 'mindful',
      monogram: '◈',
      color: '#1f4e5f',
      nameEn: 'WalletPulse',
      nameZh: '钱包脉搏 · WalletPulse',
      tagEn: 'iPhone · Dual USD / CNY',
      tagZh: 'iPhone · 零云端极简记账',
      descEn:
        'Privacy-first personal finance, subscription radar, and smart budgets with dual USD/CNY tracking and 0 KB uploaded to servers.',
      descZh:
        '隐私优先的个人财务、订阅雷达与智能预算应用，原生双语与双币种支持，数据 100% 留存本机。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },

    // Learning Islands Suite (Grades 1–6)
    {
      id: 'mathisland',
      category: 'islands',
      monogram: '∑',
      color: '#2c6e49',
      nameEn: 'MathIsland',
      nameZh: '数趣岛 · 小学数学大冒险',
      tagEn: 'Grades 1–6 · iPhone & iPad',
      tagZh: '小学 1–6 年级 · 数学岛屿',
      descEn:
        'Gamified elementary math archipelago turning arithmetic, geometry, and word problems into tactile island quests.',
      descZh:
        '对接新课标的小学 1–6 年级游戏化数学大冒险，把数感、几何与逻辑思维拆解为趣味海岛闯关。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'sciisland',
      category: 'islands',
      monogram: '⚗',
      color: '#2b6cb0',
      nameEn: 'SciIsland',
      nameZh: '奇科岛 · 科学虚拟实验室',
      tagEn: 'Grades 1–6 · NGSS & Bilingual',
      tagZh: '小学 1–6 年级 · 中英双语',
      descEn:
        'Bilingual interactive science adventure and virtual lab aligned with both US NGSS and China primary science standards.',
      descZh:
        '中英双语小学科学探险与虚拟互动实验室，兼顾美国 NGSS 与国内小学科学课程标准。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'wordisland',
      category: 'islands',
      monogram: 'Aa',
      color: '#b76e22',
      nameEn: 'WordIsland',
      nameZh: '语趣岛 · 英语拼读大冒险',
      tagEn: 'Grades 1–6 · 72 Levels · Phonics',
      tagZh: '小学 1–6 年级 · 72 关自然拼读',
      descEn:
        '24 units and 72 island levels covering phonics, everyday dialogues, and 192 core words with native speech practice.',
      descZh:
        '24 单元 72 关海岛英语闯关，覆盖自然拼读 Phonics、情景对话与 192 个核心拼读词库。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
    {
      id: 'yuwenisland',
      category: 'islands',
      monogram: '墨',
      color: '#7f3f3a',
      nameEn: 'YuwenIsland',
      nameZh: '文墨岛 · 语文国风大冒险',
      tagEn: 'Grades 1–6 · 72 Cultural Levels',
      tagZh: '小学 1–6 年级 · 72 关国风语文',
      descEn:
        'Ink-wash Chinese literacy adventure across 24 units covering pinyin, character etymology, idioms, and classic poetry.',
      descZh:
        '清新国风小学语文海岛冒险，涵盖拼音声调、象形字源、形声偏旁与必背古诗的 72 关趣味挑战。',
      statusType: 'beta',
      statusEn: 'TestFlight',
      statusZh: 'TestFlight 测试中',
    },
  ];

  let activeFilter = 'all';

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    const lang = window.Cinderfolio ? window.Cinderfolio.getLang() : 'en';

    const filtered =
      activeFilter === 'all'
        ? APPS
        : APPS.filter((app) => app.category === activeFilter);

    grid.innerHTML = filtered
      .map((app) => {
        const name = lang === 'zh' ? app.nameZh : app.nameEn;
        const tag = lang === 'zh' ? app.tagZh : app.tagEn;
        const desc = lang === 'zh' ? app.descZh : app.descEn;
        const statusText = lang === 'zh' ? app.statusZh : app.statusEn;
        const statusCls =
          app.statusType === 'review'
            ? 'status-review'
            : app.statusType === 'ready'
            ? 'status-ready'
            : 'status-beta';

        const links = [];
        if (app.demoHref) {
          const demoLabel = lang === 'zh' ? app.demoLabelZh : app.demoLabelEn;
          const target = app.externalDemo ? ' target="_blank" rel="noopener"' : '';
          links.push(
            `<a class="text-link" href="${app.demoHref}"${target}>${demoLabel} →</a>`
          );
        }
        if (app.siteHref) {
          const siteLabel = lang === 'zh' ? app.siteLabelZh : app.siteLabelEn;
          links.push(
            `<a class="text-link" style="color:var(--ink-secondary)" href="${app.siteHref}" target="_blank" rel="noopener">${siteLabel}</a>`
          );
        }

        return `
          <article class="app-card" data-category="${app.category}">
            <div class="app-card-head">
              <div class="app-monogram" style="background:${app.color}" aria-hidden="true">${app.monogram}</div>
              <div class="app-title-wrap">
                <h3 class="app-title">${name}</h3>
                <p class="app-sub">${tag}</p>
              </div>
            </div>
            <p class="app-desc">${desc}</p>
            <div class="app-meta">
              <span class="status-chip ${statusCls}">${statusText}</span>
              <div class="app-links">${links.join('')}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
        renderCatalog();
      });
    });

    renderCatalog();
    if (window.Cinderfolio) {
      window.Cinderfolio.onLangChange(renderCatalog);
    }
  });
})();
