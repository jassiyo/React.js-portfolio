import React from "react";
import { tilt } from "../../tilt";

const Expirence = ({ skills }) => (
  <section id="expirence" className="container">
    <span className="eyebrow">What I work with</span>
    <h2 className="title">Skills</h2>
    <div className="threeCol">
      {skills.map((g, i) => (
        <article key={i} className="card skillCard" {...tilt(8)}>
          <h3>{g.title}</h3>
          <div className="tags">
            {g.items.map((s, k) => <span key={k}>{s}</span>)}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Expirence;
