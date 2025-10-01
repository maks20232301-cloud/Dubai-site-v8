// CurrentProjects.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../../styles/CurrentProjects.scss";

import project1 from "../../assets/img/project1.jpg";
import project2 from "../../assets/img/project2.jpg";
import project3 from "../../assets/img/project3.jpg";
import project4 from "../../assets/img/project4.jpg";
import project5 from "../../assets/img/project5.jpg";
import project6 from "../../assets/img/project6.jpg";
import project7 from "../../assets/img/project7.jpg";
import project8 from "../../assets/img/project8.jpg";

const projects = [
  { img: project1, title: "Проект 1", description: "Описание проекта 1" },
  { img: project2, title: "Проект 2", description: "Описание проекта 2" },
  { img: project3, title: "Проект 3", description: "Описание проекта 3" },
  { img: project4, title: "Проект 4", description: "Описание проекта 4" },
  { img: project5, title: "Проект 5", description: "Описание проекта 5" },
  { img: project6, title: "Проект 6", description: "Описание проекта 6" },
  { img: project7, title: "Проект 7", description: "Описание проекта 7" },
  { img: project8, title: "Проект 8", description: "Описание проекта 8" },
];

const CurrentProjects = () => {
  return (
    <section className="creative-carousal--hero">
      <div className="container">
        {/* Заголовок с отдельным классом */}
        <h2 className="projects-title">Актуальные объекты</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={3}
          centeredSlides={true}
          spaceBetween={0}
          loop={true}
          autoplay={{ delay: 9500, disableOnInteraction: false }}
          navigation
          pagination={{ type: "progressbar" }}
          breakpoints={{
            1024: { slidesPerView: 3 },
            768: { slidesPerView: 2 },
            640: { slidesPerView: 1 },
            320: { slidesPerView: 1 },
          }}
          onSlideChange={(swiper) => {
            swiper.slides.forEach((slide) => {
              const img = slide.querySelector("img");
              if (slide.classList.contains("swiper-slide-active")) {
                img.style.filter = "brightness(1)";
                img.style.transform = "scale(1.05)";
              } else {
                img.style.filter = "brightness(0.5)";
                img.style.transform = "scale(0.95)";
              }
            });
          }}
          onInit={(swiper) => {
            swiper.slides.forEach((slide) => {
              const img = slide.querySelector("img");
              if (!slide.classList.contains("swiper-slide-active")) {
                img.style.filter = "brightness(0.5)";
                img.style.transform = "scale(0.95)";
              }
            });
          }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="inner">
                <img
                  src={project.img}
                  alt={project.title}
                  style={{
                    height: "700px",
                    width: "auto",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
                <div className="inner__text">
                  <h2 className="slide__title">{project.title}</h2>
                  <p className="slide__text">{project.description}</p>
                  <a className="slide__link" href="#">Подробнее</a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CurrentProjects;
