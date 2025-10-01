


import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contacts from "../components/Contacts/Contacts/Contacts";
import Office from "../components/Contacts/Office/Office";

// import CompanyHistory from "./components/CompanyHistory/CompanyHistory";
// import TeamSection from "./components/TeamSection/TeamSection";

import Navbar from "../components/Navbar/Navbar";
import useWindowSize from "../hooks/useWindowSize";

const AboutTheCompany = () => {

  const { width } = useWindowSize();

  return (
    <>
    {width > 1240 ? <Header /> : <Navbar />} 
      {/* до 1240px мобильное меню, выше десктоп */}


    {/* <Header /> */}
    <Contacts />
    <Office />
    <Footer />
    </>
  );
};



export default AboutTheCompany;