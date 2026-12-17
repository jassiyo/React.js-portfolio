import React from "react";
import { BsAward, BsSpeedometer2, BsStar } from "react-icons/bs";
import { AiOutlineUser } from "react-icons/ai";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { VscFolderOpened } from "react-icons/vsc";
import { tilt } from "../../tilt";

// Icon names usable from the admin panel.
const icons = { award: BsAward, building: HiOutlineBuildingOffice2, user: AiOutlineUser, speed: BsSpeedometer2, folder: VscFolderOpened, star: BsStar };

const About = ({ stats, about }) => (
  <section id="about" className="container">
    <span className="eyebrow">Get to know</span>
    <h2 className="title">About Me</h2>
    <div className="aboutGrid">
      {stats.map((s, i) => {
        const Icon = icons[s.icon] || BsStar;
        return (
          <article key={i} className="card statCard" {...tilt()}>
            <span className="statIcon"><Icon /></span>
            <h3>{s.value}</h3>
            <small>{s.title}</small>
          </article>
        );
      })}
    </div>
    <p className="aboutText card">{about}</p>
  </section>
);

export default About;
