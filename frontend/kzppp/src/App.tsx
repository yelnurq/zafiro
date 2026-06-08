type NavLink = { label: string; href: string };
type NewsItem = { title: string; href: string; date: string };

const navLinks: NavLink[] = [
  { label: 'О центре', href: 'https://kzppp.kz/ru/' },
  { label: 'Новости', href: 'https://kzppp.kz/ru/%d0%bd%d0%be%d0%b2%d0%be%d1%81%d1%82%d0%b8/' },
  { label: 'Отчеты', href: 'https://kzppp.kz/ru/%d0%b7%d0%b0%d0%ba%d0%be%d0%bd-%d0%be-%d0%ba%d0%be%d0%bd%d1%86%d0%b5%d1%81%d1%81%d0%b8%d1%8f%d1%85/' },
  { label: 'Обучение', href: 'https://kzppp.kz/ru/%d0%be%d0%b1%d1%83%d1%87%d0%b0%d1%8e%d1%89%d0%b8%d0%b5-%d0%bf%d1%80%d0%be%d0%b3%d1%80%d0%b0%d0%bc%d0%bc%d1%8b/' },
  { label: 'Проекты ГЧП', href: 'https://kzppp.kz/ru/pipeline' },
  { label: 'Контакты', href: 'https://kzppp.kz/ru/k%d0%be%d0%bd%d1%82%d0%b0%d0%ba%d1%82/' },
];

const quickLinks: NavLink[] = [
  { label: 'Перейти на портал по проведению конкурсных процедур ГЧП', href: 'https://ppp.ecc.kz/ru/main#' },
  { label: 'Конструктор договоров ГЧП', href: 'https://kzppp.kz/ru/2024/04/19/%d0%ba%d0%b0%d0%b7%d1%86%d0%b5%d0%bd%d1%82%d1%80-%d0%b3%d1%87%d0%bf-%d1%80%d0%b0%d0%b7%d1%80%d0%b0%d0%b1%d0%be%d1%82%d0%b0%d0%bb-%d0%ba%d0%be%d0%bd%d1%81%d1%82%d1%80%d1%83%d0%ba%d1%82%d0%be%d1%80/' },
  { label: 'Перейти в Модуль "Государственные инвестиционные проекты" ИСГП', href: 'https://planning.gov.kz/#/info/63da1b6acfc7cb31a1524065' },
  { label: 'Белая книга ГЧП', href: 'https://kzppp.kz/wp-content/uploads/2020/12/%d0%91%d0%b5%d0%bb%d0%b0%d1%8f-%d0%ba%d0%bd%d0%b8%d0%b3%d0%b0-%d0%93%d0%a7%d0%9f-%d1%80%d1%83%d1%81.pdf' },
];

const news: NewsItem[] = [
  {
    date: '15.05.2026',
    title: 'Первый в Казахстане циклотронно-производственный комплекс и отделение ядерной медицины в формате ГЧП',
    href: 'https://kzppp.kz/ru/%d0%bf%d0%b5%d1%80%d0%b2%d1%8b%d0%b9-%d0%b2-%d0%ba%d0%b0%d0%b7%d0%b0%d1%85%d1%81%d1%82%d0%b0%d0%bd%d0%b5-%d1%86%d0%b8%d0%ba%d0%bb%d0%be%d1%82%d1%80%d0%be%d0%bd%d0%bd%d0%be-%d0%bf%d1%80%d0%be%d0%b8/',
  },
  {
    date: '14.05.2026',
    title: 'Казцентр ГЧП изучил механизмы гарантирования MIGA для снижения стоимости финансирования проектов',
    href: 'https://kzppp.kz/ru/%d0%ba%d0%b0%d0%b7%d1%86%d0%b5%d0%bd%d1%82%d1%80-%d0%b3%d1%87%d0%bf-%d0%b8%d0%b7%d1%83%d1%87%d0%b8%d0%bb-%d0%bc%d0%b5%d1%85%d0%b0%d0%bd%d0%b8%d0%b7%d0%bc%d1%8b-%d0%b3%d0%b0%d1%80%d0%b0%d0%bd%d1%82/',
  },
  {
    date: '13.05.2026',
    title: 'Узбекистан начнет строительство нового аэропорта в формате ГЧП',
    href: 'https://kzppp.kz/ru/%d1%83%d0%b7%d0%b1%d0%b5%d0%ba%d0%b8%d1%81%d1%82%d0%b0%d0%bd-%d0%bd%d0%b0%d1%87%d0%bd%d1%91%d1%82-%d1%81%d1%82%d1%80%d0%be%d0%b8%d1%82%d0%b5%d0%bb%d1%8c%d1%81%d1%82%d0%b2%d0%be-%d0%bd%d0%be%d0%b2/',
  },
  {
    date: '12.05.2026',
    title: 'Индия разрешила пенсионным фондам участвовать в дорожных ГЧП',
    href: 'https://kzppp.kz/ru/%d0%b8%d0%bd%d0%b4%d0%b8%d1%8f-%d1%80%d0%b0%d0%b7%d1%80%d0%b5%d1%88%d0%b8%d0%bb%d0%b0-%d0%bf%d0%b5%d0%bd%d1%81%d0%b8%d0%be%d0%bd%d0%bd%d1%8b%d0%bc-%d1%84%d0%be%d0%bd%d0%b4%d0%b0%d0%bc-%d1%83%d1%87/',
  },
  {
    date: '06.05.2026',
    title: 'АБР поможет разработать проект строительства студенческих общежитий',
    href: 'https://kzppp.kz/ru/%d0%b0%d0%b1%d1%80-%d0%bf%d0%be%d0%bc%d0%be%d0%b6%d0%b5%d1%82-%d1%80%d0%b0%d0%b7%d1%80%d0%b0%d0%b1%d0%be%d1%82%d0%b0%d1%82%d1%8c-%d0%bf%d1%80%d0%be%d0%b5%d0%ba%d1%82-%d1%81%d1%82%d1%80%d0%be%d0%b8/',
  },
  {
    date: '05.05.2026',
    title: 'Страны Центральной Азии сверили часы на PPP Information Exchange',
    href: 'https://kzppp.kz/ru/%d1%81%d1%82%d1%80%d0%b0%d0%bd%d1%8b-%d1%86%d0%b5%d0%bd%d1%82%d1%80%d0%b0%d0%bb%d1%8c%d0%bd%d0%be%d0%b9-%d0%b0%d0%b7%d0%b8%d0%b8-%d1%81%d0%b2%d0%b5%d1%80%d0%b8%d0%bb%d0%b8-%d1%87%d0%b0%d1%81%d1%8b/',
  },
];

const socials: NavLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/pppkzastana?mibextid=LQQJ4d' },
  { label: 'Instagram', href: 'https://www.instagram.com/kzppp_online/' },
  { label: 'Youtube', href: 'https://www.youtube.com/channel/UCnJNM8VZvZRjCdujYOzPDuQ/videos' },
  { label: 'Telegram', href: 'https://t.me/kazppp' },
];

export default function App() {
  return (
    <div className="site-wrap">
      <header className="top-header">
        <div className="container top-header-inner">
          <a className="brand" href="https://kzppp.kz/ru/" target="_blank" rel="noreferrer">
            Казахстанский центр государственно-частного партнерства
          </a>
          <nav className="nav-list" aria-label="Главное меню">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="container page-main">
        <section className="hero card">
          <span className="eyebrow">Официальный ресурс</span>
          <h1>АО «Казахстанский центр государственно-частного партнерства»</h1>
          <p className="lead">Развитие и сопровождение проектов государственно-частного партнерства в Республике Казахстан.</p>
          <a
            className="primary-btn"
            href="https://kzppp.kz/ru/%d0%be%d0%b1%d1%83%d1%87%d0%b0%d1%8e%d1%89%d0%b8%d0%b5-%d0%bf%d1%80%d0%be%d0%b3%d1%80%d0%b0%d0%bc%d0%bc%d1%8b/"
            target="_blank"
            rel="noreferrer"
          >
            Начать обучение
          </a>
        </section>

        <section className="quick-links card">
          <h2>Полезные ссылки</h2>
          <div className="quick-grid">
            {quickLinks.map((item) => (
              <a key={item.label} className="quick-link" href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </section>

        <section className="stats card">
          <div className="stats-head">
            <h2>БАЗА ДАННЫХ ПРОЕКТОВ</h2>
            <span>на 1 мая 2026 года</span>
          </div>
          <div className="stats-grid">
            <article>
              <p>ОБЩЕЕ КОЛИЧЕСТВО ПРОЕКТОВ</p>
              <strong>0</strong>
            </article>
            <article>
              <p>ПОДПИСАННЫХ КОНТРАКТОВ</p>
              <strong>0</strong>
            </article>
            <article>
              <p>ОБЩАЯ СУММА ПРИВЛЕЧЕННЫХ ИНВЕСТИЦИЙ</p>
              <strong>0 млрд тг</strong>
            </article>
          </div>
        </section>

        <section className="news card">
          <div className="news-head">
            <h2>Новости и объявления</h2>
            <a href="https://kzppp.kz/ru/category/uncategorized-ru/" target="_blank" rel="noreferrer">
              Читать другие новости
            </a>
          </div>

          <div className="news-list">
            {news.map((item) => (
              <article key={item.href} className="news-item">
                <span>{item.date}</span>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.title}
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <h3>АО «Казахстанский центр государственно-частного партнерства»</h3>
          <div className="socials">
            {socials.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
