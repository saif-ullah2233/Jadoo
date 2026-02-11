import React from "react"
import { Container } from "./components/container"
import HeroSection from "./components/Herosection"
import Catagory from "./components/Catagory";
import { Topdestination } from "./components/Topdestination";
import { TravelSection } from "./components/Travelsection";
import TestimonialSection from "./components/Testimonialsection";
import { LogoSection } from "./components/Logosection";
import SubscribeSection from "./components/SubscribeSection";
import { Footer } from "./components/Footer";

function App() {


  return (
    <>
   <div>
    <div>
      <HeroSection />
    </div>
    <Container />
   </div>
      <div className="min-h-screen w-full bg-white font-['Poppins',sans-serif]">
         
         <main className="w-full max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8">
           <Catagory />
           <Topdestination />
           <TravelSection />
           <TestimonialSection />
           <LogoSection />
           <SubscribeSection />
         </main>
         <Footer />
       </div>
    </>
  )
}

export default App
