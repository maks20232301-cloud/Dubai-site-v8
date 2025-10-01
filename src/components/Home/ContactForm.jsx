import React from "react";
import "../../styles/ContactForm.scss";
import dubaiImg from "../../assets/img/dubai-form_1920.jpg";

const ContactForm = () => {
  return (
    <section className="contact-form">
      <div className="form-grid">
        {/* Левая часть — форма */}
        <div className="form-left">
          <h2 className="form-title">
            Free <span>consultation</span>
          </h2>
          <p className="form-subtitle">
            Fill out the form and we will contact you:
          </p>

          <form className="form">
            <input type="text" placeholder="Ваше имя" required />
            <input type="tel" placeholder="Ваш номер" required />
            <button type="submit" className="submit-btn">
              Отправить контакты
            </button>
          </form>

          <p className="form-consent">
            By clicking on the <b>“Submit”</b> button, you consent to data processing
          </p>

          <div className="contact-options">
            <p>Or contact us:</p>
            <a href="https://t.me/username" className="telegram-btn">
              Telegram
            </a>
            <a href="https://wa.me/9701232212" className="whatsapp-btn">
              Whatsapp
            </a>
            <a href="tel:+9701232212" className="phone">
                +970 123 22 12
            </a>
          </div>
        </div>

        {/* Правая часть — фото */}
        <div className="form-right">
          <img src={dubaiImg} alt="Dubai" />
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
