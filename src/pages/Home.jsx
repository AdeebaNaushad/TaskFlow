import { Link } from "react-router-dom";

const board = [
  ["To Do", "todo", ["Design landing page", "Write API docs"]],
  ["In Progress", "doing", ["Build auth flow"]],
  ["Done", "done", ["Set up repo", "Pick tech stack"]],
];

const highlights = [
  ["📋", "Kanban boards", "See every task as a card and move it from To Do to Done."],
  ["⚡", "Fast and simple", "Add, search and filter tasks in seconds, with no clutter."],
  ["🎯", "Stay on track", "Priorities and due dates show what needs attention first."],
];

const steps = [
  ["1", "Create a board", "Start a project and name your columns."],
  ["2", "Add your tasks", "Set a priority, due date and tags for each one."],
  ["3", "Move work forward", "Update status as you go and watch progress grow."],
];

const Home = () => (
  <>
    <section className="hero">
      <div className="wrap hero-in">
        <div>
          <span className="pill">New: built with React</span>
          <h1>Plan, track and finish your work, <span className="accent">together.</span></h1>
          <p className="lead">
            TaskFlow is a simple project manager with Kanban boards, priorities and
            deadlines, so your team always knows what to do next.
          </p>
          <div className="row">
            <Link to="/signup" className="btn btn-primary btn-lg">Get started free</Link>
            <Link to="/features" className="btn btn-ghost btn-lg">See features</Link>
          </div>
        </div>

        <div className="mock" aria-hidden="true">
          {board.map(([title, status, cards]) => (
            <div className="mock-col" key={title}>
              <h4>{title}</h4>
              {cards.map((c) => (
                <div className={`mock-card s-${status}`} key={c}>{c}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="wrap section">
      <h2>Everything you need, nothing you don't</h2>
      <div className="grid-3">
        {highlights.map(([icon, title, text]) => (
          <article className="card-box" key={title}>
            <span className="icon">{icon}</span>
            <h3>{title}</h3>
            <p className="muted">{text}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <h2>How it works</h2>
        <div className="grid-3">
          {steps.map(([n, title, text]) => (
            <div className="step" key={n}>
              <span className="num">{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="wrap section cta">
      <h2>Ready to get organised?</h2>
      <p className="muted">Create your free account and build your first board today.</p>
      <Link to="/signup" className="btn btn-primary btn-lg">Sign up free</Link>
    </section>
  </>
);

export default Home;
