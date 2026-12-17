import { Link } from 'react-router-dom';
export default function Footer(){return <footer className="footer"><div><Link to="/" className="footer-brand">INKWELL.</Link><p>Ideas, perspectives, and stories worth sharing.</p></div><span>© {new Date().getFullYear()} INKWELL. Made for curious minds.</span></footer>;}
