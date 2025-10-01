

import React from "react";
import "./Contacts.scss";
import { motion } from "framer-motion";

const Contacts = () => {
  return (
    <section className="contact">
      <div className="contact__overlay"></div>

      <div className="contact__container">
        {/* Левая часть — текст */}
        <motion.div
          className="contact__left"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1 className="contact__title">Связаться с нами</h1>
          <p className="contact__desc">
            Международная компания <b>Estate Invest</b> поможет вам решить любые
            вопросы, связанные с покупкой, продажей, арендой и инвестициями в
            недвижимость за рубежом. Наша команда объединяет более 107 экспертов
            в недвижимости, говорящих на 12 языках.
          </p>
          <p className="contact__desc">
            Оставьте заявку и мы вышлем вам полную информацию об интересующих
            вас объектах в течение <b>24 часов</b>.
          </p>
        </motion.div>

        {/* Правая часть — форма */}
        <motion.div
          className="contact__right"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <form className="contact__form">
            <input type="text" placeholder="Ваше имя" required />
            <input type="tel" placeholder="Ваш номер" required />
            <button type="submit" className="submit-btn">Отправить</button>
          </form>

          <p className="form-consent">
            Нажимая на кнопку <b>“Отправить”</b>, вы даёте согласие на обработку
            персональных данных.
          </p>

          <div className="contact-options">
            <p>Или свяжитесь с нами напрямую:</p>
            <a href="https://t.me/username" className="telegram-btn">Telegram</a>
            <a href="https://wa.me/9701232212" className="whatsapp-btn">Whatsapp</a>
            <a href="tel:+9701232212" className="phone">+970 123 22 12</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contacts;