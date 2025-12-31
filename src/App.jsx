import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Programs from "./Components/Programs/Programs";
import Title from "./Components/Title/Title";
import About from "./Components/About/About";
import Campus from "./Components/Campus/Campus";
import Testimonials from "./Components/Testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer";
export default function App() {
  const [playState, setPlayState] = React.useState(false);
  return (
    <div>
      <Navbar></Navbar>
      <Hero></Hero>
      <div className="container">
        <Title title={"Our Program"} subtitle={"What We Offer"}></Title>
        <Programs></Programs>
        <About setPlayState={setPlayState}></About>
        <Title title={"Gallery"} subtitle={"Campus Photos"}></Title>
        <Campus></Campus>
        <Title title={"TestIMONIALS"} subtitle={"What Student Says"}></Title>
        <Testimonials></Testimonials>
        <Title title={"Contact Us"} subtitle={"Get In Touch"}></Title>
        <Contact></Contact>
        <Footer></Footer>
      </div>
      <VideoPlayer
        playState={playState}
        setPlayState={setPlayState}
      ></VideoPlayer>
    </div>
  );
}
