import React from "react";
import "./Hero.css";
import darkArrow from "../../../public/images/dark-arrow.png";

export default function Hero() {
  return (
    <div className="hero container">
      <div className="heroText">
        <h1>We Ensure better education for a better world</h1>
        <p>
          Our cutting-edge curriculem is designed to empower students with the
          knowledge and skills they need to succeed in a rapidly changing world
        </p>
        <button className="btn">
          Explore more <img src={darkArrow} alt="" />
        </button>
      </div>
    </div>
  );
}
