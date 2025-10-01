



import React, { useEffect, useRef, useState } from "react";
import "../../styles/Stats.scss";

const stats = [
  { id: 1, value: 5500, label: "Объектов недвижимости" },
  { id: 2, value: 400, label: "Проданных квартир" },
  { id: 3, value: 82, label: "Проверенных застройщиков", }
];

const Stats = () => {
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const intervals = stats.map((stat, index) => {
      const stepTime = 20; // ms между увеличением числа
      const increment = Math.ceil(stat.value / (3000 / stepTime)); // 2 секунды анимации

      return setInterval(() => {
        setCounts((prev) => {
          const newCounts = [...prev];
          if (newCounts[index] < stat.value) {
            newCounts[index] = Math.min(newCounts[index] + increment, stat.value);
          }
          return newCounts;
        });
      }, stepTime);
    });

    return () => intervals.forEach((i) => clearInterval(i));
  }, [visible]);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={stat.id}>
              <h3 className="stat-value">{counts[index].toLocaleString()}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
