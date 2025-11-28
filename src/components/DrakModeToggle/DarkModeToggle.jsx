import { useEffect, useState } from "react";
import styles from "./DarkModeToggle.module.css";

function DarkModeToggle() {
  const [dark, setDark] = useState(
    () => JSON.parse(localStorage.getItem("darkMode")) || false
  );

  useEffect(() => {
    document.body.classList.toggle("darkMode", dark);
    localStorage.setItem("darkMode", JSON.stringify(dark));
  }, [dark]);

  return (
    <button className={styles.toggle} onClick={() => setDark(!dark)}>
      {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default DarkModeToggle;