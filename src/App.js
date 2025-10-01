import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import AboutTheCompany from "./pages/AboutTheCompany";
import Contacts from "./pages/Contacts";
import Object from "./pages/Object";

// import Navbar from "../components/Navbar/Navbar";
// <Navbar />


function App() {
  return (

    <Router>
      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutTheCompany" element={<AboutTheCompany />} />

        <Route path="/Contacts" element={<Contacts />} />
        <Route path="/Object" element={<Object />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;


// import { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";

// import Home from "./pages/Home";

// gsap.registerPlugin(ScrollTrigger);

// function App() {
//   useEffect(() => {
//     const lenis = new Lenis({
//     lerp: 0.1,             // чуть больше, чтобы «догонялка» была быстрее
//     smooth: true,
//     smoothTouch: true,
//     easing: t => t,         // линейное движение
//   });

//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     // интеграция с GSAP ScrollTrigger
//     lenis.on("scroll", ScrollTrigger.update);

//     gsap.ticker.add((time) => {
//       lenis.raf(time * 1000);
//     });
//     gsap.ticker.lagSmoothing(0);
//   }, []);

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
