import { useEffect, useState } from "react";




import ProductList from "../components/ProductList/ProductList";
import SearchBar from "../components/SearchBar/SearchBar";
import DarkModeToggle from "../components/DrakModeToggle/DarkModeToggle";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <DarkModeToggle />
      <SearchBar search={search} setSearch={setSearch} />
<Navbar />
      <ProductList products={filtered} />

      <Footer />
    </div>
  );
}

export default HomePage;