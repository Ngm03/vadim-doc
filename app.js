(() => {
  'use strict';

  // Единая конфигурация продуктов и цен (легко обновляется заказчиком)
  const PAYMENT_CONFIG = {
    supportTelegram: 'https://t.me/poderzka_03',
    supportEmail: 'vadim_doc_r@mail.ru',
    kaspiUrl: 'https://pay.kaspi.kz/pay/6ufduorv',
    prodamusPlaceholder: ''
  };

  const PRODUCTS = {
    kit: {
      id: 'kit',
      name: 'Аптечка первой помощи',
      shortName: 'Аптечка',
      category: 'Подготовиться заранее',
      tag: 'Чек-лист и руководство',
      offer: 'Не десятки лекарств на всякий случай, а необходимые средства с понятным назначением.',
      result: 'Вы понимаете, что необходимо иметь дома, для чего нужны эти средства и каких ненужных покупок можно избежать.',
      format: 'Электронный гайд (PDF для телефона)',
      access: 'Доступ навсегда',
      priceRUB: 1090,
      priceKZT: 4090,
      ctaLabel: 'Получить аптечку',
      secondaryLabel: 'Посмотреть содержание',
      image: 'assets/images/аптечка.jpg',
      imageAlt: 'Аптечка «Стоп Простуда»',
      prodamusUrl: 'https://proeducation.kz/b5aPN6/',
      kaspiUrl: 'https://pay.kaspi.kz/pay/6ufduorv',
      items: [
        'Комплектация домашней аптечки',
        'Необходимые средства при ОРВИ и гриппе',
        'Назначение лекарственных препаратов',
        'Возрастные ограничения (от 0 до 18 лет)',
        'Особенности применения и хранения',
        'Распространённые ошибки при выборе лекарств'
      ],
      modalDetails: [
        { title: 'Раздел 1. Базовый состав аптечки', text: 'Только необходимые препараты и вспомогательные средства без дублирующих средств с недоказанной эффективностью.' },
        { title: 'Раздел 2. Назначение и возрастные рамки', text: 'Когда уместно конкретное средство, на что смотреть в составе и с какого возраста оно применяется.' },
        { title: 'Раздел 3. Разбор ошибок в аптеке', text: 'Почему не стоит покупать «противовирусные на всякий случай» и комбинированные порошки для детей.' }
      ]
    },
    guide: {
      id: 'guide',
      name: 'Гайд «ОРВИ и грипп — пошаговый план действий»',
      shortName: 'Гайд «ОРВИ и грипп»',
      category: 'Когда ребёнок уже заболел',
      tag: 'Пошаговый алгоритм',
      offer: 'Откройте нужный симптом и найдите понятный ориентир для следующего действия.',
      result: 'Вместо хаотичного поиска информации в интернете у вас есть понятная последовательность действий.',
      format: 'Интерактивный PDF-гайд с оглавлением',
      access: 'Доступ навсегда',
      priceRUB: 1590,
      priceKZT: 5990,
      ctaLabel: 'Получить пошаговый план',
      secondaryLabel: 'Посмотреть содержание',
      image: 'assets/images/гайд.jpg',
      imageAlt: 'Гайд ОРВИ и грипп — пошаговый план',
      prodamusUrl: 'https://proeducation.kz/ckaPNS/',
      kaspiUrl: 'https://pay.kaspi.kz/pay/6ufduorv',
      items: [
        'Первые действия при ОРВИ и гриппе',
        'Алгоритмы при высокой температуре',
        'Разные проявления кашля и ночной кашель',
        'Помощь при насморке и заложенности носа',
        'Ингаляции и правила использования небулайзера',
        'Красные флаги и распространённые ошибки'
      ],
      modalDetails: [
        { title: 'Температура и лихорадка', text: 'На что ориентироваться кроме цифр на градуснике, как правильно охлаждать и когда обращаться к врачу.' },
        { title: 'Кашель, насморк и небулайзер', text: 'Что действительно облегчает состояние дома, а какие процедуры могут навредить ребёнку.' },
        { title: 'Красные флаги', text: 'Чёткий перечень симптомов, при которых домашнее наблюдение нужно прекратить и вызвать скорую или врача.' }
      ]
    },
    combo: {
      id: 'combo',
      name: 'КОМБО: Аптечка + Пошаговый план',
      shortName: 'КОМБО',
      category: 'Комплексное решение',
      tag: 'Два продукта со скидкой',
      isCombo: true,
      offer: 'Подготовьте всё необходимое заранее и знайте, на что ориентироваться с первых симптомов заболевания.',
      result: 'Не просто аптечка или отдельный гайд, а единая система подготовки и действий при заболевании.',
      format: '2 электронных материала (PDF для телефона)',
      access: 'Доступ навсегда + обновления',
      priceRUB: 1990,
      oldPriceRUB: 2680,
      priceKZT: 7390,
      oldPriceKZT: 10080,
      ctaLabel: 'Получить КОМБО',
      secondaryLabel: 'Что входит в комплект',
      image: 'assets/images/комбо.jpg',
      imageAlt: 'КОМБО: Аптечка + ОРВИ под контролем',
      prodamusUrl: 'https://proeducation.kz/cpaPNX/',
      kaspiUrl: 'https://pay.kaspi.kz/pay/6ufduorv',
      items: [
        'Аптечка первой помощи (полная версия)',
        'Гайд «ОРВИ и грипп — пошаговый план действий»',
        'Понятная комплектация домашней аптечки',
        'Готовые алгоритмы по всем симптомам',
        'Тревожные признаки и красные флаги',
        'Два взаимодополняющих продукта в одном комплекте'
      ],
      modalDetails: [
        { title: 'Продукт 1: Аптечка первой помощи', text: 'Готовый список средств для дома, назначение препаратов, возрастные ограничения и защита от лишних трат.' },
        { title: 'Продукт 2: Гайд «ОРВИ и грипп»', text: 'Пошаговые алгоритмы по температуре, кашлю, насморку, ингаляциям и признакам ухудшения.' },
        { title: 'Почему КОМБО удобнее', text: 'Вы закрываете оба сценария сразу — подготовку до болезни и спокойные действия в момент появления симптомов.' }
      ]
    },
    course: {
      id: 'course',
      name: 'Курс «Простуда под контролем»',
      shortName: 'Курс',
      category: 'Системное обучение',
      tag: '5 блоков · видео + статьи',
      offer: 'Полная система: от первых симптомов ОРВИ до профилактики осложнений.',
      result: 'Вы знаете что делать в первые 24 часа болезни, как лечить симптомы, как не допустить осложнений и когда срочно нужен врач.',
      format: '5 блоков · видео, статьи, чек-листы',
      access: 'Доступ навсегда',
      priceRUB: 5290,
      priceKZT: 19990,
      ctaLabel: 'Начать обучение',
      secondaryLabel: 'Посмотреть программу',
      image: 'assets/images/курс.jpg',
      imageAlt: 'Курс «Простуда под контролем»',
      prodamusUrl: 'https://proeducation.kz/itaPRd/',
      kaspiUrl: 'https://pay.kaspi.kz/pay/6ufduorv',
      items: [
        'Блок 1. ОРВИ и грипп: первые 24 часа болезни, пошаговый план',
        'Блок 1. Разбор домашней аптечки — вся правда про противовирусные',
        'Блок 2. Лечение симптомов: кашель, насморк, температура, боль в горле и ухе',
        'Блок 3. Осложнения: как не допустить ларингит, отит, тонзиллит — чёткие алгоритмы',
        'Блок 4. Рвота, диарея, регидратация. Корь, ветрянка — как распознать и действовать',
        'Блок 5. Профилактика + файл «Красные флаги» — когда срочно к врачу'
      ],
      modalDetails: [
        { title: 'Блок 1. ОРВИ — основа и действия', text: 'Грипп vs Простуда: как отличить и не пропустить опасное. Первые 24 часа болезни: пошаговый план. Разбор домашней аптечки: что выбросить, а что реально работает (список из 10 препаратов). Вся правда про иммуномодуляторы и противовирусные.' },
        { title: 'Блок 2. Лечение симптомов (самое важное)', text: 'Кашель: сухой, влажный, лающий — когда норма, а когда бить тревогу. Насморк: как правильно чистить нос и почему «зелёные сопли» — не страшно. Температура: когда и чем сбивать, «белая» и «розовая» лихорадка. Боль в горле и ухе.' },
        { title: 'Блок 3–5. Осложнения, экстренные ситуации и профилактика', text: 'Как не допустить ларингит, отит, тонзиллит — чёткие алгоритмы. Рвота, диарея, регидратация. Корь и ветрянка — как распознать и действовать дома. Профилактика: работающие методы. Бонус: файл «Красные флаги» — симптомы, когда нужно срочно к врачу.' }
      ]
    }
  };

  const SVG = {
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    zoom: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    prev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
  };

  let state = {
    currency: 'RUB',
    selectedSelectorProduct: 'guide',
    demoTab: 'kit',
    kitPage: 0,
    guideSection: 'temp',
    guidePage: 0,
    reviewFilter: 'all',
    checkoutProduct: 'combo',
    checkoutRegion: 'RU',
    videoPlaying: false,
    videoTime: 0,
    videoTimer: null
  };

  // Аналитика и сохранение UTM (ТЗ раздел 10)
  function captureUTM() {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => {
        if (params.get(k)) utm[k] = params.get(k);
      });
      if (Object.keys(utm).length) {
        sessionStorage.setItem('vadimdoc_utm', JSON.stringify(utm));
      }
    } catch (_) {}
  }

  function trackEvent(name, detail = {}) {
    try {
      const payload = {
        event: name,
        currency: state.currency,
        ...detail
      };
      if (typeof window.gtag === 'function') window.gtag('event', name, payload);
      if (typeof window.fbq === 'function') window.fbq('trackCustom', name, payload);
      if (typeof window.ym === 'function' && window.YM_COUNTER_ID) {
        window.ym(window.YM_COUNTER_ID, 'reachGoal', name, payload);
      }
      window.dispatchEvent(new CustomEvent('vadimdoc:analytics', { detail: payload }));
    } catch (_) {}
  }

  function formatMoney(amount, currency = state.currency) {
    const formatted = Number(amount).toLocaleString('ru-RU');
    return currency === 'KZT' ? `${formatted} ₸` : `${formatted} ₽`;
  }

  function getPrice(product, currency = state.currency) {
    return currency === 'KZT' ? product.priceKZT : product.priceRUB;
  }

  function getOldPrice(product, currency = state.currency) {
    if (!product.oldPriceRUB) return null;
    return currency === 'KZT' ? product.oldPriceKZT : product.oldPriceRUB;
  }

  // Валюта
  function setCurrency(currency) {
    state.currency = currency;
    state.checkoutRegion = currency === 'KZT' ? 'KZ' : 'RU';
    document.querySelectorAll('.curr-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.currency === currency);
    });
    renderSelectorResult();
    renderProducts();
    renderComparisonTable();
  }

  // Блок 3: Интерактивный подбор
  function renderSelectorResult() {
    const container = document.getElementById('selectorResult');
    if (!container) return;
    const p = PRODUCTS[state.selectedSelectorProduct];
    const nowPrice = `${formatMoney(p.priceRUB, 'RUB')} / ${formatMoney(p.priceKZT, 'KZT')}`;
    const oldPrice = p.oldPriceRUB ? `${formatMoney(p.oldPriceRUB, 'RUB')} / ${formatMoney(p.oldPriceKZT, 'KZT')}` : null;

    container.innerHTML = `
      <div class="result-top">
        ${p.image
          ? `<div class="result-cover ${p.isCombo ? 'is-combo' : ''}" style="overflow:hidden;padding:0;">
               <img src="${p.image}" alt="${p.imageAlt || p.shortName}" style="width:100%;height:100%;object-fit:contain;display:block;">
             </div>`
          : `<div class="result-cover ${p.isCombo ? 'is-combo' : ''}">
               <span class="result-cover-brand">VADIM DOC</span>
               <span class="result-cover-name">${p.shortName}</span>
             </div>`
        }
        <div class="result-meta">
          <span class="result-tag ${p.isCombo ? 'is-gold' : ''}">${p.category}</span>
          <h3>${p.name}</h3>
        </div>
      </div>
      <p class="result-desc">${p.result}</p>
      <div class="result-price-row">
        <span class="result-price">${nowPrice}</span>
        ${oldPrice ? `<span class="result-price-old">${oldPrice}</span>` : ''}
      </div>
      <div class="result-actions">
        <button type="button" class="btn ${p.isCombo ? 'btn-gold' : 'btn-primary'}" data-buy="${p.id}">Получить доступ</button>
        <button type="button" class="btn btn-secondary" data-details="${p.id}">Подробнее</button>
      </div>
    `;
  }

  // Блок 6: Демонстрация продуктов изнутри
  const KIT_PAGES = [
    {
      kicker: 'Страница 1 из 3 · Базовый состав',
      title: 'Что должно быть в детской аптечке заранее',
      rows: [
        { head: 'Жаропонижающие по весу (2 действующих вещества)', body: 'Парацетамол и ибупрофен в возрастной форме (суспензия или свечи) с мерным шприцем.' },
        { head: 'Раствор для промывания носа и пероральной регидратации', body: 'Изотонический солевой раствор для носа и пакеты солевого раствора для отпаивания при температуре.' },
        { head: 'Термометр и термометр-гигрометр в комнату', body: 'Контроль температуры тела и влажности воздуха 45–60% в детской.' }
      ]
    },
    {
      kicker: 'Страница 2 из 3 · Назначение и возраст',
      title: 'Возрастные ограничения и форма выпуска',
      rows: [
        { head: 'Дети до 3 месяцев', body: 'Любое повышение температуры выше 38,0 °C требует очного осмотра врача без отсрочек.' },
        { head: 'Выбор дозировки строго по весу ребёнка', body: 'В гайде приведена наглядная памятка, почему ориентир на возраст на коробке часто даёт ошибку.' },
        { head: 'Средства при заложенности носа', body: 'Чёткие возрастные рамки и максимальная длительность курса без привыкания.' }
      ]
    },
    {
      kicker: 'Страница 3 из 3 · Частые ошибки',
      title: 'На что не стоит тратить бюджет в аптеке',
      rows: [
        { head: 'Препараты «для поднятия иммунитета»', body: 'Разбор средств без доказанной эффективности, которые перегружают семейный бюджет.' },
        { head: 'Сиропы от кашля детям раннего возраста', body: 'Почему муколитики могут усиливать кашель и затруднять откашливание у малышей.' },
        { head: 'Спиртовые и уксусные обтирания', body: 'Почему метод опасен интоксикацией и спазмом сосудов кожи.' }
      ]
    }
  ];

  const GUIDE_SECTIONS = {
    temp: {
      label: 'Температура',
      pages: [
        {
          kicker: 'Раздел 1 · Алгоритм при лихорадке',
          title: 'Когда снижать температуру и что делать дальше',
          rows: [
            { head: 'Шаг 1. Оцените самочувствие, а не только цифру', body: 'Если ребёнок активен и пьёт воду, главная задача — прохладный воздух и питьё.' },
            { head: 'Шаг 2. При выраженном дискомфорте — препарат по весу', body: 'Ориентируйтесь на массу тела. Оценивайте эффект через 40–60 минут.' },
            { head: 'Шаг 3. Если ноги и руки холодные («белая» лихорадка)', body: 'Не кутайте в три одеяла, согрейте стопы и ладони мягким теплом и контролируйте состояние.' }
          ]
        },
        {
          kicker: 'Раздел 1 · Частые ситуации',
          title: 'Температура поднялась снова через 4 часа',
          rows: [
            { head: 'Это частый сценарий первых 2–3 суток ОРВИ', body: 'Жаропонижающее не лечит вирус, а временно улучшает самочувствие на 4–6 часов.' },
            { head: 'Соблюдайте интервал и суточный лимит', body: 'Не превышайте максимальную суточную дозу одного вещества.' }
          ]
        }
      ]
    },
    cough: {
      label: 'Кашель',
      pages: [
        {
          kicker: 'Раздел 2 · Ориентиры при кашле',
          title: 'Почему ребёнок кашляет и когда нужен осмотр',
          rows: [
            { head: 'Влажный кашель при насморке', body: 'Часто связан со стеканием слизи по задней стенке глотки, особенно в положении лёжа.' },
            { head: 'Помощь перед сном', body: 'Проветрите комнату (18–20 °C), увлажните воздух и приподнимите изголовье.' },
            { head: 'Когда срочно к врачу', body: 'Лающий кашель с осиплостью, свистящий вдох или втяжение межрёберных промежутков.' }
          ]
        }
      ]
    },
    nose: {
      label: 'Насморк',
      pages: [
        {
          kicker: 'Раздел 3 · Носовое дыхание',
          title: 'Уход за носом без лишних капель',
          rows: [
            { head: 'Промывание солевым раствором', body: 'Безопасная базовая мера для разжижения слизи и восстановления оттока.' },
            { head: 'Сосудосуживающие — строго по правилам', body: 'Только при выраженной заложенности перед сном или кормлением и не дольше допустимого курса.' }
          ]
        }
      ]
    },
    first: {
      label: 'Первые симптомы',
      pages: [
        {
          kicker: 'Раздел 4 · Первые часы болезни',
          title: 'План действий с первого дня ОРВИ',
          rows: [
            { head: 'Создайте условия для выздоровления', body: 'Прохладный влажный воздух, регулярное дробное питьё и отказ от принудительного кормления.' },
            { head: 'Ведите короткий дневник температуры', body: 'Время приёма препарата и реакция ребёнка помогут врачу на очном осмотре.' }
          ]
        }
      ]
    },
    inhale: {
      label: 'Ингаляции',
      pages: [
        {
          kicker: 'Раздел 5 · Небулайзер',
          title: 'Когда небулайзер нужен, а когда бесполезен',
          rows: [
            { head: 'При обычном насморке и боли в горле', body: 'Ингаляции небулайзером не ускоряют выздоровление при верхних катаральных симптомах.' },
            { head: 'Что запрещено заливать в небулайзер', body: 'Никаких масел, отваров трав, минеральной воды из-под крана и сиропов.' }
          ]
        }
      ]
    },
    flags: {
      label: 'Красные флаги',
      pages: [
        {
          kicker: 'Раздел 6 · Безопасность',
          title: 'Когда самостоятельное наблюдение заканчивается',
          rows: [
            { head: 'Нарушение дыхания', body: 'Частое дыхание, раздувание крыльев носа, втяжение яремной ямки или межреберий.' },
            { head: 'Выраженная вялость или отказ от питья', body: 'Ребёнок не пьёт, мало мочится (сухой подгузник > 6 часов), не реагирует на обращение.' },
            { head: 'Сыпь, не исчезающая при надавливании', body: 'Повод немедленно обратиться за экстренной медицинской помощью.' }
          ]
        }
      ]
    }
  };

  function renderSheetHTML(page) {
    return `
      <div class="page-sheet">
        <div class="page-sheet-kicker">${page.kicker}</div>
        <h4>${page.title}</h4>
        <div class="sheet-rows">
          ${page.rows.map((r) => `
            <div class="sheet-row">
              <strong>${r.head}</strong>
              <span>${r.body}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderDemoStage() {
    const stage = document.getElementById('demoStage');
    if (!stage) return;
    stopVideoPlayback();

    if (state.demoTab === 'kit') {
      const page = KIT_PAGES[state.kitPage];
      stage.innerHTML = `
        <div class="demo-split">
          <div class="demo-info">
            <h3>Аптечка первой помощи внутри смартфона</h3>
            <p>Открывается с телефона в любой момент. Внутри — чёткая таблица средств, их реальное назначение, возрастные ограничения и частые ошибки при покупке.</p>
            <ul class="demo-bullets">
              <li>${SVG.check}<span>Список без лишних препаратов «на всякий случай»</span></li>
              <li>${SVG.check}<span>Удобная разбивка по симптомам и возрасту</span></li>
              <li>${SVG.check}<span>Можно увеличить любую страницу или сохранить офлайн</span></li>
            </ul>
            <button type="button" class="btn btn-primary" data-buy="kit">Получить аптечку</button>
          </div>

          <div class="device-frame">
            <div class="device-topbar">
              <span>VADIM DOC · Аптечка первой помощи</span>
              <button type="button" class="device-zoom-btn" id="zoomKitBtn">${SVG.zoom} Увеличить</button>
            </div>
            <div class="device-body">
              ${renderSheetHTML(page)}
              <div class="pager-bar">
                <button type="button" class="pager-btn" id="kitPrevBtn" ${state.kitPage === 0 ? 'disabled' : ''}>${SVG.prev} Назад</button>
                <span class="pager-status">Страница ${state.kitPage + 1} из ${KIT_PAGES.length}</span>
                <button type="button" class="pager-btn" id="kitNextBtn" ${state.kitPage === KIT_PAGES.length - 1 ? 'disabled' : ''}>Вперёд ${SVG.next}</button>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.demoTab === 'guide') {
      const sec = GUIDE_SECTIONS[state.guideSection];
      const pageIdx = Math.min(state.guidePage, sec.pages.length - 1);
      const page = sec.pages[pageIdx];

      stage.innerHTML = `
        <div class="demo-split">
          <div class="demo-info">
            <h3>Интерактивное меню гайда «ОРВИ и грипп»</h3>
            <p>Нажмите на любой из 6 разделов справа, чтобы увидеть демонстрационный фрагмент гайда с телефона.</p>
            <ul class="demo-bullets">
              <li>${SVG.check}<span>Быстрый переход к нужному симптому за 1 касание</span></li>
              <li>${SVG.check}<span>Последовательность: что делать, чего избегать, когда к врачу</span></li>
              <li>${SVG.check}<span>Пролистывание страниц и увеличение фрагментов</span></li>
            </ul>
            <button type="button" class="btn btn-primary" data-buy="guide">Получить пошаговый план</button>
          </div>

          <div class="device-frame">
            <div class="device-topbar">
              <span>Гайд · ${sec.label}</span>
              <button type="button" class="device-zoom-btn" id="zoomGuideBtn">${SVG.zoom} Увеличить</button>
            </div>
            <div class="device-body">
              <div class="guide-menu-pills" role="tablist" aria-label="Разделы гайда">
                ${Object.entries(GUIDE_SECTIONS).map(([key, item]) => `
                  <button type="button" class="guide-pill ${state.guideSection === key ? 'is-active' : ''}" data-guide-sec="${key}">${item.label}</button>
                `).join('')}
              </div>
              ${renderSheetHTML(page)}
              <div class="pager-bar">
                <button type="button" class="pager-btn" id="guidePrevBtn" ${pageIdx === 0 ? 'disabled' : ''}>${SVG.prev} Назад</button>
                <span class="pager-status">Фрагмент ${pageIdx + 1} из ${sec.pages.length}</span>
                <button type="button" class="pager-btn" id="guideNextBtn" ${pageIdx >= sec.pages.length - 1 ? 'disabled' : ''}>Вперёд ${SVG.next}</button>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.demoTab === 'combo') {
      stage.innerHTML = `
        <div class="demo-info" style="margin-bottom: 20px;">
          <h3>КОМБО: единая система «Подготовка + Действия»</h3>
          <p>Два продукта дополняют друг друга: Аптечка отвечает за то, чтобы дома были нужные средства, а Гайд — как действовать по шагам с первых симптомов.</p>
        </div>
        <div class="combo-dual">
          <div class="device-frame">
            <div class="device-topbar">
              <span>1. Аптечка — что подготовить</span>
              <button type="button" class="device-zoom-btn" id="zoomComboKit">${SVG.zoom} Открыть</button>
            </div>
            <div class="device-body">
              ${renderSheetHTML(KIT_PAGES[0])}
            </div>
          </div>
          <div class="device-frame">
            <div class="device-topbar">
              <span>2. Гайд — как действовать</span>
              <button type="button" class="device-zoom-btn" id="zoomComboGuide">${SVG.zoom} Открыть</button>
            </div>
            <div class="device-body">
              ${renderSheetHTML(GUIDE_SECTIONS.temp.pages[0])}
            </div>
          </div>
        </div>
        <div class="section-cta-center" style="margin-top: 22px;">
          <button type="button" class="btn btn-gold btn-lg" data-buy="combo">Получить КОМБО со скидкой</button>
        </div>
      `;
    } else if (state.demoTab === 'course') {
      stage.innerHTML = `
        <div class="demo-split">
          <div class="demo-info">
            <h3>Образовательная платформа курса «Простуда под контролем»</h3>
            <p>Короткие, чёткие видеоуроки с разбором клинических ситуаций и конспектами под каждым уроком.</p>
            <ul class="demo-bullets">
              <li>${SVG.check}<span>6 структурированных модулей без воды</span></li>
              <li>${SVG.check}<span>Фрагменты из практики скорой помощи</span></li>
              <li>${SVG.check}<span>Скачиваемые памятки и схемы к урокам</span></li>
            </ul>
            <button type="button" class="btn btn-primary" data-buy="course">Начать обучение</button>
          </div>

          <div class="device-frame">
            <div class="device-topbar">
              <span>Урок 3 · Температура и лихорадка (демо 0:32)</span>
              <button type="button" class="device-zoom-btn" id="zoomCourseSample">${SVG.zoom} Конспект</button>
            </div>
            <div class="device-body">
              <div class="video-player-box">
                <div class="video-stage">
                  <img src="assets/images/course-preview.jpg" alt="Фрагмент видеоурока Вадима Нурисламова">
                  <div class="video-overlay-content">
                    <span class="video-lesson-tag">Демо-фрагмент урока · 00:32</span>
                    <button type="button" class="video-center-play" id="videoToggleCenter" aria-label="Воспроизвести или поставить на паузу">
                      <span id="videoCenterIcon">${SVG.play}</span>
                    </button>
                    <div class="video-caption-bar" id="videoCaption">
                      «Главная ошибка при температуре 39 — оценивать только цифры, забывая про общее состояние ребёнка и водный баланс...»
                    </div>
                  </div>
                </div>
                <div class="video-controls">
                  <button type="button" class="video-ctrl-btn" id="videoToggleBar" aria-label="Старт / пауза">
                    <span id="videoBarIcon">${SVG.play}</span>
                  </button>
                  <input type="range" class="video-range" id="videoScrubber" min="0" max="32" value="0" aria-label="Прогресс демонстрации">
                  <span class="video-time" id="videoTimeLabel">00:00 / 00:32</span>
                </div>
              </div>
              <div class="pager-bar" style="margin-top: 12px;">
                <span class="pager-status">Доп. материал: «Памятка по дозировке и красным флагам»</span>
                <button type="button" class="pager-btn" id="zoomCourseBtn2">Открыть пример</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  const VIDEO_CAPTIONS = [
    { at: 0, text: '«Главная ошибка при температуре 39 — оценивать только цифры, забывая про общее состояние ребёнка и водный баланс...»' },
    { at: 9, text: '«Когда ребёнок пьёт воду и температура тела снижается комфортно — мы не стремимся к цифре 36,6 любой ценой.»' },
    { at: 18, text: '«Почему спиртовые и уксусные обтирания опасны: спазм сосудов кожи и риск интоксикации через кожу и дыхательные пути.»' },
    { at: 26, text: '«А вот 5 тревожных признаков, при которых мы прекращаем домашнее наблюдение и сразу обращаемся к врачу.»' }
  ];

  function updateVideoUI() {
    const t = state.videoTime;
    const label = document.getElementById('videoTimeLabel');
    const scrubber = document.getElementById('videoScrubber');
    const caption = document.getElementById('videoCaption');
    const centerIcon = document.getElementById('videoCenterIcon');
    const barIcon = document.getElementById('videoBarIcon');
    if (label) label.textContent = `00:${String(t).padStart(2, '0')} / 00:32`;
    if (scrubber) scrubber.value = String(t);
    if (caption) {
      const current = [...VIDEO_CAPTIONS].reverse().find((c) => t >= c.at) || VIDEO_CAPTIONS[0];
      caption.textContent = current.text;
    }
    const icon = state.videoPlaying ? SVG.pause : SVG.play;
    if (centerIcon) centerIcon.innerHTML = icon;
    if (barIcon) barIcon.innerHTML = icon;
  }

  function stopVideoPlayback() {
    state.videoPlaying = false;
    if (state.videoTimer) {
      clearInterval(state.videoTimer);
      state.videoTimer = null;
    }
  }

  function toggleVideoPlayback() {
    if (state.videoPlaying) {
      stopVideoPlayback();
      updateVideoUI();
    } else {
      state.videoPlaying = true;
      trackEvent('view_product_demo', { product: 'course', action: 'video_play' });
      updateVideoUI();
      state.videoTimer = setInterval(() => {
        if (state.videoTime >= 32) {
          state.videoTime = 0;
          stopVideoPlayback();
        } else {
          state.videoTime += 1;
        }
        updateVideoUI();
      }, 1000);
    }
  }

  // Блок 10: Карточки продуктов и таблица сравнения
  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const order = ['kit', 'guide', 'combo', 'course'];
    grid.innerHTML = order.map((id) => {
      const p = PRODUCTS[id];
      const priceRUB = formatMoney(p.priceRUB, 'RUB');
      const priceKZT = formatMoney(p.priceKZT, 'KZT');
      const price = `${priceRUB} / ${priceKZT}`;
      const oldPrice = getOldPrice(p);
      const oldPriceStr = oldPrice ? `${formatMoney(p.oldPriceRUB, 'RUB')} / ${formatMoney(p.oldPriceKZT, 'KZT')}` : null;
      const savings = oldPrice ? `${formatMoney(p.oldPriceRUB - p.priceRUB, 'RUB')} / ${formatMoney(p.oldPriceKZT - p.priceKZT, 'KZT')}` : null;

      return `
        <article class="product-card ${p.isCombo ? 'is-combo' : ''}" id="product-${p.id}">
          <div class="product-card-head">
            <div class="product-cover">
              ${p.image ? `<img src="${p.image}" alt="${p.imageAlt || p.shortName}" class="product-cover-img" loading="lazy">` : `<span class="product-cover-tag">VADIM DOC</span><span class="product-cover-title">${p.shortName}</span>`}
            </div>
            <div>
              <span class="product-cat">${p.category}</span>
              <h3>${p.name}</h3>
            </div>
          </div>

          <p class="product-offer">${p.offer}</p>
          <div class="product-list-label">${p.id === 'course' ? 'Программа курса:' : p.id === 'combo' ? 'Преимущества и состав:' : 'Что внутри:'}</div>
          <ul class="product-features">
            ${p.items.map((item) => `<li>${SVG.check}<span>${item}</span></li>`).join('')}
          </ul>

          <div class="product-result-box">
            <strong>Результат:</strong> ${p.result}
          </div>

          <div class="product-meta-line">
            <span>${p.format}</span>
            <span class="product-meta-sep" aria-hidden="true">·</span>
            <span>${p.access}</span>
          </div>

          <div class="product-price-block">
            <span class="product-price-now">${price}</span>
            ${oldPriceStr ? `<span class="product-price-old">${oldPriceStr}</span>` : ''}
            ${savings ? `<span class="product-save-pill">Экономия ${savings}</span>` : ''}
          </div>

          <div class="product-actions">
            <button type="button" class="btn ${p.isCombo ? 'btn-gold' : 'btn-primary'} btn-block" data-buy="${p.id}">${p.ctaLabel}</button>
            <button type="button" class="btn btn-secondary btn-block" data-details="${p.id}">${p.secondaryLabel}</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderComparisonTable() {
    const tbody = document.getElementById('compareTableBody');
    if (!tbody) return;

    const rows = [
      { label: 'Комплектация домашней аптечки', vals: [true, false, true, true] },
      { label: 'Информация о лекарственных средствах', vals: [true, true, true, true] },
      { label: 'Готовые алгоритмы действий', vals: [false, true, true, true] },
      { label: 'Помощь по симптомам (жар, кашель, нос)', vals: [false, true, true, true] },
      { label: 'Красные флаги (когда нужен врач)', vals: [false, true, true, true] },
      { label: 'Видеоуроки', vals: [false, false, false, true] },
      { label: 'Углублённое системное обучение', vals: [false, false, false, true] },
      { label: 'Срок доступа', vals: ['Навсегда', 'Навсегда', 'Навсегда', '12 месяцев'] },
      {
        label: 'Стоимость',
        vals: [
          formatMoney(getPrice(PRODUCTS.kit)),
          formatMoney(getPrice(PRODUCTS.guide)),
          formatMoney(getPrice(PRODUCTS.combo)),
          formatMoney(getPrice(PRODUCTS.course))
        ]
      }
    ];

    tbody.innerHTML = rows.map((row) => `
      <tr>
        <td>${row.label}</td>
        ${row.vals.map((val, idx) => {
          const cls = idx === 2 ? ' class="col-combo"' : '';
          if (val === true) return `<td${cls}><span class="cell-yes">${SVG.check}</span></td>`;
          if (val === false) return `<td${cls}><span class="cell-no">—</span></td>`;
          return `<td${cls}><strong>${val}</strong></td>`;
        }).join('')}
      </tr>
    `).join('');
  }

  // Блок 11: Отзывы
  const REVIEWS = [
    {
      cat: 'combo',
      catName: 'КОМБО',
      author: 'Алия С.',
      city: 'Алматы · мама 4-летнего сына',
      text: '«Взяла КОМБО ещё осенью до начала садика. Вчера ночью поднялась 39,1 — первый раз без паники открыла гайд на телефоне, сверила что нужно из заранее собранной аптечки и спокойно дождались утра без лишних уколов и трат.»',
      source: 'Переписка в Telegram · персональные данные скрыты'
    },
    {
      cat: 'guide',
      catName: 'Гайд',
      author: 'Марина К.',
      city: 'Екатеринбург · двое детей',
      text: '«Педиатр назначил три разных сиропа и ингаляции, хотя кашель был от насморка. Открыла раздел про кашель и небулайзер в гайде — всё встало на свои места, перестали мучить ребёнка лишними процедурами.»',
      source: 'Отзыв в Instagram · персональные данные скрыты'
    },
    {
      cat: 'kit',
      catName: 'Аптечка',
      author: 'Елена Д.',
      city: 'Москва · мама дочки 1,5 года',
      text: '«Разобрала домашнюю полку по списку из аптечки — выбросила половину просроченного и ненужного, докупила только базовые средства по возрасту. Экономия на одном походе в аптеку уже перекрыла стоимость гайда.»',
      source: 'Отзыв в WhatsApp · персональные данные скрыты'
    },
    {
      cat: 'course',
      catName: 'Курс',
      author: 'Ольга Т.',
      city: 'Астана · мама троих детей',
      text: '«После курса ушёл постоянный страх пропустить осложнение. Очень ценно, что Вадим объясняет не только "сделай раз-два-три", но и почему так работает организм и где граница, когда вызываем врача.»',
      source: 'Отзыв на платформе · персональные данные скрыты'
    },
    {
      cat: 'combo',
      catName: 'КОМБО',
      author: 'Наталья П.',
      city: 'Новосибирск · сын 6 лет',
      text: '«Удобнее всего, что всё открывается прямо в телефоне за секунду. Мужу тоже переслала, теперь у нас одинаковое понимание действий, без споров и советов с форумов.»',
      source: 'Переписка в Telegram · персональные данные скрыты'
    },
    {
      cat: 'guide',
      catName: 'Гайд',
      author: 'Динара М.',
      city: 'Шымкент · мама малыша 9 месяцев',
      text: '«На четвёртый день болезни температура пошла на второй круг. По красным флагам сразу поняли, что это повод для очного осмотра врача, не стали ждать. Спасибо за чёткость без запугивания.»',
      source: 'Отзыв в WhatsApp · персональные данные скрыты'
    }
  ];

  function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    const list = state.reviewFilter === 'all'
      ? REVIEWS
      : REVIEWS.filter((r) => r.cat === state.reviewFilter);

    grid.innerHTML = list.map((r) => `
      <article class="review-card">
        <div class="review-head">
          <div>
            <div class="review-author">${r.author}</div>
            <div class="review-city">${r.city}</div>
          </div>
          <span class="review-product-tag">${r.catName}</span>
        </div>
        <div class="review-bubble">${r.text}</div>
        <div class="review-meta-foot">
          ${SVG.shield}
          <span>${r.source}</span>
        </div>
      </article>
    `).join('');
  }

  // Модальные окна
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('has-modal');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    if (![...document.querySelectorAll('.modal-backdrop')].some((m) => !m.hidden)) {
      document.body.style.overflow = '';
      document.body.classList.remove('has-modal');
    }
  }

  function openProductDetails(productId) {
    const p = PRODUCTS[productId];
    if (!p) return;
    trackEvent('view_product_details', { product: productId });

    const body = document.getElementById('detailsModalBody');
    body.innerHTML = `
      <div class="checkout-head">
        <span class="product-cat" style="margin-bottom:8px;">${p.category}</span>
        <h3 id="detailsModalTitle">${p.name}</h3>
        <p class="checkout-sub">${p.format} · ${p.access}</p>
      </div>
      <div class="sheet-rows" style="margin-bottom: 18px;">
        ${p.modalDetails.map((d) => `
          <div class="sheet-row">
            <strong>${d.title}</strong>
            <span>${d.text}</span>
          </div>
        `).join('')}
      </div>
      <div class="result-price-row">
        <span class="result-price">${formatMoney(p.priceRUB, 'RUB')} / ${formatMoney(p.priceKZT, 'KZT')}</span>
        ${p.oldPriceRUB ? `<span class="result-price-old">${formatMoney(p.oldPriceRUB, 'RUB')} / ${formatMoney(p.oldPriceKZT, 'KZT')}</span>` : ''}
      </div>
      <button type="button" class="btn ${p.isCombo ? 'btn-gold' : 'btn-primary'} btn-block btn-lg" data-buy="${p.id}">
        ${p.ctaLabel} — перейти к оплате
      </button>
    `;
    openModal('detailsModal');
  }

  function openZoomSheet(title, page) {
    const body = document.getElementById('zoomModalBody');
    body.innerHTML = `
      <div class="checkout-head">
        <h3 id="zoomModalTitle">${title}</h3>
        <p class="checkout-sub">Увеличенный фрагмент образовательного материала VADIM DOC</p>
      </div>
      ${renderSheetHTML(page)}
    `;
    openModal('zoomModal');
  }

  // Прямая страница оплаты (из голосового комментария: сразу на оплату с выбором РФ Prodamus / КЗ Kaspi)
  function openCheckout(productId) {
    closeModal('detailsModal');
    state.checkoutProduct = productId;
    if (!state.checkoutRegion) {
      state.checkoutRegion = state.currency === 'KZT' ? 'KZ' : 'RU';
    }
    trackEvent('begin_checkout', { product: productId });
    renderCheckoutModal();
    openModal('checkoutModal');
  }

  function renderCheckoutModal() {
    const p = PRODUCTS[state.checkoutProduct];
    const body = document.getElementById('checkoutModalBody');
    const isKZ = state.checkoutRegion === 'KZ';
    const curr = isKZ ? 'KZT' : 'RUB';
    const priceFormatted = formatMoney(getPrice(p, curr), curr);
    const showComboUpsell = p.id === 'kit' || p.id === 'guide';

    body.innerHTML = `
      <div class="checkout-head">
        <h3 id="checkoutModalTitle">Оформление доступа</h3>
        <p class="checkout-sub">${isKZ ? 'Оплата через Kaspi — быстро и без лишних шагов.' : 'Прямая оплата через Prodamus. Доступ придёт автоматически.'}</p>
      </div>

      <div class="checkout-order-box">
        <div class="checkout-order-row">
          <span class="checkout-product-name">${p.name}</span>
          <span class="checkout-price-main">${priceFormatted}</span>
        </div>
        <div class="checkout-access-note">${p.format} · ${p.access}</div>
      </div>

      ${showComboUpsell ? `
        <div class="checkout-combo-upsell">
          <div>
            <strong>Оформите КОМБО вместо одного файла</strong><br>
            <span>Аптечка + Гайд вместе дешевле, чтобы не оплачивать материалы дважды.</span>
          </div>
          <button type="button" class="btn btn-sm btn-gold" id="switchToComboBtn">Выбрать КОМБО</button>
        </div>
      ` : ''}

      <div class="pay-region-tabs" role="group" aria-label="Способ оплаты по стране" style="margin-bottom:16px;">
        <button type="button" class="pay-region-btn ${!isKZ ? 'is-active' : ''}" data-pay-region="RU">
          <strong>Россия</strong>
          <span>Prodamus · Карта / СБП · ${formatMoney(p.priceRUB, 'RUB')}</span>
        </button>
        <button type="button" class="pay-region-btn ${isKZ ? 'is-active' : ''}" data-pay-region="KZ">
          <strong>Казахстан</strong>
          <span>Kaspi Pay / QR · ${formatMoney(p.priceKZT, 'KZT')}</span>
        </button>
      </div>

      ${isKZ ? `
        <!-- КАЗАХСТАН: сразу кнопка на Kaspi, никаких полей -->
        <div class="pay-note-box is-kaspi">
          После оплаты напишите нам в Telegram — пришлите чек и мы отправим доступ к материалам.
          <div class="checkout-support-links">
            <a href="${PAYMENT_CONFIG.supportTelegram}" target="_blank" rel="noopener noreferrer" class="support-chip">Написать в Telegram</a>
          </div>
        </div>
        <a href="${p.kaspiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg btn-block" style="margin-top:8px;">
          Перейти к оплате в Kaspi · ${priceFormatted}
        </a>
      ` : `
        <!-- РОССИЯ: форма с email и телефоном для Prodamus -->
        <form class="checkout-form" id="checkoutForm" novalidate>
          <div class="pay-note-box">
            После оплаты доступ к материалам придёт автоматически на указанную почту.
          </div>
          <div class="checkout-fields-row">
            <div class="field-group">
              <label for="checkoutEmail">Электронная почта (для доступа)</label>
              <input type="email" id="checkoutEmail" name="email" placeholder="example@mail.ru" required autocomplete="email">
            </div>
            <div class="field-group">
              <label for="checkoutPhone">Номер телефона</label>
              <input type="tel" id="checkoutPhone" name="phone" placeholder="+7 (___) ___-__-__" required autocomplete="tel">
            </div>
          </div>
          <div class="form-error" id="checkoutError" hidden></div>
          <button type="submit" class="btn ${p.isCombo ? 'btn-gold' : 'btn-primary'} btn-lg btn-block">
            Оплатить через Prodamus · ${priceFormatted}
          </button>
          <p class="checkout-legal-note">
            ${SVG.lock} Нажимая кнопку, вы принимаете <a href="https://vadimdoc.tilda.ws/oferta" target="_blank" rel="noopener noreferrer" style="color:var(--accent-ink);font-weight:700;">оферту</a>, <a href="https://vadimdoc.tilda.ws/privacy" target="_blank" rel="noopener noreferrer" style="color:var(--accent-ink);font-weight:700;">политику конфиденциальности</a> и <a href="https://vadimdoc.tilda.ws/consent" target="_blank" rel="noopener noreferrer" style="color:var(--accent-ink);font-weight:700;">согласие на обработку данных</a>.
          </p>
        </form>
      `}
    `;
  }

  function handleCheckoutSubmit(form) {
    const emailInput = form.querySelector('#checkoutEmail');
    const phoneInput = form.querySelector('#checkoutPhone');
    const errorBox = form.querySelector('#checkoutError');
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = 'Пожалуйста, введите корректный e-mail для получения доступа к материалам.';
      errorBox.hidden = false;
      emailInput.focus();
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      errorBox.textContent = 'Пожалуйста, введите корректный номер телефона.';
      errorBox.hidden = false;
      phoneInput.focus();
      return;
    }

    errorBox.hidden = true;
    const p = PRODUCTS[state.checkoutProduct];
    const isKZ = state.checkoutRegion === 'KZ';
    const curr = isKZ ? 'KZT' : 'RUB';
    const amount = getPrice(p, curr);

    trackEvent('purchase_initiated', {
      product_id: p.id,
      value: amount,
      currency: curr,
      gateway: isKZ ? 'kaspi' : 'prodamus'
    });

    const body = document.getElementById('checkoutModalBody');

    // KASPI (Казахстан): переводим пользователя на платёжную страницу Kaspi
    if (isKZ) {
      body.innerHTML = `
        <div class="checkout-success-box">
          <div class="success-badge-icon">${SVG.check}</div>
          <h3>Переход к оплате в Kaspi</h3>
          <p>
            <strong>Продукт:</strong> ${p.name}<br>
            <strong>К оплате:</strong> ${formatMoney(amount, 'KZT')}
          </p>
          <a href="${p.kaspiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg btn-block">
            Перейти к оплате в Kaspi · ${formatMoney(amount, 'KZT')}
          </a>
          <div class="pay-note-box is-kaspi" style="text-align:left;">
            После оплаты напишите нам в Telegram — пришлите чек и ваш Telegram или WhatsApp, куда отправить доступ к материалам.
            <div class="checkout-support-links">
              <a href="${PAYMENT_CONFIG.supportTelegram}" target="_blank" rel="noopener noreferrer" class="support-chip">Написать в Telegram</a>
            </div>
          </div>
          <button type="button" class="btn btn-secondary btn-block" data-close-modal="checkoutModal">Вернуться на сайт</button>
        </div>
      `;
      return;
    }

    // PRODAMUS (Россия): если реальная ссылка на оплату подключена —
    // уходим на платёжную страницу Prodamus, передавая контакт для выдачи доступа.
    const prodamusLink = p.prodamusUrl && /^https?:\/\//.test(p.prodamusUrl) ? p.prodamusUrl : '';
    if (prodamusLink) {
      const url = new URL(prodamusLink);
      url.searchParams.set('customer_email', email);
      if (phone) url.searchParams.set('customer_phone', phone);
      window.location.href = url.toString();
      return;
    }

    // Prodamus ещё не подключён — не оставляем пользователя в тупике:
    // даём прямую связь с поддержкой для выставления счёта вручную.
    body.innerHTML = `
      <div class="checkout-success-box">
        <div class="success-badge-icon">${SVG.check}</div>
        <h3>Заказ принят</h3>
        <p>
          <strong>Продукт:</strong> ${p.name}<br>
          <strong>К оплате:</strong> ${formatMoney(amount, 'RUB')}<br>
          <strong>E-mail для доступа:</strong> ${email}
        </p>
        <div class="pay-note-box" style="text-align:left;">
          Онлайн-оплата картами РФ подключается. Чтобы получить доступ прямо сейчас, напишите нам в поддержку — выставим счёт и откроем доступ сразу после оплаты.
        </div>
        <div class="checkout-support-links">
          <a href="${PAYMENT_CONFIG.supportTelegram}" target="_blank" rel="noopener noreferrer" class="support-chip">Написать в Telegram</a>
        </div>
        <button type="button" class="btn btn-secondary btn-block" data-close-modal="checkoutModal">Вернуться на сайт</button>
      </div>
    `;
  }

  // Юридическая информация в модальном окне
  const LEGAL_TEXTS = {
    offer: {
      title: 'Публичная оферта',
      body: 'Настоящая оферта определяет порядок предоставления доступа к электронным образовательным материалам платформы VADIM DOC (ИП Нурисламов В.). Доступ к цифровым материалам предоставляется на указанный при покупке e-mail или в личный кабинет после подтверждения оплаты.'
    },
    privacy: {
      title: 'Политика конфиденциальности',
      body: 'Мы запрашиваем только контактные данные (e-mail и телефон), необходимые для выдачи доступа к оплаченным материалам и связи со службой поддержки. Мы не собираем медицинские сведения о здоровье детей.'
    },
    pd: {
      title: 'Согласие на обработку персональных данных',
      body: 'Оформляя заказ на сайте VADIM DOC, пользователь даёт согласие на обработку e-mail и номера телефона исключительно для исполнения договора и доставки образовательных материалов.'
    },
    refund: {
      title: 'Условия оплаты и возврата',
      body: 'Оплата из России принимается в рублях через Prodamus (банковские карты РФ и СБП), из Казахстана — в тенге через Kaspi. При технических проблемах с оплатой или получением доступа обратитесь в службу поддержки.'
    }
  };

  function openLegalModal(key) {
    const info = LEGAL_TEXTS[key];
    if (!info) return;
    const body = document.getElementById('detailsModalBody');
    body.innerHTML = `
      <div class="checkout-head">
        <h3 id="detailsModalTitle">${info.title}</h3>
      </div>
      <p style="color:var(--ink);margin-bottom:20px;">${info.body}</p>
      <button type="button" class="btn btn-primary btn-block" data-close-modal="detailsModal">Понятно</button>
    `;
    openModal('detailsModal');
  }

  // Обработка событий
  function bindEvents() {
    // Бургер меню
    const burgerBtn = document.getElementById('burgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (burgerBtn && drawer) {
      burgerBtn.addEventListener('click', () => {
        const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
        burgerBtn.setAttribute('aria-expanded', String(!expanded));
        drawer.hidden = expanded;
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          burgerBtn.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }

    // Делегирование кликов по всей странице
    document.addEventListener('click', (e) => {
      const currBtn = e.target.closest('.curr-btn');
      if (currBtn) {
        setCurrency(currBtn.dataset.currency);
        return;
      }

      const selectorOpt = e.target.closest('.selector-option');
      if (selectorOpt) {
        state.selectedSelectorProduct = selectorOpt.dataset.product;
        document.querySelectorAll('.selector-option').forEach((opt) => {
          const active = opt === selectorOpt;
          opt.classList.toggle('is-active', active);
          opt.setAttribute('aria-pressed', String(active));
        });
        trackEvent('selector_complete', { product: state.selectedSelectorProduct });
        renderSelectorResult();
        return;
      }

      const buyBtn = e.target.closest('[data-buy]');
      if (buyBtn) {
        openCheckout(buyBtn.dataset.buy);
        return;
      }

      const detailsBtn = e.target.closest('[data-details]');
      if (detailsBtn) {
        openProductDetails(detailsBtn.dataset.details);
        return;
      }

      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        const targetId = openProd.dataset.openProduct;
        const card = document.getElementById(`product-${targetId}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.boxShadow = '0 0 0 3px rgba(23, 102, 203, 0.25)';
          setTimeout(() => { card.style.boxShadow = ''; }, 1600);
        }
        return;
      }

      const jumpGuide = e.target.closest('[data-jump-guide]');
      if (jumpGuide) {
        state.demoTab = 'guide';
        state.guideSection = jumpGuide.dataset.jumpGuide;
        state.guidePage = 0;
        document.querySelectorAll('.demo-tab').forEach((t) => {
          const active = t.dataset.demo === 'guide';
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderDemoStage();
        return;
      }

      const demoTab = e.target.closest('.demo-tab');
      if (demoTab) {
        state.demoTab = demoTab.dataset.demo;
        document.querySelectorAll('.demo-tab').forEach((t) => {
          const active = t === demoTab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        trackEvent('view_product_demo', { product: state.demoTab });
        renderDemoStage();
        return;
      }

      const guidePill = e.target.closest('[data-guide-sec]');
      if (guidePill) {
        state.guideSection = guidePill.dataset.guideSec;
        state.guidePage = 0;
        renderDemoStage();
        return;
      }

      if (e.target.closest('#kitPrevBtn')) {
        state.kitPage = Math.max(0, state.kitPage - 1);
        renderDemoStage();
        return;
      }
      if (e.target.closest('#kitNextBtn')) {
        state.kitPage = Math.min(KIT_PAGES.length - 1, state.kitPage + 1);
        renderDemoStage();
        return;
      }
      if (e.target.closest('#guidePrevBtn')) {
        state.guidePage = Math.max(0, state.guidePage - 1);
        renderDemoStage();
        return;
      }
      if (e.target.closest('#guideNextBtn')) {
        const max = GUIDE_SECTIONS[state.guideSection].pages.length - 1;
        state.guidePage = Math.min(max, state.guidePage + 1);
        renderDemoStage();
        return;
      }

      if (e.target.closest('#zoomKitBtn')) {
        openZoomSheet('Аптечка первой помощи', KIT_PAGES[state.kitPage]);
        return;
      }
      if (e.target.closest('#zoomGuideBtn')) {
        const sec = GUIDE_SECTIONS[state.guideSection];
        openZoomSheet(`Гайд · ${sec.label}`, sec.pages[Math.min(state.guidePage, sec.pages.length - 1)]);
        return;
      }
      if (e.target.closest('#zoomComboKit')) {
        openZoomSheet('КОМБО · Аптечка первой помощи', KIT_PAGES[0]);
        return;
      }
      if (e.target.closest('#zoomComboGuide')) {
        openZoomSheet('КОМБО · Гайд (Температура)', GUIDE_SECTIONS.temp.pages[0]);
        return;
      }
      if (e.target.closest('#zoomCourseSample') || e.target.closest('#zoomCourseBtn2')) {
        openZoomSheet('Курс «Простуда под контролем» · Памятка к уроку 3', GUIDE_SECTIONS.temp.pages[0]);
        return;
      }

      if (e.target.closest('#videoToggleCenter') || e.target.closest('#videoToggleBar')) {
        toggleVideoPlayback();
        return;
      }

      const filterBtn = e.target.closest('[data-review-filter]');
      if (filterBtn) {
        state.reviewFilter = filterBtn.dataset.reviewFilter;
        document.querySelectorAll('[data-review-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === filterBtn);
        });
        renderReviews();
        return;
      }

      const faqBtn = e.target.closest('.faq-trigger');
      if (faqBtn) {
        const item = faqBtn.closest('.faq-item');
        const panel = item.querySelector('.faq-panel');
        const isOpen = faqBtn.getAttribute('aria-expanded') === 'true';
        faqBtn.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
        return;
      }

      const regionBtn = e.target.closest('[data-pay-region]');
      if (regionBtn) {
        state.checkoutRegion = regionBtn.dataset.payRegion;
        setCurrency(state.checkoutRegion === 'KZ' ? 'KZT' : 'RUB');
        renderCheckoutModal();
        return;
      }

      if (e.target.closest('#switchToComboBtn')) {
        state.checkoutProduct = 'combo';
        renderCheckoutModal();
        return;
      }

      const legalLink = e.target.closest('[data-legal]');
      if (legalLink) {
        e.preventDefault();
        openLegalModal(legalLink.dataset.legal);
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    // Ползунок демо-видео
    document.addEventListener('input', (e) => {
      if (e.target.id === 'videoScrubber') {
        state.videoTime = Number(e.target.value);
        updateVideoUI();
      }
    });

    // Отправка формы оплаты
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'checkoutForm') {
        e.preventDefault();
        handleCheckoutSubmit(e.target);
      }
    });

    // Закрытие по Escape + клавиатура на карточках ситуаций
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => {
          if (!m.hidden) closeModal(m.id);
        });
      }
      if (e.key === 'Enter' && e.target.classList.contains('situation-card')) {
        e.target.click();
      }
    });
  }

  // Инициализация
  captureUTM();
  renderSelectorResult();
  renderDemoStage();
  renderProducts();
  renderComparisonTable();
  renderReviews();
  bindEvents();
  trackEvent('page_view');
})();

