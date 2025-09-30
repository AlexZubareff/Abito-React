import './Header.css'

export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-box">
          <a href="#!" className="header-logo">
            <img src="/img/ico/box.svg" alt="box" />
            <span className="header-logo__title">Abito</span>
          </a>
          <div className="header-controls">
            <button className="btn btn-outline">Вход и регистрация</button>
            <button className="btn btn-primary">Подать объявление</button>
          </div>
          <div className="header-burger">
            <img src="/img/ico/burger-menu.svg" alt="burger" />
          </div>
        </div>
      </div>
    </header>
  )
}
