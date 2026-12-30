import { Fragment, useEffect, useState } from 'react';
import photo from './assets/photo.jpg';
import { email, links, roles, facts, jobs, projects, skills } from './data.js';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const External = ({ href, children }) => <a href={href} target="_blank" rel="noopener">{children}</a>;

function Typing() {
  const [s, setS] = useState({ i: 0, n: roles[0].length, d: -1 });
  useEffect(() => {
    if (calm()) return;
    const full = s.n === roles[s.i].length;
    const wait = full && s.d < 0 ? 1600 : s.d > 0 ? 80 : 40;
    const id = setTimeout(() => setS(({ i, n, d }) => {
      if (d > 0 && n === roles[i].length) return { i, n, d: -1 };
      if (d < 0 && n === 0) return { i: (i + 1) % roles.length, n: 0, d: 1 };
      return { i, n: n + d, d };
    }), wait);
    return () => clearTimeout(id);
  }, [s]);
  return <div className="role">{roles[s.i].slice(0, s.n)}</div>;
}

function useReveal() {
  useEffect(() => {
    if (calm()) return;
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        observer.unobserve(e.target);
      }
    }), { rootMargin: '0px 0px -60px' });
    document.querySelectorAll('section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <div className="w">
      <nav>
        {['Experience', 'Projects', 'Skills', 'Contact'].map((x) => <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}
      </nav>
      <header>
        <img className="me" src={photo} alt="Suraj Yadav" width="220" height="220" />
        <h1>Suraj Yadav builds Java applications, from database to screen.</h1>
        <Typing />
        <p>Java full-stack developer in New Delhi. I’ve built booking workflows for a national railway reservation system, and I’m now building AI-driven product management tooling.</p>
        <a className="btn" href={`mailto:${email}`}>Email me</a>
        <External href={links.linkedin}>View LinkedIn</External>
        <div className="facts">
          {facts.map(([big, text]) => <div key={big}><b>{big}</b>{text}</div>)}
        </div>
        <div className="train" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="track" aria-hidden="true" />
      </header>
      <section id="experience">
        <h2>Experience</h2>
        <div className="route">
          {jobs.map(([title, when, text]) => (
            <div className="stop" key={title}><h3>{title}</h3><small>{when}</small>{text}</div>
          ))}
        </div>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <div className="proj">
          {projects.map(([title, stack, text]) => (
            <article key={title}><h3>{title}</h3><small>{stack}</small>{text}</article>
          ))}
        </div>
      </section>
      <section id="skills">
        <h2>Skills</h2>
        <dl>
          {skills.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
          <dt>Practice</dt>
          <dd><External href={links.leetcode}>Data structures and algorithms on LeetCode</External></dd>
        </dl>
      </section>
      <section id="contact">
        <h2>Let’s talk about your team</h2>
        <a className="btn" href={`mailto:${email}`}>Email me</a>
        <External href={links.github}>View GitHub</External>
      </section>
      <footer>Suraj Yadav, New Delhi, India</footer>
    </div>
  );
}
