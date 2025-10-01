// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import "./Navbar.scss";

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);

//   const toggleSubmenu = (menu) => {
//     setActiveMenu(activeMenu === menu ? null : menu);
//   };

//   return (
//     <header className="navbar">
//       <div className="navbar__container">
//         <Link to="/" className="navbar__logo">
//           DubaiEstate
//         </Link>

//         {/* Десктоп меню */}
//         <nav className="navbar__nav desktop">
//           <ul className="nav__list">
//             <li><Link className="nav__link" to="/">Главная</Link></li>

//             <li className="nav__item">
//               <span className="nav__link is-span">Каталог недвижимости ▾</span>
//               <ul className="submenu">
//                 <li><a className="nav__link" href="/catalog/antalia">Аланья</a></li>
//                 <li><a className="nav__link" href="/catalog/istanbul">Стамбул</a></li>
//                 <li><a className="nav__link" href="/catalog/dubai">Дубай</a></li>
//                 <li><a className="nav__link" href="/catalog/bali">Бали</a></li>
//               </ul>
//             </li>

//             <li><Link className="nav__link" to="/Aboutthecompany">О компании</Link></li>
//             <li><Link className="nav__link" to="/Contacts">Контакты</Link></li>
//             <li><Link className="nav__link" to="/Object">Object</Link></li>
//           </ul>
//         </nav>

//         {/* Бургер */}
//         <div
//           className={`burger ${isOpen ? "open" : ""}`}
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           <span></span>
//           <span></span>
//           <span></span>
//         </div>
//       </div>

//       {/* Мобильное меню */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.nav
//             className="navbar__nav mobile"
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ duration: 0.3 }}
//           >
//             <ul className="nav__list">
//               <li>
//                 <Link
//                   onClick={() => setIsOpen(false)}
//                   className="nav__link"
//                   to="/"
//                 >
//                   Главная
//                 </Link>
//               </li>

//               <li>
//                 <button
//                   className="nav__link is-span"
//                   onClick={() => toggleSubmenu("catalog")}
//                 >
//                   Каталог недвижимости ▾
//                 </button>
//                 <AnimatePresence>
//                   {activeMenu === "catalog" && (
//                     <motion.ul
//                       className="submenu"
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <li><a className="nav__link" href="/catalog/antalia">Аланья</a></li>
//                       <li><a className="nav__link" href="/catalog/istanbul">Стамбул</a></li>
//                       <li><a className="nav__link" href="/catalog/dubai">Дубай</a></li>
//                       <li><a className="nav__link" href="/catalog/bali">Бали</a></li>
//                     </motion.ul>
//                   )}
//                 </AnimatePresence>
//               </li>

//               <li>
//                 <Link
//                   onClick={() => setIsOpen(false)}
//                   className="nav__link"
//                   to="/Aboutthecompany"
//                 >
//                   О компании
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   onClick={() => setIsOpen(false)}
//                   className="nav__link"
//                   to="/Contacts"
//                 >
//                   Контакты
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   onClick={() => setIsOpen(false)}
//                   className="nav__link"
//                   to="/Object"
//                 >
//                   Object
//                 </Link>
//               </li>
//             </ul>
//           </motion.nav>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

// export default Navbar;




// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.scss";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);

//   const toggleMenu = (menu) => {
//     setActiveMenu(activeMenu === menu ? null : menu);
//   };

//   return (
//     <header className="navbar">
//       <div className="navbar__container">
//         {/* Логотип */}
//         <Link to="/" className="navbar__logo">
//           DubaiEstate
//         </Link>

//         {/* Навигация */}
//         <nav className={`navbar__nav ${menuOpen ? "open" : ""}`}>
//           <ul className="nav__list">
//             <li>
//               <Link className="nav__link" to="/">Главная</Link>
//             </li>

//             <li
//               className={`nav__item ${activeMenu === "catalog" ? "active" : ""}`}
//             >
//               <span
//                 className="nav__link is-span"
//                 onClick={() => toggleMenu("catalog")}
//               >
//                 Каталог недвижимости ▾
//               </span>
//               <ul
//                 className={`submenu ${
//                   activeMenu === "catalog" ? "open" : ""
//                 }`}
//               >
//                 <li><Link className="nav__link" to="/catalog/antalia">Аланья</Link></li>
//                 <li><Link className="nav__link" to="/catalog/istanbul">Стамбул</Link></li>
//                 <li><Link className="nav__link" to="/catalog/dubai">Дубай</Link></li>
//                 <li><Link className="nav__link" to="/catalog/bali">Бали</Link></li>
//               </ul>
//             </li>

//             <li><Link className="nav__link" to="/Aboutthecompany">О компании</Link></li>
//             <li><Link className="nav__link" to="/Contacts">Контакты</Link></li>
//             <li><Link className="nav__link" to="/Object">Object</Link></li>
//           </ul>
//         </nav>

//         {/* Контакты */}
//         <div className="contacts">
//           <a className="contacts__phone" href="tel:+380971234567">
//             +38 (097) 123-45-67
//           </a>
//         </div>

//         {/* Соцсети */}
//         <div className="navbar__socials">
//           <a className="social__link telegram" href="https://t.me/твоя_ссылка" target="_blank" rel="noopener noreferrer">
//             Telegram
//           </a>
//           <a className="social__link viber" href="viber://chat?number=%2B1234567890" target="_blank" rel="noopener noreferrer">
//             Viber
//           </a>
//         </div>

//         {/* Бургер */}
//         <div
//           className={`burger ${menuOpen ? "open" : ""}`}
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           <span></span>
//           <span></span>
//           <span></span>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Navbar;










import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.scss";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* Логотип */}
        <Link to="/" className="navbar__logo">
          DubaiEstate
        </Link>

        {/* Навигация */}
        <nav className={`navbar__nav ${menuOpen ? "open" : ""}`}>
          <ul className="nav__list">
            <li>
              <Link className="nav__link" to="/">Главная</Link>
            </li>

            <li
              className={`nav__item ${activeMenu === "catalog" ? "active" : ""}`}
            >
              <span
                className="nav__link is-span"
                onClick={() => toggleMenu("catalog")}
              >
                Каталог недвижимости ▾
              </span>
              <ul
                className={`submenu ${activeMenu === "catalog" ? "open" : ""}`}
              >
                <li><Link className="nav__link" to="/catalog/antalia">Аланья</Link></li>
                <li><Link className="nav__link" to="/catalog/istanbul">Стамбул</Link></li>
                <li><Link className="nav__link" to="/catalog/dubai">Дубай</Link></li>
                <li><Link className="nav__link" to="/catalog/bali">Бали</Link></li>
              </ul>
            </li>

            <li><Link className="nav__link" to="/Aboutthecompany">О компании</Link></li>
            <li><Link className="nav__link" to="/Contacts">Контакты</Link></li>
            <li><Link className="nav__link" to="/Object">Object</Link></li>
          </ul>

          {/* Соцсети (показываем в меню только при mobile) */}
          <div className="navbar__socials navbar__socials--mobile">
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
        </nav>

        {/* Контакты */}
        <div className="contacts">
          <a className="contacts__phone" href="tel:+380971234567">
            +38 (097) 123-45-67
          </a>
        </div>

        {/* Соцсети (показываем только на десктопе) */}
        <div className="navbar__socials navbar__socials--desktop">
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

        {/* Бургер */}
        <div
          className={`burger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
