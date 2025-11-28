import { useEffect, useState } from "react";

function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0)
    return <h2 style={{ padding: "20px" }}>Kurven er tom</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Indkøbskurv</h1>

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
          <h3>{item.title}</h3>
          <p>Pris: ${item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>Fjern</button>
        </div>
      ))}

      <h2>Total: ${total}</h2>
    </div>
  );
}

export default CartPage;