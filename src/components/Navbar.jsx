import { NavLink } from "react-router-dom";
import './Navbar.css'
import logo from "../assets/logo_dark.svg"
const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={logo} alt="Company Logo" className="companyLogo" />
      <ul className="list-items">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/projects">Projects</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
      <button className="button">Get Started</button>
    </nav>
  );
};

export default Navbar;