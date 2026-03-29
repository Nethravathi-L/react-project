// import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Digit from "./components/Digit";
import Features from "./components/Features";
import Impact from "./components/Impact";
import Testimonials from "./components/Testimonials";
// import Latest from "./components/Latest";
// import Supporters from "./components/Supporters";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      {/* <Navbar /> */}
      <Hero />
      <Impact />
       <Features />
       <Testimonials/>
       <Digit/>
       <Footer/>
      {/* <Stats />
     
      
      <Digit />
      <Latest />
      <Supporters />
      <Footer /> */}
    </>
  );
}

export default App;