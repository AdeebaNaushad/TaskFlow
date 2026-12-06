import { Link } from "react-router-dom";

const stack = ["React", "React Router", "Vite", "JavaScript", "CSS"];

const values = [
  ["Simple first", "Tools should get out of your way, so we keep every screen focused."],
  ["Built to grow", "Clean components and clear structure make new features easy to add."],
  ["Made in the open", "TaskFlow is a learning project, built step by step and shared on GitHub."],
];

const About = () => (
  <section className="wrap section">
    <header className="page-head">
      <h1>About TaskFlow</h1>
      <p className="lead">A project manager built by a developer who wanted to learn React properly.</p>
    </header>

    <div className="prose">
      <h2>Our story</h2>
      <p>
        TaskFlow started as a small task list and is growing into a full product with
        Kanban boards, authentication and a dashboard. Each version is built in public,
        so you can see how a real React application evolves.
      </p>
    </div>

    <h2>What we believe</h2>
    <div className="grid-3">
      {values.map(([title, text]) => (
        <article className="card-box" key={title}>
          <h3>{title}</h3>
          <p className="muted">{text}</p>
        </article>
      ))}
    </div>

    <h2>Built with</h2>
    <div className="row">
      {stack.map((tech) => (
        <span className="tag" key={tech}>{tech}</span>
      ))}
    </div>

    <div className="cta">
      <h2>Want to say hello?</h2>
      <Link to="/contact" className="btn btn-primary btn-lg">Contact us</Link>
    </div>
  </section>
);

export default About;
