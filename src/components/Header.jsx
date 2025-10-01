// Header (меню: Главная, Каталог, О компании, Контакты)

import React, { useState } from "react";
import "../styles/Header.scss";
import { Link } from "react-router-dom";



function Header() {

    // ДЛЯ ПОДМЕНЮ
    const [activeMenu, setActiveMenu] = useState(null);
    const toggleMenu = (menu) => {
        setActiveMenu(activeMenu === menu ? null : menu);
    };

  return (
    <header className="header">
        
        <div className="header__container">
            <Link to="/" className="header__logo">
                <div>DubaiEstate</div>
            </Link>

            <nav className="header__nav">
                <ul className="nav__list">
                    <li><Link className="nav__link" to="/">Главная</Link></li>

                    <li 
                    className={`nav__item ${activeMenu === "catalog" ? "active" : ""}`} 
                    onMouseEnter={() => toggleMenu("catalog")}
                    onMouseLeave={() => toggleMenu(null)}
                    >
                    <span className="nav__link is-span">Каталог недвижимости ▾</span>
                    <ul className="submenu">
                        <li><a className="nav__link" href="/catalog/antalia">Аланья</a></li>
                        <li><a className="nav__link" href="/catalog/istanbul">Стамбул</a></li>
                        <li><a className="nav__link" href="/catalog/dubai">Дубай</a></li>
                        <li><a className="nav__link" href="/catalog/bali">Бали</a></li>
                    </ul>
                    </li>

                    <li><Link className="nav__link" to="/Aboutthecompany">О компании</Link></li>
                    <li><Link className="nav__link" to="/Contacts">Контакты</Link></li>
                    <li><Link className="nav__link" to="/Object">Object</Link></li>
                </ul>
            </nav>

            <div className="contacts">
                <a className="contacts__phone" href="tel:+380971234567">
                    +38 (097) 123-45-67
                </a>
            </div>

            {/* Соцсети */}
            <div className="header__socials">
                <a
                    className="social__link telegram"
                    href="https://t.me/твоя_ссылка"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Telegram
                </a>
                <a
                    className="social__link viber"
                    href="viber://chat?number=%2B1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Viber
                </a>
            </div>
        </div>
</header>

  );
}

export default Header;


   