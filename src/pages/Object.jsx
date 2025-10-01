


import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// import styles from '../styles/NotFound.scss';
import Objects from "../components/Objects/Objects/Objects";
import ContactForm from "../components/Home/ContactForm";

import Navbar from "../components/Navbar/Navbar";
import useWindowSize from "../hooks/useWindowSize";

const Object = () => {

    const { width } = useWindowSize();

    return (
         <>
        {width > 1240 ? <Header /> : <Navbar />} 
        {/* до 1240px мобильное меню, выше десктоп */}

      {/* <Header /> */}
      <Objects />
      <ContactForm />
      <Footer />
        </>
    );
};

export default Object;