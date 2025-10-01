import React from "react";
import "./Company.scss";
import { motion } from "framer-motion";
import companyImg from "../../../assets/img/company/company.jpg";

const Company = () => {
  return (
    <section className="company">
      <div className="company__container">
        {/* Левая часть — текст */}
        <motion.div
          className="company__left"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1 className="company__title">Компания Estate Invest</h1>
          <p className="company__desc">
            Estate Invest помогает решить любые вопросы с зарубежной
            недвижимостью для жизни и инвестиций в ОАЭ, Турции и на Бали.
          </p>
          <p className="company__desc">
            Наши офисы находятся в 5 городах мира. В Estate Invest Turkey и
            Estate Invest Dubai мы предлагаем клиентам объекты от застройщиков
            (без комиссии) и проверенные и надежные варианты на вторичном рынке.
            Инвесторам в недвижимость помогаем выбрать наиболее прибыльные
            объекты. Гарантируем их последующую продажу либо находим арендаторов,
            обеспечивая необходимый уровень доходности квартиры или офиса.
          </p>
          <p className="company__desc">
            На сайте Estate Invest собраны все актуальные квартиры от застройщика
            в Алании, Стамбуле, Мерсине, Дубае, Абу-Даби, Бали, а также объекты
            от хозяев и агентств недвижимости. В Estate Invest мы занимаемся не
            только продажей от застройщика, но так же работой со вторичным
            рынком, долгосрочной и посуточной арендой, управлением
            недвижимостью, дизайн-проектами, ремонтами и комплектацией объектов.
          </p>
          <p className="company__desc">
            Запутались в многообразии вариантов в каталоге? Не беда. Ведь
            необходимую информацию вам сообщит агент по недвижимости Estate
            Invest Алания / Мерсин / Стамбул / Дубай / Бали.
          </p>
        </motion.div>

        {/* Правая часть — фото */}
        <motion.div
          className="company__right"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <div className="company__image-wrapper">
            <div className="company__image-overlay"></div>
            <img
              src={companyImg}
              alt="Компания Estate Invest"
              className="company__image"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Company;