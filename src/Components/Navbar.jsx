import React, { useState } from 'react';
import './Navbar.css';
import logo from '/logo2.png';

export const Navbar = () => {
  const [active, setActive] = useState('home');

  return (
    <div className='nav-bar'>
      <div className="logo-container">
        <img src={logo} alt="Logo" />
      </div>

      <ul className='navbar-list'>
        <a href='#'> <li  className={active === 'home' ? 'active-nav' : ''} onClick={() => setActive("home")}>Home</li></a>
        <a href='#about'> <li className={active === 'aboutme' ? 'active-nav' : ''} onClick={() => setActive("aboutme")}>About Me</li></a>
        <a href='#myservices'> <li className={active === 'services' ? 'active-nav' : ''} onClick={() => setActive("services")}>Services</li></a>
        <a href='#mywork'>  <li className={active === 'projects' ? 'active-nav' : ''} onClick={() => setActive("projects")}>Projects</li></a>
        <a href='#contact'>  <li className={active === 'contact' ? 'active-nav' : ''} onClick={() => setActive("contact")}>Contact</li></a>
      
      </ul>

      <a href='#contact'><div className='connect-btn'>Connect with me</div></a>
    </div>
  );
};
