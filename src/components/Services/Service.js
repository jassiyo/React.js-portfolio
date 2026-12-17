import React from "react";
import { GiCheckMark } from "react-icons/gi";
import { tilt } from "../../tilt";

const Service = ({ services }) => (
  <section id="service" className="container">
    <span className="eyebrow">What I offer</span>
    <h2 className="title">Services</h2>
    <div className="threeCol">
      {services.map((s, i) => (
        <article key={i} className="card serviceCard" {...tilt()}>
          <h3>{s.title}</h3>
          <ul>
            {s.items.map((item, k) => (
              <li key={k}><GiCheckMark className="skillIcon" />{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Service;
