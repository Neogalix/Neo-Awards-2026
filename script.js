const CATEGORIES = [
  { id: 'memes',  label: 'Мемы и тренды', color: 'var(--cat-memes)',  icon: '😆', rows: [2, 3, 3, 3] },
  { id: 'music',  label: 'Музыка',        color: 'var(--cat-music)',  icon: '🎵', rows: [2, 2], square: true },
  { id: 'screen', label: 'Медиа',         color: 'var(--cat-screen)', icon: '📡', rows: [2, 2], vignette: true },
  { id: 'collab', label: 'Коллабы',       color: 'var(--cat-collab)', icon: '🤝', rows: [3], vignette: true },
  { id: 'games',  label: 'Игры',          color: 'var(--cat-games)',  icon: '🎮', rows: [2, 2, 3, 3, 3], vignette: true },
  { id: 'ai',     label: 'ИИ',            color: 'var(--cat-ai)',     icon: '🤖', rows: [3, 2], square: true },
  { id: 'people', label: 'Люди',          color: 'var(--cat-people)', icon: '🏆', rows: [1, 3, 3, 2], square: true },
  { id: 'misc',   label: 'Разное',        color: 'var(--cat-misc)',   icon: '🎲', rows: [2, 2], vignette: true },
];

const AWARDS = [
  { cat: 'memes', title: 'Мем Года', subtitle: 'Верити', badge: '🏆 Победитель', img: 'assets/verity.webp', smallIcon: true, winner: true, square: true },
  { cat: 'memes', title: 'Локальный Мем Года', subtitle: 'Вы с вами', badge: '🏆 Победитель', img: 'assets/question.png', winner: true, square: true },
  { cat: 'memes', title: 'Тренд Года', subtitle: 'Third option theory', badge: '📈 Тренд', img: 'assets/third_option.webp', smallIcon: true, square: true },
  { cat: 'memes', title: 'Слово года', subtitle: 'Антиген', badge: '💬 Слово', img: 'assets/question.png', square: true },
  { cat: 'memes', title: 'Число Года', subtitle: '67', badge: '🔢 Число', img: 'assets/67.webp', square: true },
  { cat: 'memes', title: 'Теория Заговора Года', subtitle: '9 серия ОСД', badge: '🕵️ Теория', img: 'assets/stranger_things_9.jpg' },
  { cat: 'memes', title: 'Фрукт Года', subtitle: 'Яблоко', badge: '🍎 Фрукт', img: 'assets/apple.png', smallIcon: true },
  { cat: 'memes', title: 'Завозы Года', subtitle: 'Mafanya', badge: '📦 Завозы', img: 'assets/mafanya.jpg' },
  { cat: 'memes', title: 'Первый мем года', subtitle: 'Привiт Софiйко', badge: '👋 Первый мем', img: 'assets/privit_sofiyko.jpg' },
  { cat: 'memes', title: 'Последний мем года', subtitle: 'Пэтрик, капусточка', badge: '🏁 Последний мем', img: 'assets/patrick.jpg' },
  { cat: 'memes', title: 'Инновации в мемостроении', subtitle: 'Альтернативный текст/мем', badge: '💡 Инновации', img: 'assets/question.png' },

  { cat: 'music', title: 'Песня Года', subtitle: 'Petite Meller — In Love With Myself', badge: '🏆 Победитель', img: 'assets/edgerunners2.png', winner: true },
  { cat: 'music', title: 'Песня Года', subtitle: 'Petite Meller — High Forever', badge: '🏆 Победитель', img: 'assets/edgerunners2.png', winner: true },
  { cat: 'music', title: 'Лучшая Воскресшая Песня', subtitle: 'Fey — Media Naranja (1995)', badge: '🔄 Воскрешение', img: 'assets/media_naranja.jpg' },
  { cat: 'music', title: 'Лучшая Воскресшая Песня', subtitle: 'Britney Spears — Criminal (2011)', badge: '🔄 Воскрешение', img: 'assets/criminal.jpg' },

  { cat: 'screen', title: 'Фильм Года', subtitle: 'Дьявол носит Prada 2', badge: '🎬 Фильм', img: 'assets/devil_wears_prada_2.jpg' },
  { cat: 'screen', title: 'Сериал Года', subtitle: 'Bladerunner 2099', badge: '📺 Сериал', img: 'assets/blade_runner_2099.jpg' },
  { cat: 'screen', title: 'Аниме Года', subtitle: 'Cyberpunk: Edgerunners 2', badge: '🇯🇵 Аниме', img: 'assets/edgerunners2.png', square: true },
  { cat: 'screen', title: 'Эндинг Года', subtitle: 'Petite Meller — Watson', badge: '🎬 Эндинг', img: 'assets/edgerunners2.png', square: true },

  { cat: 'collab', title: 'Коллаба года', subtitle: 'Madonna × Sabrina Carpenter', badge: '🏆 Победитель', img: 'assets/madonna_x_sabrina.jpg', winner: true },
  { cat: 'collab', title: 'Коллаба года', subtitle: 'Wuthering Waves × Cyberpunk: Edgerunners', badge: '🏆 Победитель', img: 'assets/wuwa_colab.png', winner: true },
  { cat: 'collab', title: 'Коллаба года', subtitle: 'Lady Gaga × The Witcher 4', badge: '🏆 Победитель', img: 'assets/lady_gaga.jpg', winner: true },

  { cat: 'games', title: 'Игра Года', subtitle: 'Forza Horizon 6', badge: '🏆 Победитель', img: 'assets/forza6.png', winner: true },
  { cat: 'games', title: 'Игра Года', subtitle: '007: First Light', badge: '🏆 Победитель', img: 'assets/007.png', winner: true },
  { cat: 'games', title: 'Апдейт Года', subtitle: 'v2.5 Edgerunners 2 Update (Cyberpunk 2077)', badge: '🔄 Апдейт', img: 'assets/v2.5.png', wide: true },
  { cat: 'games', title: 'Апдейт Года', subtitle: 'v3.4 The Dream Not Dreamed (Wuthering Waves)', badge: '🔄 Апдейт', img: 'assets/v3.4.webp', wide: true },
  { cat: 'games', title: 'Лучший Открытый Мир', subtitle: 'Crimson Desert', badge: '🌍 Открытый мир', img: 'assets/crimson_desert.png' },
  { cat: 'games', title: 'Лучший Визуал', subtitle: 'Marathon', badge: '🎨 Визуал', img: 'assets/marathon.png' },
  { cat: 'games', title: 'Лучший Инновационный Геймплей', subtitle: 'PRAGMATA', badge: '💡 Инновации', img: 'assets/pragmata.png' },
  { cat: 'games', title: 'Лучшая Поддержка', subtitle: "No Man's Sky", badge: '🛠️ Поддержка', img: 'assets/nms.png' },
  { cat: 'games', title: 'Ремастер Года', subtitle: 'The Witcher 3: Wild Hunt — Remastered', badge: '✨ Ремастер', img: 'assets/witcher3.png' },
  { cat: 'games', title: 'Хоррор Года', subtitle: 'Resident Evil: Requiem', badge: '👻 Хоррор', img: 'assets/re_requiem.jpg' },
  { cat: 'games', title: 'Самое Расфоршенное Дерьмо Года', subtitle: 'Grand Theft Auto VI', badge: '💩 Хайп', img: 'assets/gta6.jpg' },
  { cat: 'games', title: 'Гача Игра Года', subtitle: 'Wuthering Waves', badge: '🎰 Гача', img: 'assets/wuwa.jpg' },
  { cat: 'games', title: 'Самая Ожидаемая Игра Года', subtitle: 'ANANTA', badge: '⏳ Ожидание', img: 'assets/ananta.jpg' },

  { cat: 'ai', title: 'Локальный ИИ Года', subtitle: 'Qwen 4 35B A3B', badge: '🏆 Победитель', img: 'assets/qwen.webp', qwen: true, winner: true },
  { cat: 'ai', title: 'Облачный ИИ Года', subtitle: 'Claude', badge: '🏆 Победитель', img: 'assets/claude.webp', winner: true },
  { cat: 'ai', title: 'Облачный ИИ Года', subtitle: 'GPT 6.3 Astra', badge: '🏆 Победитель', img: 'assets/gpt.webp', winner: true, whiteLogo: true },
  { cat: 'ai', title: 'Вайбкотость Года', subtitle: '@alexhandrkg', badge: '😎 Вайб', img: 'assets/tg_alex.jpg', avatar: true },
  { cat: 'ai', title: 'Вайбкотость Года', subtitle: '@Voronayar', badge: '😎 Вайб', img: 'assets/tg_voronayar.jpg', avatar: true },

  { cat: 'people', title: 'Человек Года', subtitle: 'Flowseal', badge: '🏆 Победитель', img: 'assets/flowseal.jpg', avatar: true, winner: true },
  { cat: 'people', title: 'SLAY Персона Года', subtitle: 'Madonna', badge: '💅 SLAY', img: 'assets/madonna.png' },
  { cat: 'people', title: 'Человек Года 10Б', subtitle: '@vopeloss', badge: '🏫 10Б', img: 'assets/tg_vopeloss.jpg', avatar: true },
  { cat: 'people', title: 'Самый Загадочный Человек 10Б', subtitle: 'Шмунк', badge: '🕵️ Загадка', img: 'assets/question.png' },
  { cat: 'people', title: 'Самый Щедрый Человек Года', subtitle: '@alexhandrkg', badge: '💎 Щедрость', img: 'assets/tg_alex.jpg', avatar: true },
  { cat: 'people', title: 'Самый Щедрый Человек Года', subtitle: '@Voronayar', badge: '💎 Щедрость', img: 'assets/tg_voronayar.jpg', avatar: true },
  { cat: 'people', title: 'Самый Щедрый Человек Года', subtitle: '@vopeloss', badge: '💎 Щедрость', img: 'assets/tg_vopeloss.jpg', avatar: true },
  { cat: 'people', title: 'Непризнанный Гений', subtitle: '@Neogalix', badge: '🧠 Гений', img: 'assets/tg_neogalix.png', avatar: true },
  { cat: 'people', title: 'Honorable Mention', subtitle: '@yar350', badge: '🎖️ Honorable Mention', img: 'assets/tg_yar350.jpg', avatar: true },

  { cat: 'misc', title: 'Нобелевская Премия Мира', subtitle: 'Трамп', badge: '🕊️ Мир', img: 'assets/trump.jpg' },
  { cat: 'misc', title: 'Аура Года', subtitle: 'Олег', badge: '✨ Аура', img: 'assets/oleg.jpg' },
  { cat: 'misc', title: 'Покупное Место', subtitle: '5opka', badge: '💰 Куплено', img: 'assets/5opka.jpg' },
  { cat: 'misc', title: 'Покупное Место', subtitle: 'Grand Theft Auto VI', badge: '💰 Куплено', img: 'assets/gta6.jpg' },
];

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function plural(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'номинация';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'номинации';
  return 'номинаций';
}

function renderNominee(text) {
  const safe = escapeHtml(text);
  if (text.startsWith('@') && text.length > 1) {
    const handle = text.slice(1);
    return `<a class="card__link" href="https://t.me/${encodeURIComponent(handle)}" target="_blank" rel="noopener noreferrer">${safe}</a>`;
  }
  return safe;
}

function createCard(item, cat) {
  const card = document.createElement('article');
  card.className = `card card--${cat.id}`;

  if (cat.square || item.square) card.classList.add('card--square');
  if (item.wide) card.classList.add('card--wide');
  if (cat.vignette) card.classList.add('card--vignette');
  if (item.winner) card.classList.add('card--winner');
  if (item.smallIcon) card.classList.add('card--small-icon');
  if (item.qwen) card.classList.add('card--qwen');
  if (item.whiteLogo) card.classList.add('card--white-logo');
  if (item.avatar || item.subtitle.startsWith('@')) card.classList.add('card--avatar');

  const imgSrc = item.img || 'assets/question.png';

  card.innerHTML = `
    <div class="card__cover">
      <img class="card__bg" src="${imgSrc}" alt="" aria-hidden="true" loading="lazy" />
      <img class="card__img" src="${imgSrc}" alt="${escapeHtml(item.subtitle)}" loading="lazy" />
      <span class="card__badge">${escapeHtml(item.badge || '')}</span>
    </div>
    <div class="card__body">
      <h3 class="card__nominee">${renderNominee(item.subtitle)}</h3>
      <p class="card__nomination">${escapeHtml(item.title)}</p>
    </div>
  `;
  return card;
}

const contentEl = document.getElementById('content');
const navEl = document.getElementById('navPills');

CATEGORIES.forEach(cat => {
  const pill = document.createElement('button');
  pill.className = 'nav-pill';
  pill.textContent = `${cat.icon} ${cat.label}`;
  pill.onclick = () => {
    const section = document.querySelector(`[data-category="${cat.id}"]`);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  navEl.appendChild(pill);
});

const grouped = {};
AWARDS.forEach(a => {
  if (!grouped[a.cat]) grouped[a.cat] = [];
  grouped[a.cat].push(a);
});

CATEGORIES.forEach(cat => {
  const items = grouped[cat.id];
  if (!items || !items.length) return;

  const section = document.createElement('section');
  section.className = 'category-section';
  section.dataset.category = cat.id;

  section.innerHTML = `
    <div class="category-header">
      <span class="category-dot" style="background:${cat.color}; color:${cat.color};"></span>
      <h2 class="category-title">${cat.label}</h2>
      <span class="category-count">${items.length} ${plural(items.length)}</span>
    </div>
    <div class="cards-grid"></div>
  `;

  const grid = section.querySelector('.cards-grid');

  let idx = 0;
  const layout = cat.rows || [3];
  layout.forEach(cols => {
    if (idx >= items.length) return;
    const row = document.createElement('div');
    row.className = 'cards-row';
    for (let i = 0; i < cols && idx < items.length; i++) {
      row.appendChild(createCard(items[idx++], cat));
    }
    grid.appendChild(row);
  });

  while (idx < items.length) {
    const row = document.createElement('div');
    row.className = 'cards-row';
    for (let i = 0; i < 3 && idx < items.length; i++) {
      row.appendChild(createCard(items[idx++], cat));
    }
    grid.appendChild(row);
  }

  contentEl.appendChild(section);
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.category-section').forEach(s => observer.observe(s));