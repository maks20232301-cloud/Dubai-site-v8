


// НОРМ
import React, { useEffect, useRef, useState } from "react";
import "../../styles/PopularDistricts.scss";

import district1 from "../../assets/img/popular-districts/district1.jpg";
import district2 from "../../assets/img/popular-districts/district2.jpg";
import district3 from "../../assets/img/popular-districts/district3.jpg";
import district4 from "../../assets/img/popular-districts/district4.jpg";
import district5 from "../../assets/img/popular-districts/district5.jpg";
import district6 from "../../assets/img/popular-districts/district6.jpg";

const districts = [
  { img: district1, name: "Район 1", link: "/district/1" },
  { img: district2, name: "Район 2", link: "/district/2" },
  { img: district3, name: "Район 3", link: "/district/3" },
  { img: district4, name: "Район 4", link: "/district/4" },
  { img: district5, name: "Район 5", link: "/district/5" },
  { img: district6, name: "Район 6", link: "/district/6" },
];

const PopularDistricts = () => {
  const [linesVisible, setLinesVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll(".district-card");

    // IntersectionObserver для всех карточек
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cards.forEach((card, index) => {
              card.style.animation = `fadeInUp 0.8s ease forwards`;
              card.style.animationDelay = `${index * 0.2}s`; // поочередное появление
            });

            // Линии снизу — наблюдаем за нижней строкой
            const lastCards = Array.from(cards).slice(-3);
            lastCards.forEach((card) => {
              if (entry.target === card) {
                setLinesVisible(true);
              }
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="popular-districts" ref={sectionRef}>
      <div className="container">
        <h2 className="districts-title">Популярные районы</h2>
        <div className="districts-grid">
          {districts.map((district, index) => (
            <a href={district.link} className="district-card" key={index}>
              <img className="district-img" src={district.img} alt={district.name} />
              <h3 className="district-name">{district.name}</h3>
            </a>
          ))}
        </div>
      </div>

      <div className="lines-wrapper">
        <div className={`line big ${linesVisible ? "animate" : ""}`}></div>
        <div className={`line small-1 ${linesVisible ? "animate" : ""}`}></div>
        <div className={`line small-2 ${linesVisible ? "animate" : ""}`}></div>
      </div>
    </section>
  );
};

export default PopularDistricts;