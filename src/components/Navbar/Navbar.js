import React, { useState } from "react";
import { BsJournal, BsBriefcase } from "react-icons/bs";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { RiServiceLine, RiContactsLine } from "react-icons/ri";
import { VscFolderOpened } from "react-icons/vsc";
import { FiDownload } from "react-icons/fi";

const items = [
  ["#home", <AiOutlineHome />, "Home"],
  ["#about", <AiOutlineUser />, "About"],
  ["#work", <BsBriefcase />, "Experience"],
  ["#portfolio", <VscFolderOpened />, "Projects"],
  ["#expirence", <BsJournal />, "Skills"],
  ["#service", <RiServiceLine />, "Services"],
  ["#contact", <RiContactsLine />, "Contact"],
];

const Navbar = ({ profile }) => {
  const [active, setActive] = useState("#home");
  return (
    <>
    <div className="topbar">
      <a href="#home" className="logo">{profile.name.split(" ").map((w) => w[0]).join("")}<span className="gradient">.</span></a>
      {profile.resume && <a href={profile.resume} download={`${profile.name.replace(/ /g, "_")}_Resume.pdf`} className="btn btn-primary"><FiDownload /> Resume</a>}
    </div>
    <nav className="dock">
      {items.map(([href, icon, label]) => (
        <a key={href} href={href} aria-label={label} title={label} onClick={() => setActive(href)} className={active === href ? "active" : ""}>
          {icon}
        </a>
      ))}
    </nav>
    </>
  );
};

export default Navbar;
