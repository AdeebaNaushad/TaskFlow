import { Link } from "react-router-dom";

const features = [
  ["📋", "Kanban boards", "Drag work through To Do, In Progress and Done columns."],
  ["🔎", "Search and filter", "Find any task instantly by title, priority or status."],
  ["🏷️", "Tags and priorities", "Colour-coded priorities and tags keep tasks easy to scan."],
  ["📅", "Due dates", "Overdue tasks are highlighted so nothing slips through."],
  ["👥", "Assignees", "Give every task an owner and see who is doing what."],
  ["🌙", "Dark mode", "A comfortable theme for late-night work sessions."],
];

const Features = () => (
  <section className="wrap section">
    <header className="page-head">
      <h1>Features</h1>
      <p className="lead">Powerful where it matters, simple everywhere else.</p>
    </header>

    <div className="grid-3">
      {features.map(([icon, title, text]) => (
        <article className="card-box" key={title}>
          <span className="icon">{icon}</span>
          <h3>{title}</h3>
          <p className="muted">{text}</p>
        </article>
      ))}
    </div>

    <div className="cta">
      <h2>Try it yourself</h2>
      <Link to="/signup" className="btn btn-primary btn-lg">Get started free</Link>
    </div>
  </section>
);

export default Features;
