



import React from "react";
import "./Office.scss";
import officeImg from "../../../assets/img/office.jpg";
import { motion } from "framer-motion";

const Office = () => {
  return (
    <section className="office">
      <div className="office__container">
        {/* Левая часть — текст */}
        <motion.div
          className="office__left"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <h2 className="office__title">Офис в Дубае</h2>
          <p className="office__address">
            Адрес: Park Lane Tower. 24, Al A’amal street <br />
            Business Bay / office 3106
          </p>
          <p className="office__phone">+971 (58) 166 2024</p>
          <p className="office__hours">
            Часы работы: <br />
            понедельник – суббота, с 09:00 до 20:00 (GMT+4)
          </p>
          <a
            href="https://maps.google.com/?q=Park+Lane+Tower+Dubai"
            target="_blank"
            rel="noopener noreferrer"
            className="office__map-link"
          >
            На карте Google Maps
          </a>
        </motion.div>

        {/* Правая часть — фото с подложкой */}
        <motion.div
          className="office__right"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 2.0 }} // задержка в 1 секунду
        >
          <div className="office__image-wrapper">
            <div className="office__image-overlay"></div>
            <img src={officeImg} alt="Офис в Дубае" className="office__image" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Office;


