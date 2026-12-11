import { profile, summary, experience, skills, education } from '../data/profile';
import { projects } from '../data/projects';

export const Header = () => (
  <header className="site-header">
    <div className="wrap">
      <a className="brand" href="#inicio">{profile.name}</a>
      <nav aria-label="Principal">
        <a href="#proyectos">Proyectos</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </div>
  </header>
);

export const Intro = () => (
  <div className="wrap intro" id="inicio">
    <p className="kicker">{profile.role} · {profile.city}</p>
    <h1>
      Hago software<br />que <em>funciona</em> y<br />se entiende.
    </h1>
    <p className="lead">
      Trabajo con React, Node y Java. Vengo del mundo del QA, así que cuido tanto el código
      como la forma en que falla.
    </p>
  </div>
);

export const ProjectIndex = () => (
  <div className="wrap">
    <section className="sec" id="proyectos" aria-labelledby="proyectos-title">
      <div className="sec-head">
        <h2 id="proyectos-title">Índice de proyectos</h2>
        <span>{projects.length} proyectos · todos con código abierto</span>
      </div>
      <ol className="index" aria-label="Índice de proyectos">
        {projects.map((p, i) => (
          <li className={`row${p.minor ? ' minor' : ''}`} key={p.name}>
            <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <span className="stk">{p.stack}</span>
            <span className="acts">
              {p.live && <a href={p.live}>En vivo<span className="sr-only">: {p.name}</span></a>}
              <a href={p.repo}>Código<span className="sr-only">: {p.name}</span></a>
            </span>
          </li>
        ))}
      </ol>
    </section>
  </div>
);

export const About = () => (
  <div className="wrap">
    <section className="sec" id="sobre-mi" aria-labelledby="sobre-title">
      <div className="sec-head"><h2 id="sobre-title">Sobre mí</h2></div>
      <div className="about">
        <div>
          {summary.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <dl>
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="sub-title">Experiencia</h3>
      <ol className="xp" aria-label="Experiencia">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}-${job.role}`}>
            <span className="xp-when">{job.period}</span>
            <div>
              <h4>{job.role}</h4>
              <p className="xp-co">{job.company}</p>
              <ul>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="sub-title">Formación</h3>
      <dl className="edu">
        <dt>Carrera</dt>
        <dd>{education.degree}</dd>
        <dt>Cursos</dt>
        <dd>{education.courses.join(' · ')}</dd>
        <dt>Idiomas</dt>
        <dd>{education.languages}</dd>
      </dl>
    </section>
  </div>
);

export const Contact = () => {
  const main = profile.email
    ? { href: `mailto:${profile.email}`, label: profile.email }
    : { href: profile.github, label: 'github.com/mariano115' };
  return (
    <div className="wrap">
      <section className="sec contact" id="contacto" aria-labelledby="contacto-title">
        <p className="kicker" id="contacto-title">Contacto</p>
        <a className="big" href={main.href}>{main.label}</a>
        <div className="soc">
          <a href={profile.github}>GitHub</a>
          {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
        </div>
      </section>
    </div>
  );
};

export const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">© {profile.name} · Publicado en AWS Amplify</div>
  </footer>
);
