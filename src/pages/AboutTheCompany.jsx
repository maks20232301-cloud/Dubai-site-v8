




import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Company from "../components/AboutTheCompany/Company/Company";
import Clients from "../components/AboutTheCompany/Сlients/Clients";
import Team from "../components/AboutTheCompany/Team/Team";

import Navbar from "../components/Navbar/Navbar";
import useWindowSize from "../hooks/useWindowSize";

const AboutTheCompany = () => {

  const { width } = useWindowSize();

  return (
        <>
            {width > 1240 ? <Header /> : <Navbar />} 
            {/* до 1240px мобильное меню, выше десктоп */}

            {/* <Header /> */}
            <Company />
            <Clients />
            <Team />
            <Footer />
        </>
  );
};

export default AboutTheCompany;







// // import React from "react";
// // import Header from "../components/Header";
// // import Footer from "../components/Footer";

// // import styles from '../styles/NotFound.scss';

// // const AboutTheCompany = () => {
// //     return (
// //          
// //     );
// // };

// // export default AboutTheCompany;




// // const AboutTheCompany = () => {
// //   return (

// //      <>
// //       <Header />
// //         <div className="about">
// //             <div className="container">
// //                 <h1 className="title">AboutTheCompany</h1>
// //             </div>
// //         </div>
// //         <CompanyHistory />
// //       <TeamSection />

// //       <Footer />


// //   );
// // };