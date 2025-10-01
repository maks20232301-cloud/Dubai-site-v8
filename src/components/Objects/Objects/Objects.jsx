


import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Objects.scss";


import villaImg from '../../../assets/img/Objects/Currentobjects/villa.jpg';
import skylineImg from '../../../assets/img/Objects/Currentobjects/skyline.jpg';
import loftImg from '../../../assets/img/Objects/Currentobjects/loft.jpg';

import sold1Img from '../../../assets/img/Objects/Soldobjects/sold1.jpg';
import sold2Img from '../../../assets/img/Objects/Soldobjects/sold2.jpg';
import sold3Img from '../../../assets/img/Objects/Soldobjects/sold3.jpg';

import future1Img from '../../../assets/img/Objects/Futureobjects/future1.jpg';
import future2Img from '../../../assets/img/Objects/Futureobjects/future2.jpg';
import future3Img from '../../../assets/img/Objects/Futureobjects/future3.jpg';


const data = {
  tab1: [
  { 
    id: 1, 
    title: "Skyline Tower", 
    price: "от $350,000", 
    img: skylineImg, 
    description: "Апартаменты в современном жилом комплексе в центре Дубая. Просторные квартиры с панорамными окнами, дизайнерская отделка, умная планировка. Прямо рядом — лучшие рестораны, торговые центры и станции метро. Отличный вариант для жизни и инвестиций." 
  },
  { 
    id: 2, 
    title: "Palm Jumeirah Villa", 
    price: "от $1,200,000", 
    img: villaImg, 
    description: "Роскошная вилла на Palm Jumeirah с видом на море. Просторные комнаты, современный дизайн интерьеров, собственный бассейн и сад. Престижный район с пляжем, ресторанами высокой кухни и бутиками класса люкс. Идеально для элитного отдыха и долгосрочных инвестиций." 
  },
  { 
    id: 3, 
    title: "Downtown Loft", 
    price: "от $500,000", 
    img: loftImg, 
    description: "Современный лофт в центре Дубая с открытой планировкой, панорамными окнами и высококачественной отделкой. В шаговой доступности Бурдж-Халифа, крупные торговые центры и деловые центры города. Отличный выбор для жизни или сдачи в аренду." 
  },
  { 
    id: 4, 
    title: "Skyline Tower", 
    price: "от $350,000", 
    img: skylineImg, 
    description: "Апартаменты в современном жилом комплексе в центре Дубая. Просторные квартиры с панорамными окнами, дизайнерская отделка, умная планировка. Прямо рядом — лучшие рестораны, торговые центры и станции метро. Отличный вариант для жизни и инвестиций." 
  },
  { 
    id: 5, 
    title: "Palm Jumeirah Villa", 
    price: "от $1,200,000", 
    img: villaImg, 
    description: "Роскошная вилла на Palm Jumeirah с видом на море. Просторные комнаты, современный дизайн интерьеров, собственный бассейн и сад. Престижный район с пляжем, ресторанами высокой кухни и бутиками класса люкс. Идеально для элитного отдыха и долгосрочных инвестиций." 
  },
  { 
    id: 6, 
    title: "Downtown Loft", 
    price: "от $500,000", 
    img: loftImg, 
    description: "Современный лофт в центре Дубая с открытой планировкой, панорамными окнами и высококачественной отделкой. В шаговой доступности Бурдж-Халифа, крупные торговые центры и деловые центры города. Отличный выбор для жизни или сдачи в аренду." 
  },
],

tab2: [
  { 
    id: 4, 
    title: "Sold: Marina Bay", 
    price: "Продано", 
    img: sold1Img, 
    description: "Апартаменты в Dubai Marina (уже проданы). Современный комплекс с высококлассной отделкой, просторными кухнями и дизайнерской мебелью. В пешей доступности набережная, рестораны и магазины. Отличный вариант для жизни в престижном районе." 
  },
  { 
    id: 5, 
    title: "Sold: JVC Apartment", 
    price: "Продано", 
    img: sold2Img, 
    description: "Квартира в Jumeirah Village Circle (продано). Охраняемый комплекс с детскими площадками, фитнес-центром и зелёными зонами. Отличный выбор для семьи или инвесторов, ценящих безопасность и комфорт." 
  },
  { 
    id: 6, 
    title: "Sold: Emirates Hills Villa", 
    price: "Продано", 
    img: sold3Img, 
    description: "Элитная вилла в Emirates Hills (продано). Просторные комнаты, частный сад, бассейн и гараж. Престижный район с высокими стандартами безопасности и развитой инфраструктурой. Идеально для жизни премиум-класса." 
  },
],

tab3: [
  { 
    id: 7, 
    title: "Future: Business Bay", 
    price: "от $400,000", 
    img: future1Img, 
    description: "Скоро в продаже — апартаменты в деловом центре Business Bay. Современные квартиры с продуманной планировкой, большие окна и вид на центр города. Вблизи бизнес-центры, рестораны и транспортные узлы. Идеально для инвестиций и жизни в центре." 
  },
  { 
    id: 8, 
    title: "Future: Creek Harbour", 
    price: "от $600,000", 
    img: future2Img, 
    description: "Инвестиционные квартиры в престижном районе Creek Harbour. Просторные квартиры с дизайнерской отделкой, развитая инфраструктура, близость к пляжу и торговым центрам. Отличная возможность для долгосрочных инвестиций и комфортной жизни." 
  },
  { 
    id: 9, 
    title: "Future: Dubai Hills", 
    price: "от $750,000", 
    img: future3Img, 
    description: "Проект вилл в элитном районе Dubai Hills Estate. Просторные дома с современными интерьерами, частными садами и бассейнами. Рядом гольф-клубы, школы и торговые центры. Высокий инвестиционный потенциал и комфорт премиум-класса." 
  },
],

};

const Objects = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };


// ОТПРАВКА С ФОРМЫ
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("/send-message.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        object: selected?.title || "Без объекта",
      }),
    });

    const result = await res.json();
    if (result.success) {
      alert("✅ Заявка отправлена!");
    } else {
      alert("❌ Ошибка: " + result.message);
    }
  } catch (error) {
    console.error("Ошибка:", error);
    alert("❌ Не удалось отправить заявку");
  }

  setSelected(null);
  setFormData({ name: "", phone: "" });
};


  return (
    <section className="object">
      <div className="container">
        {/* Табы */}
        <div className="object__tabs">
          {["tab1", "tab2", "tab3"].map((tab, idx) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? "active" : ""}
            >
              {idx === 0 && "Актуальные объекты"}
              {idx === 1 && "Проданные объекты"}
              {idx === 2 && "Скоро в продаже"}
              {activeTab === tab && (
                <motion.div layoutId="underline" className="underline" />
              )}
            </button>
          ))}
        </div>

        {/* Карточки */}
        <div className="object__grid">
          <AnimatePresence mode="wait">
            {data[activeTab].map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="object__card"
              >
                <img src={item.img} alt={item.title} />
                <div className="object__card-content">
                  <h3>{item.title}</h3>
                  <p className="price">{item.price}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelected(item)}
                  >
                    Подробнее
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Popup */}
        <AnimatePresence>
          {selected && (
            <>
              <motion.div
                className="object__overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
              />
              <motion.div
                className="object__popup"
                initial={{ opacity: 0, scale: 0.8, y: -50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ duration: 0.3 }}
              >
                <h2>{selected.title}</h2>
                <img src={selected.img} alt={selected.title} />
                <p className="description">{selected.description}</p>
                <p className="price">{selected.price}</p>

                {/* Форма */}
                <motion.form
                  className="popup-form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  onSubmit={handleSubmit}
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Телефон"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <button type="submit" className="submit">
                    Оставить заявку
                  </button>
                </motion.form>

                <button className="close" onClick={() => setSelected(null)}>
                  ✕
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Objects;