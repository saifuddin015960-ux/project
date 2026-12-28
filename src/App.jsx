import React, { useState } from "react";

import Navbar from "./compounent/Navbar";
import HeroSection from "./compounent/HeroSection";
import Category from "./compounent/Category";
import Cards from "./compounent/Cards";
import Footer from "./compounent/Footer";
const App = () => {
  
  return (
    <>
      <div className=" bg-[#F7F3E9] overflow-hidden ">
        <Navbar />
        <HeroSection />
        <Category />
        <Cards />
        <Footer />
      </div>
    </>

  );
};

export default App;

