


// import React, { useEffect, useRef, useState } from "react";
// import "../styles/Team.scss";

// import member1 from "../assets/img/team/member1.jpg";
// import member2 from "../assets/img/team/member1.jpg";
// import member3 from "../assets/img/team/member1.jpg";
// import member4 from "../assets/img/team/member1.jpg";

// const teamMembers = [
//   { img: member1, name: "Иван Иванов", position: "Руководитель проекта" },
//   { img: member2, name: "Мария Петрова", position: "Дизайнер" },
//   { img: member3, name: "Алексей Смирнов", position: "Разработчик" },
//   { img: member4, name: "Ольга Кузнецова", position: "Маркетолог" },
// ];

// const Team = () => {
//   const [visible, setVisible] = useState(false);
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach(entry => {
//           if(entry.isIntersecting) {
//             setVisible(true);
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     if(sectionRef.current) observer.observe(sectionRef.current);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="team" ref={sectionRef}>
//       <div className="container">
//         <h2 className="team-title">Команда профессионалов</h2>
//         <div className="team-grid">
//           {teamMembers.map((member, index) => (
//             <div
//               className={`team-card ${visible ? "visible" : ""}`}
//               key={index}
//               style={{ transitionDelay: `${index * 0.2}s` }}
//             >
//               <img className="team-img" src={member.img} alt={member.name} />
//               <h3 className="team-name">{member.name}</h3>
//               <p className="team-position">{member.position}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Team;






// // отличный вариант на js
// import React, { useEffect, useRef, useState } from "react";
// import "../styles/Team.scss";

// import member1 from "../assets/img/team/member1.jpg";
// import member2 from "../assets/img/team/member1.jpg";
// import member3 from "../assets/img/team/member1.jpg";
// import member4 from "../assets/img/team/member1.jpg";

// const teamMembers = [
//   { img: member1, name: "Иван Иванов", position: "Руководитель проекта" },
//   { img: member2, name: "Мария Петрова", position: "Дизайнер" },
//   { img: member3, name: "Алексей Смирнов", position: "Разработчик" },
//   { img: member4, name: "Ольга Кузнецова", position: "Маркетолог" },
// ];

// const Team = () => {
//   const [titleVisible, setTitleVisible] = useState(false);
//   const [descVisible, setDescVisible] = useState(false);
//   const [cardsVisible, setCardsVisible] = useState([]);

//   const titleRef = useRef(null);
//   const descRef = useRef(null);
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     // Заголовок
//     const titleObserver = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setTitleVisible(true);
//       },
//       { threshold: 0.3 }
//     );
//     if (titleRef.current) titleObserver.observe(titleRef.current);

//     // Описание
//     const descObserver = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setDescVisible(true);
//       },
//       { threshold: 0.3 }
//     );
//     if (descRef.current) descObserver.observe(descRef.current);

//     // Карточки
//     const cardsObserver = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry, idx) => {
//           if (entry.isIntersecting) {
//             setCardsVisible((prev) => {
//               const newState = [...prev];
//               newState[idx] = true;
//               return newState;
//             });
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     cardsRef.current.forEach((card) => {
//       if (card) cardsObserver.observe(card);
//     });

//     return () => {
//       titleObserver.disconnect();
//       descObserver.disconnect();
//       cardsObserver.disconnect();
//     };
//   }, []);

//   return (
//     <section className="team">
//       <div className="container">
//         <h2
//           ref={titleRef}
//           className={`team-title ${titleVisible ? "visible" : ""}`}
//         >
//           Команда профессионалов
//         </h2>

//         <div
//           ref={descRef}
//           className={`team-description ${descVisible ? "visible" : ""}`}
//         >
//           <p>
//             Международное лицензированное агентство <strong>Estate Invest</strong>
//             специализируется на недвижимости для жизни и инвестиций в ОАЭ.
//             Покупка, аренда, продажа – у нас вы получите полное сопровождение сделки,
//             юридическую поддержку и независимую экспертизу.
//           </p>
//           <p>
//             Наша команда работает с 2013 года и сегодня объединяет более 100 экспертов
//             по операциям с недвижимостью, говорящих на 12 языках. Мы знаем каждый аспект
//             рынка Дубая, особенности инфраструктуры и районов, благодаря чему создаем
//             персонализированные предложения, полностью соответствующие пожеланиям клиентов.
//           </p>
//           <div className="team-buttons">
//             <a href="#contact" className="btn contact-btn">
//               Связаться с нами
//             </a>
//             <a
//               href="https://t.me/your_telegram"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="btn telegram-btn"
//             >
//               Telegram
//             </a>
//           </div>
//         </div>

//         <div className="team-grid">
//           {teamMembers.map((member, idx) => (
//             <div
//               key={idx}
//               ref={(el) => (cardsRef.current[idx] = el)}
//               className={`team-card ${cardsVisible[idx] ? "visible" : ""}`}
//               style={{ transitionDelay: `${idx * 0.2}s` }}
//             >
//               <div
//                 className={`team-img-wrapper ${cardsVisible[idx] ? "visible" : ""}`}
//                 style={{ transitionDelay: `${idx * 0.2 + 0.2}s` }}
//               >
//                 <img className="team-img" src={member.img} alt={member.name} />
//               </div>
//               <h3 className="team-name">{member.name}</h3>
//               <p className="team-position">{member.position}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Team;






import React, { useEffect, useRef, useState } from "react";
import "../../styles/Team.scss";

import member1 from "../../assets/img/team/member1.jpg";
import member2 from "../../assets/img/team/member1.jpg";
import member3 from "../../assets/img/team/member1.jpg";
import member4 from "../../assets/img/team/member1.jpg";

const teamMembers = [
  { img: member1, name: "Иван Иванов", position: "Руководитель проекта" },
  { img: member2, name: "Мария Петрова", position: "Дизайнер" },
  { img: member3, name: "Алексей Смирнов", position: "Разработчик" },
  { img: member4, name: "Ольга Кузнецова", position: "Маркетолог" },
];

const Team = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const cardsRef = useRef([]);

  // Функция для последовательного появления карточек
  const revealCards = () => {
    teamMembers.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 200); // задержка между карточками
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === titleRef.current) entry.target.classList.add("visible");
            if (entry.target === descRef.current) entry.target.classList.add("visible");
            if (cardsRef.current.includes(entry.target)) revealCards();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (titleRef.current) observer.observe(titleRef.current);
    if (descRef.current) observer.observe(descRef.current);
    cardsRef.current.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="team">
      <div className="container">
        <h2 ref={titleRef} className="team-title">Команда профессионалов</h2>

        <div ref={descRef} className="team-description">
          <p>
            Международное лицензированное агентство <strong>  Estate Invest  </strong> 
            специализируется на недвижимости для жизни и инвестиций в ОАЭ.
            Покупка, аренда, продажа – у нас вы получите полное сопровождение сделки,
            юридическую поддержку и независимую экспертизу.
          </p>
          <p>
            Наша команда работает с 2013 года и сегодня объединяет более 100 экспертов
            по операциям с недвижимостью, говорящих на 12 языках. Мы знаем каждый аспект
            рынка Дубая, особенности инфраструктуры и районов, благодаря чему создаем
            персонализированные предложения, полностью соответствующие пожеланиям наших клиентов.
          </p>
          <div className="team-buttons">
            <a href="#contact" className="btn contact-btn">Связаться с нами</a>
            <a href="https://t.me/your_telegram" target="_blank" rel="noopener noreferrer" className="btn telegram-btn">Telegram</a>
          </div>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`team-card ${visibleCards.includes(index) ? "visible" : ""}`}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="team-img-wrapper">
                <img className="team-img" src={member.img} alt={member.name} />
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-position">{member.position}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
