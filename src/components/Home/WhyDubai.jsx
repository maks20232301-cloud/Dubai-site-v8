


import React from "react";
import { useInView } from "react-intersection-observer";
import "../../styles/WhyDubai.scss";



import Icon1 from "../../assets/img/icon1";
import Icon2 from "../../assets/img/icon2";
import Icon3 from "../../assets/img/icon3";
import Icon4 from "../../assets/img/icon4";
import Icon5 from "../../assets/img/icon5";
import Icon6 from "../../assets/img/icon6";

const WhyDubai = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const reasons = [
    {
      icon: <Icon1 width={64} height={64} fill="#fff01dff" />,
      title: "Стабильная экономика",
      description: "Устойчивый рост, низкая инфляция и стабильный курс валюты"
    },
    {
      icon: <Icon2 width={64} height={64} fill="#fff01dff" />,
      title: "Гибкое налогообложение",
      description: "Отсутствие ежегодного налога на недвижимость и на доход от аренды"
    },
    {
      icon: <Icon3 width={64} height={64} fill="#fff01dff" />,
      title: "Комфортная жизнь",
      description: "Первоклассный сервис, великолепные виды и разнообразие развлечений"
    },
    {
      icon: <Icon4 width={64} height={64} fill="#fff01dff" />,
      title: "Выгодные инвестиции",
      description: "Доходность от аренды до 45% при правильном выборе объекта"
    },
    {
      icon: <Icon5 width={64} height={64} fill="#fff01dff" />,
      title: "Современные комплексы",
      description: "Прогрессивные технологии строительства и продуманные планировки"
    },
    {
      icon: <Icon6 width={64} height={64} fill="#fff01dff" />,
      title: "Виза резидента",
      description: "Возможность получения визы на 3 года при покупке недвижимости от $205,000"
    }
  ];

  return (
    <section className="why-dubai" ref={ref}>
      <div className="why-dubai__container">
        <h2 className={`why-dubai__title ${inView ? "visible" : ""}`}>
          Почему выбирают Дубай
        </h2>
        <div className="why-dubai__cards">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`why-dubai__card ${inView ? "visible" : ""}`}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="why-dubai__icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyDubai;