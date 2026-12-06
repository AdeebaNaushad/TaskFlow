import { Routes, Route, Link } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./pages/Home";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";

const NotFound = () => (
  <section className="wrap center-page">
    <h1>404</h1>
    <p className="muted">This page doesn't exist.</p>
    <Link to="/" className="btn btn-primary">Back to home</Link>
  </section>
);

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="features" element={<Features />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="login" element={<Auth mode="login" />} />
      <Route path="signup" element={<Auth mode="signup" />} />
      <Route path="*" element={<NotFound />} />
    </Route>

    <Route path="app" element={<Dashboard />} />
  </Routes>
);

export default App;