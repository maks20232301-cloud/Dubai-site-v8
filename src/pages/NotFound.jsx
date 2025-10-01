import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import styles from '../styles/NotFound.scss';

import NotFoundComponent from "../components/NotFound/NotFound";

import Navbar from "../components/Navbar/Navbar";
import useWindowSize from "../hooks/useWindowSize";

const NotFound = () => {

    const { width } = useWindowSize();
    
    return (
         <>
        {width > 1240 ? <Header /> : <Navbar />} 
      {/* до 1240px мобильное меню, выше десктоп */}


      {/* <Header /> */}
      <NotFoundComponent />
      <Footer />
        </>
    );
};

export default NotFound;