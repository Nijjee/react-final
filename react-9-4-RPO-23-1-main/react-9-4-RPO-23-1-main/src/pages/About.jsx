function About() {
  return (
    <section className="page about">
      <h1>О проекте</h1>
      <p>«Сфера» — учебная социальная сеть на React. Лента, профиль, настройки, погода и курсы валют в одном приложении.</p>
      <ul className="about-list">
        <li>React + Vite, маршрутизация через react-router-dom</li>
        <li>Context API: посты, пользователь, тема</li>
        <li>Лайки, репосты, комментарии, поиск и сортировка ленты</li>
        <li>Редактирование и удаление постов, статистика профиля</li>
        <li>Загрузка аватарки, светлая/тёмная тема с сохранением</li>
        <li>Погода (Open-Meteo) и курсы валют (ЦБ РФ)</li>
      </ul>
    </section>
  );
}
export default About;