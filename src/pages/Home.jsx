import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import Hero from "../components/Home/Hero";
import Marquee from "../components/Home/Marquee";
import WhyDubai from "../components/Home/WhyDubai";
import CurrentProjects from "../components/Home/CurrentProjects";
import PopularDistricts from "../components/Home/PopularDistricts";
import Team from "../components/Home/Team";
import Stats from "../components/Home/Stats";
import DubaiFlat from "../components/Home/DubaiFlat";
import ContactForm from "../components/Home/ContactForm";

import Navbar from "../components/Navbar/Navbar";
import useWindowSize from "../hooks/useWindowSize";


function Home() {
  const { width } = useWindowSize();

  return (
    <>

      {width > 1240 ? <Header /> : <Navbar />} 
      {/* до 1240px мобильное меню, выше десктоп */}

      {/* <Header /> */}
      <Hero />
      <Marquee />
      <WhyDubai />
      <CurrentProjects />
      <PopularDistricts />
      <Team />
      <Stats />
      <DubaiFlat />
      <ContactForm />
      <Footer />
    </>
  );
}

export default Home;