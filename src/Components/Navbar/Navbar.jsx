import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link } from "react-scroll";
import logo from "../../../public/images/logo.png";
import menu_icon from "../../../public/images/menu-icon.png";
export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);
  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }
  return (
    <nav className={`container ${sticky ? "dark-nav" : ""}`}>
      <img src={logo} alt="" className="logo" />
      <ul className={`${menuOpen ? "hide_menu" : ""}`}>
        <li>
          <Link smooth={true} offset={0} duration={500} to="hero">
            Home
          </Link>
        </li>
        <li>
          <Link smooth={true} offset={-260} duration={500} to="programs">
            Program
          </Link>
        </li>
        <li>
          <Link smooth={true} offset={-150} duration={500} to="about">
            About us
          </Link>
        </li>
        <li>
          <Link smooth={true} offset={-260} duration={500} to="campus">
            Campus
          </Link>
        </li>
        <li>
          <Link smooth={true} offset={-260} duration={500} to="Testimonials">
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            smooth={true}
            offset={-240}
            duration={500}
            to="contact"
            className="btn"
          >
            Contact us
          </Link>
        </li>
      </ul>
      <img src={menu_icon} className="menu_icon" alt="" onClick={toggleMenu} />
    </nav>
  );
}
