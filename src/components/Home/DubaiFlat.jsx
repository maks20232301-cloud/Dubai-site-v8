


// import React, { useEffect, useRef, useState } from "react";
// import "../styles/DubaiFlat.scss";
// import flatImage from "../assets/img/interior-dubai.jpg";

// const DubaiFlat = () => {
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisible(true);
//             observer.disconnect();
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section
//       className={`dubai-flat-section ${visible ? "visible" : ""}`}
//       ref={sectionRef}
//     >
//         <div className="line__inner">
//             <span className="line line1"></span>
//             <span className="line line2"></span>
//             <span className="line line3"></span>
//         </div>
//       <div className="container">
//         <div className="text-wrapper">
//           <h2>Квартира в Дубае</h2>
//           <p>
//             Собственная квартира в Дубае – это возможность жить в одном из самых
//             современных городов мира или получать высокий пассивный доход от инвестиций.
//             ОАЭ занимает первое место в рейтинге наиболее безопасных стран. Инфраструктура
//             премиум-класса, лучшие рестораны и шоппинг моллы, теплый климат, чистые пляжи
//             и яркие развлечения – все это доступно 24/7.
//           </p>
//           <p>
//             Рынок недвижимости Дубая характеризуется стремительными темпами роста,
//             открывая множество инвестиционных перспектив. Устойчивая экономика позволяет
//             инвесторам получать стабильный доход от 15% годовых. Здесь созданы
//             благоприятные условия не только для жизни, но и для успешного ведения бизнеса.
//           </p>
//         </div>
//         <div className="image-wrapper">
//           <img src={flatImage} alt="Квартира в Дубае" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default DubaiFlat;




import React, { useEffect, useRef, useState } from "react";
import "../../styles/DubaiFlat.scss";
import flatImage from "../../assets/img/interior-dubai.jpg";

const DubaiFlat = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`dubai-flat ${isVisible ? "visible" : ""}`}
    >
      <div className="dubai-flat__content">
        <div className="dubai-flat__text">
          <h2>Квартира в Дубае</h2>
          <p>
            Собственная квартира в Дубае – это возможность жить в одном из самых
            современных городов мира или получать высокий пассивный доход от
            инвестиций.
          </p>
          <p>
            Рынок недвижимости Дубая характеризуется стремительными темпами
            роста, открывая множество инвестиционных перспектив.
          </p>
        </div>

        <div className="dubai-flat__image-wrapper">
          {/* Подложка с картинкой внутри */}
          <div className="image-overlay">
            <img src={flatImage} alt="Dubai Flat" className="dubai-flat__image" />
          </div>

          {/* Линии слева */}
          <div className="line__inner left" aria-hidden>
            <span className="line line1"></span>
            <span className="line line2"></span>
            <span className="line line3"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DubaiFlat;


