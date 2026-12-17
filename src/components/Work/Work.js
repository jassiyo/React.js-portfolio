import React from "react";
import { tilt } from "../../tilt";

const Work = ({ experience, education }) => (
  <section id="work" className="container">
    <span className="eyebrow">Where I've worked</span>
    <h2 className="title">Experience</h2>
    <div className="timeline">
      {experience.map((j, i) => (
        <article key={i} className="card job" {...tilt(4)}>
          <div className="jobHead">
            <div>
              <h3>{j.company}</h3>
              <p className="jobRole">{j.role}</p>
            </div>
            <small>{j.when}</small>
          </div>
          <ul>
            {j.points.map((p, k) => <li key={k}>{p}</li>)}
          </ul>
        </article>
      ))}
    </div>

    {education.length > 0 && (
      <>
        <h3 className="subTitle">Education &amp; Certifications</h3>
        <div className="twoCol">
          {education.map((e, i) => (
            <article key={i} className="card" {...tilt()}>
              <h3>{e.name}</h3>
              <p className="jobRole">{e.what}</p>
              <small className="muted">{e.extra}</small>
            </article>
          ))}
        </div>
      </>
    )}
  </section>
);

export default Work;
