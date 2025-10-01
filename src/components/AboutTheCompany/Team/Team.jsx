


// import React from "react";
// import "./Team.scss";
// import { motion } from "framer-motion";

// const Team = () => {
//     return (
//          <section className="team">
//             <div className="container">

//             </div>
//         </section>
//     );
// };

// import { motion } from "framer-motion";
// import "./Team.scss";

// const teamMembers = [
//   { name: "Виталий", role: "Руководитель компании" },
//   { name: "Виктория", role: "Руководитель отдела продаж" },
//   { name: "Татьяна", role: "Руководитель информационного отдела" },
//   { name: "Яна", role: "Специалист по маркетингу" },
//   { name: "Сергей", role: "Эксперт по продажам недвижимости" },
//   { name: "Римма", role: "Эксперт по продажам недвижимости" },
//   { name: "Вера", role: "Эксперт по продажам недвижимости" },
//   { name: "Виктория", role: "Эксперт по продажам недвижимости" },
// ];

// export default function Team() {
//   return (
//     <section className="team">
//         <div className="container">
//             <div className="team__container">
//                 <h2 className="team__title">Наша команда</h2>
//                 <div className="team__grid">
//                 {teamMembers.map((member, index) => (
//                     <motion.div
//                     key={index}
//                     className="team__card"
//                     initial={{ opacity: 0, y: 60 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: false, amount: 0.3 }}
//                     transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
//                     whileHover={{ scale: 1.05 }}
//                     >
//                     <div className="team__overlay"></div>
//                     <div className="team__content">
//                         <h3>{member.name}</h3>
//                         <p>{member.role}</p>
//                     </div>
//                     </motion.div>
//                 ))}
//                 </div>
//             </div>
//           </div>
//     </section>
//   );
// }



import { motion } from "framer-motion";
import "./Team.scss";

import vitaliy from "../../../assets/img/company/team/team1.jpg";
import viktoria from "../../../assets/img/company/team/team2.jpg";
import tatyana from "../../../assets/img/company/team/team3.jpg";
import yana from "../../../assets/img/company/team/team4.jpg";
import sergey from "../../../assets/img/company/team/team5.png";
import rimma from "../../../assets/img/company/team/team6.png";
import vera from "../../../assets/img/company/team/team7.png";
import viktoria2 from "../../../assets/img/company/team/team8.png";

const teamMembers = [
  { name: "Виталий", role: "Руководитель компании", img: vitaliy },
  { name: "Виктория", role: "Руководитель отдела продаж", img: viktoria },
  { name: "Татьяна", role: "Руководитель информационного отдела", img: tatyana },
  { name: "Яна", role: "Специалист по маркетингу", img: yana },
  { name: "Сергей", role: "Эксперт по продажам недвижимости", img: sergey },
  { name: "Римма", role: "Эксперт по продажам недвижимости", img: rimma },
  { name: "Вера", role: "Эксперт по продажам недвижимости", img: vera },
  { name: "Виктория", role: "Эксперт по продажам недвижимости", img: viktoria2 },
];

export default function Team() {
  return (
    <section className="team">
      <div className="container">
        <h2 className="team__title">Наша команда</h2>
        <div className="team__grid">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="team__card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="team__overlay"></div>

              <div className="team__image-wrapper">
                <img src={member.img} alt={member.name} className="team__image" />
              </div>

              <div className="team__content">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
