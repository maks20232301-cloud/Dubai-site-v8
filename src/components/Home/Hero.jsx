

// import dubaiImg from '../assets/img/dubai.jpg';
import "../../styles/Hero.scss";
import dubaiImg from '../../assets/img/dubai2.jpg';

import img1 from '../../assets/img/dubai_1.jpg';
import img2 from '../../assets/img/dubai_2.jpg';

import React, { useEffect, useState } from "react";


function Hero() {

   const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 400); // небольшая задержка для плавности
  }, []);


  return (
    <section className="hero" style={{ background: `url(${dubaiImg}) center/cover no-repeat` }}>
      <div className="hero__overlay"></div>

        <div className="container">

          <div className="hero__content">
              <div className="hero__left">
                  <h1>Недвижимость в Дубае</h1>
                    <p>Элитные квартиры и виллы в лучших районах города</p>
                </div>

                <div className="hero__right">
                  <div className="hero__img">

                            <img
                      className={`img1 ${loaded ? "loaded" : ""}`}
                      src={img1}
                      alt="Квартира 1"
                    />
                    <img
                      className={`img2 ${loaded ? "loaded" : ""}`}
                      src={img2}
                      alt="Квартира 2"
                    />



                    {/* <img src={img1} alt="Квартира 1" />
                    <img src={img2} alt="Квартира 2" /> */}
                  </div>
                </div>

          </div>


          <div className="wrapper-btn">
              <a href="/catalog" className="hero__btn">
                Смотреть каталог
            </a>
          </div>

        </div>
        {/* container */}


    </section>
  );
}

export default Hero;