import { useState } from "react";
import { Link } from "react-router-dom";

const Auth = ({ mode }) => {
  const isSignup = mode === "signup";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [notice, setNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice("Real authentication arrives in the next phase. This is a front-end preview.");
  };

  return (
    <section className="wrap section narrow">
      <div className="auth-box">
        <h1>{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="muted">
          {isSignup ? "Start organising your work for free." : "Log in to continue to your boards."}
        </p>

        <form className="form" onSubmit={handleSubmit}>
          {isSignup && (
            <label>Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </label>
          )}
          <label>Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
          </label>
          <label>Password
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 8 characters" minLength={8} required />
          </label>
          {notice && <div className="notice">{notice}</div>}
          <button className="btn btn-primary btn-lg" type="submit">
            {isSignup ? "Sign up" : "Log in"}
          </button>
        </form>

        <p className="muted switch">
          {isSignup ? "Already have an account? " : "New to TaskFlow? "}
          <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Sign up"}</Link>
        </p>
      </div>
    </section>
  );
};

export default Auth;
