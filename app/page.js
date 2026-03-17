const products = [
  {
    name: 'Набор из 9 конфет',
    desc: 'Компактный набор для знакомства с брендом, подарка без повода и первого заказа.',
    price: 'цена уточняется',
    image: '/images/box-9-hearts.jpg',
    note: 'Выбор вкусов согласовывается при заказе',
  },
  {
    name: 'Набор из 16 конфет',
    desc: 'Самый универсальный формат: для подарка, праздника, свидания и семейного стола.',
    price: 'цена уточняется',
    image: '/images/box-16-classic.jpg',
    note: 'Можно собрать из разных вкусов',
  },
  {
    name: 'Набор из 25 конфет',
    desc: 'Большой премиальный набор для особых случаев, мероприятий и впечатляющих подарков.',
    price: 'цена уточняется',
    image: '/images/box-25-green.jpg',
    note: 'Подходит для праздников и корпоративных подарков',
  },
];

const flavors = [
  {
    title: 'Белый шоколад',
    items: ['Малиновый кокос', 'Гранат • вишня', 'Ваниль', 'Фисташка', 'Вишня', 'Карамель', 'Маракуйя'],
  },
  {
    title: 'Молочный шоколад',
    items: ['Карамель', 'Ореховое пралине', 'Маракуйя', 'Малина', 'Маракуйя на молочном шоколаде', 'Малина на молочном шоколаде'],
  },
  {
    title: 'Темный шоколад',
    items: ['Ореховое пралине', 'Клубника • мята'],
  },
];

const gallery = [
  { title: 'Дубайский шоколад', image: '/images/hero-dubai.jpg', large: true },
  { title: 'Подарочные наборы', image: '/images/gift-boxes-lilac.jpg' },
  { title: 'Красные сердца', image: '/images/red-hearts.jpg' },
  { title: 'Классическая коллекция', image: '/images/gallery-classic.jpg' },
  { title: 'Шоколадные машинки', image: '/images/cars-box.jpg' },
  { title: 'Ассорти', image: '/images/gallery-assorted.jpg' },
];

const benefits = [
  {
    title: 'Ручная работа',
    text: 'Каждая конфета создается вручную: от корпуса до начинки и финального декора.',
  },
  {
    title: 'Премиальная подача',
    text: 'Аккуратные коробки, ленты, открытки и эстетика подарка, который хочется вручать лично.',
  },
  {
    title: 'Доставка по России',
    text: 'Заказы отправляются по Москве и всей России через СДЭК с согласованием деталей.',
  },
];

const contacts = [
  { name: 'Telegram', href: 'https://t.me/ddlitvinova', primary: true },
  { name: 'WhatsApp', href: 'https://wa.me/79850193220' },
  { name: 'Instagram', href: 'https://www.instagram.com/ld__chocolate' },
];

export default function HomePage() {
  return (
    <main>
      <header className="header">
        <div className="container header-inner">
          <div className="logo-row">
            <img src="/images/logo.jpg" alt="Ld_chocolate logo" className="logo-badge" />
            <div>
              <div className="brand-meta">Москва • доставка по России</div>
              <div className="brand-name">Ld_chocolate</div>
            </div>
          </div>

          <nav className="nav">
            <a href="#catalog">Наборы</a>
            <a href="#about">О бренде</a>
            <a href="#flavors">Вкусы</a>
            <a href="#gallery">Галерея</a>
            <a href="#delivery">Доставка</a>
          </nav>

          <a href="#order" className="btn">Заказать</a>
        </div>
      </header>

      <section className="section">
        <div className="container hero">
          <div>
            <p className="eyebrow">Корпусные конфеты ручной работы</p>
            <h1 className="title">
              Подарочный шоколад,
              <br />
              <span style={{ fontStyle: 'italic', color: '#7c5b4f' }}>созданный со вкусом и вниманием к деталям</span>
            </h1>
            <p className="lead">
              Авторские наборы из 9, 16 и 25 конфет, сезонные коллекции и индивидуальные заказы.
              Ld_chocolate — это премиальная подача, выразительные вкусы и эстетика подарка,
              который хочется заказать снова.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
              <a href="#catalog" className="btn">Смотреть наборы</a>
              <a href="#order" className="btn-outline">Связаться для заказа</a>
            </div>

            <div className="metrics">
              <div className="metric"><strong>9 / 16 / 25</strong><span>форматы наборов</span></div>
              <div className="metric"><strong>Москва</strong><span>и вся Россия</span></div>
              <div className="metric"><strong>Premium</strong><span>подача и вкус</span></div>
            </div>
          </div>

          <div className="hero-grid">
            <div className="card" style={{ overflow: 'hidden', gridRow: 'span 2' }}>
              <img src="/images/hero-dubai.jpg" alt="Дубайский шоколад Ld_chocolate" className="hero-main-image" />
            </div>

            <div className="card" style={{ overflow: 'hidden' }}>
              <img src="/images/box-red-white.jpg" alt="Набор конфет Ld_chocolate" className="hero-small-image" />
              <div style={{ padding: 24 }}>
                <p className="eyebrow" style={{ marginBottom: 6 }}>Подарочные наборы</p>
                <h2 style={{ margin: 0, fontSize: 28 }}>Эстетика, которую хочется подарить</h2>
              </div>
            </div>

            <div className="hero-dark card">
              <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>Signature</p>
              <h2 style={{ margin: '6px 0 0', fontSize: 28 }}>От нежных коллекций до ярких тематических наборов</h2>
              <p style={{ marginTop: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.82)' }}>
                Сердца, цветочные формы, машинки и классические корпуса — под настроение, сезон и повод.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'end', flexWrap: 'wrap', marginBottom: 28 }}>
            <div>
              <p className="eyebrow">Каталог</p>
              <h2 className="subtitle">Форматы заказа</h2>
            </div>
            <p className="lead" style={{ maxWidth: 620, margin: 0 }}>
              Наборы из 9, 16 и 25 конфет. Стоимость добавите позже, а сейчас сайт уже готов под прием заказов через мессенджеры.
            </p>
          </div>

          <div className="grid-3">
            {products.map((item) => (
              <article key={item.name} className="card catalog-card" style={{ overflow: 'hidden' }}>
                <img src={item.image} alt={item.name} />
                <div className="catalog-card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'start' }}>
                    <h3 style={{ margin: 0, fontSize: 30 }}>{item.name}</h3>
                    <span className="price">{item.price}</span>
                  </div>
                  <p className="lead" style={{ fontSize: 16 }}>{item.desc}</p>
                  <p style={{ color: '#8a6b5a', fontSize: 14 }}>{item.note}</p>
                  <a href="#order" className="btn-outline" style={{ marginTop: 8 }}>Оставить заявку</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid-2">
          <div className="card" style={{ overflow: 'hidden' }}>
            <img src="/images/process-table.jpg" alt="Процесс создания конфет" style={{ minHeight: 380, height: '100%', width: '100%', objectFit: 'cover' }} />
          </div>

          <div className="card" style={{ padding: 32 }}>
            <p className="eyebrow">О бренде</p>
            <h2 className="subtitle">Шоколад как ремесло, вкус как впечатление</h2>
            <p className="lead">
              Ld_chocolate — бренд корпусных конфет ручной работы, где важны не только вкус, но и форма, цвет,
              сочетание начинок и то чувство, с которым человек открывает коробку. Это шоколад для подарка,
              внимания, праздника и красивых моментов.
            </p>

            <div className="info-grid" style={{ marginTop: 26 }}>
              {benefits.map((item) => (
                <div key={item.title} className="info-box">
                  <h3 style={{ margin: 0, fontSize: 20 }}>{item.title}</h3>
                  <p style={{ marginTop: 12, color: '#5d463c', lineHeight: 1.65, fontSize: 14 }}>{item.text}</p>
                </div>
              ))}
            </div>

            <div className="info-box" style={{ marginTop: 18, background: '#f6efe8', borderColor: '#ecdfd4' }}>
              <p className="eyebrow">Обучение</p>
              <p style={{ margin: 0, lineHeight: 1.7, color: '#5d463c' }}>
                Шоколатье Дарья Литвинова прошла профессиональное обучение «Уникальный шоколад».
                Это подтверждает серьезный подход к технологии, работе с шоколадом и созданию премиального продукта.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="flavors" className="section">
        <div className="container dark-section">
          <div style={{ maxWidth: 680 }}>
            <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>Вкусы коллекции</p>
            <h2 className="subtitle" style={{ color: 'white' }}>Сочетания, которые хочется пробовать снова</h2>
          </div>

          <div className="flavor-grid" style={{ marginTop: 26 }}>
            {flavors.map((group) => (
              <div key={group.title} className="flavor-card">
                <h3 style={{ margin: 0, fontSize: 24 }}>{group.title}</h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'end', flexWrap: 'wrap', marginBottom: 28 }}>
            <div>
              <p className="eyebrow">Галерея</p>
              <h2 className="subtitle">Работы, которые продают без лишних слов</h2>
            </div>
            <p className="lead" style={{ maxWidth: 620, margin: 0 }}>
              Здесь собраны разные коллекции: подарочные наборы, тематические формы, дубайский шоколад и сезонные решения.
            </p>
          </div>

          <div className="gallery-grid">
            {gallery.map((item) => (
              <div key={item.title} className={`gallery-item ${item.large ? 'large' : ''}`}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay">
                  <div style={{ fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.75 }}>Ld_chocolate</div>
                  <div style={{ fontSize: 20, fontWeight: 600, marginTop: 6 }}>{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="delivery" className="section">
        <div className="container delivery-grid">
          <div className="card" style={{ padding: 32 }}>
            <p className="eyebrow">Заказ и доставка</p>
            <h2 className="subtitle">Как это работает</h2>

            <div className="info-grid" style={{ marginTop: 24 }}>
              <div className="info-box">
                <div className="eyebrow">01</div>
                <h3 style={{ margin: 0, fontSize: 22 }}>Вы выбираете формат</h3>
                <p style={{ marginTop: 10, lineHeight: 1.65, color: '#5d463c', fontSize: 14 }}>
                  Набор из 9, 16 или 25 конфет и желаемую стилистику.
                </p>
              </div>
              <div className="info-box">
                <div className="eyebrow">02</div>
                <h3 style={{ margin: 0, fontSize: 22 }}>Согласовываем детали</h3>
                <p style={{ marginTop: 10, lineHeight: 1.65, color: '#5d463c', fontSize: 14 }}>
                  Вкусы, дату, упаковку, подпись и способ получения заказа.
                </p>
              </div>
              <div className="info-box">
                <div className="eyebrow">03</div>
                <h3 style={{ margin: 0, fontSize: 22 }}>Готовим и отправляем</h3>
                <p style={{ marginTop: 10, lineHeight: 1.65, color: '#5d463c', fontSize: 14 }}>
                  Москва и отправка СДЭК по всей России.
                </p>
              </div>
            </div>
          </div>

          <div id="order" className="contact-box">
            <p className="eyebrow" style={{ color: '#7c5b4d' }}>Контакты</p>
            <h2 className="subtitle" style={{ fontSize: 34 }}>Оставить заказ</h2>
            <p className="lead" style={{ fontSize: 16 }}>
              Для заказа напишите в удобный мессенджер. Поможем выбрать набор и согласуем детали.
            </p>

            <div className="contact-buttons">
              {contacts.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={item.primary ? 'btn' : 'btn-outline'}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="phone-card">
              <div className="eyebrow" style={{ marginBottom: 6 }}>Телефон</div>
              <div style={{ fontSize: 24, fontWeight: 600 }}>8 985 019-32-20</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Ld_chocolate</div>
            <div style={{ color: '#5d463c' }}>Авторские корпусные конфеты ручной работы</div>
          </div>
          <div className="socials">
            <a href="https://www.instagram.com/ld__chocolate" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://t.me/ddlitvinova" target="_blank" rel="noreferrer">Telegram</a>
            <a href="https://wa.me/79850193220" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
