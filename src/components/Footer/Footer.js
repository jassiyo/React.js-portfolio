import React from "react";
import { BsLinkedin, BsGithub } from "react-icons/bs";

const links = [["#home", "Home"], ["#about", "About"], ["#work", "Experience"], ["#portfolio", "Projects"], ["#expirence", "Skills"], ["#service", "Services"], ["#contact", "Contact"]];

const Footer = ({ profile }) => (
  <footer className="footer">
    <a href="#home" className="footerLogo gradient">{profile.name}</a>
    <ul className="permalinks">
      {links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
    </ul>
    <div className="socials">
      {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>}
      {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BsGithub /></a>}
    </div>
    <small>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
  </footer>
);

export default Footer;
