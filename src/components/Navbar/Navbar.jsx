import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link to="/">MyShop</Link>
      </div>

      <button 
        className={styles.hamburger} 
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <ul className={`${styles.navLinks} ${open ? styles.active : ""}`}>
        <li><Link to="/home" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/products" onClick={() => setOpen(false)}>Products</Link></li>
        <li><Link to="/cart" onClick={() => setOpen(false)}>Cart</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;