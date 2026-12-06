import { useState } from "react";

const empty = { name: "", email: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please fill in your name and message.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSent(true);
    setForm(empty);
  };

  return (
    <section className="wrap section narrow">
      <header className="page-head">
        <h1>Contact us</h1>
        <p className="lead">Questions or feedback? Send us a message.</p>
      </header>

      {sent ? (
        <div className="notice ok">Thanks! Your message has been received (demo form).</div>
      ) : (
        <form className="form" onSubmit={handleSubmit} noValidate>
          <label>Name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          </label>
          <label>Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </label>
          <label>Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="How can we help?" />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary btn-lg" type="submit">Send message</button>
        </form>
      )}
    </section>
  );
};

export default Contact;
