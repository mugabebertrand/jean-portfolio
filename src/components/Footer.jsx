import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h3>Jean Mugabe</h3>
        <p>Information Systems student building practical web applications.</p>
      </div>

      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="copyright">© 2026 Jean Mugabe</p>
    </footer>
  );
}
