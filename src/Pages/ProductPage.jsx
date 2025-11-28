import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>
      <img 
        src={product.thumbnail} 
        alt={product.title} 
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p>{product.description}</p>
      <h3>Pris: ${product.price}</h3>
    </div>
  );
}

export default ProductPage;