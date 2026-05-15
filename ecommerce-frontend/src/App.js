import React, { useEffect, useState } from "react";
import axios from "axios";

const PRODUCT_API = "http://localhost:5000/products";
const ORDER_API = "http://localhost:5000/orders";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch products
  useEffect(() => {
    axios.get(PRODUCT_API)
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // Add to cart (with quantity)
  const addToCart = (product) => {
    const existing = cart.find(item => item._id === product._id);

    if (existing) {
      setCart(cart.map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increase quantity
  const increaseQty = (product) => {
    setCart(cart.map(item =>
      item._id === product._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  // Decrease quantity
  const decreaseQty = (product) => {
    setCart(cart
      .map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
    );
  };

  // Remove item
  const removeFromCart = (product) => {
    setCart(cart.filter(item => item._id !== product._id));
  };

  // Total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout
  const checkout = async () => {
    if (cart.length === 0) return alert("Cart is empty");

    try {
      setLoading(true);

      await axios.post(ORDER_API, {
        items: cart,
        total: totalPrice
      });

      alert("✅ Order placed!");
      setCart([]);

    } catch (err) {
      console.log(err);
      alert("❌ Error placing order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      
      {/* HEADER */}
      <div style={styles.header}>
        <h1>🛒 ShopX</h1>
        <div>Cart: {cart.length}</div>
      </div>

      <div style={styles.container}>
        
        {/* PRODUCTS */}
        <div style={styles.products}>
          <h2>Products</h2>
          <div style={styles.grid}>
            {products.map((p) => (
              <div
                key={p._id}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
                }}
              >
                {p.image && <img src={p.image} alt="" style={styles.image} />}
                <h3>{p.name}</h3>
                <p style={styles.price}>₹{p.price}</p>

                <button style={styles.addBtn} onClick={() => addToCart(p)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CART */}
        <div style={styles.cart}>
          <h2>🛍 Your Cart</h2>

          {cart.length === 0 && <p>No items yet</p>}

          {cart.map((item, index) => (
            <div key={index} style={styles.cartItem}>
              <div>
                <strong>{item.name}</strong>
                <p>₹{item.price} × {item.quantity}</p>
              </div>

              <div style={styles.qtyControls}>
                <button onClick={() => decreaseQty(item)}>➖</button>
                <button onClick={() => increaseQty(item)}>➕</button>
                <button onClick={() => removeFromCart(item)}>❌</button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <button style={styles.checkoutBtn} onClick={checkout}>
            {loading ? "Processing..." : "Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
}

// 🎨 STYLES
const styles = {
  page: {
    fontFamily: "Arial",
    background: "#f5f7fb",
    minHeight: "100vh"
  },
  header: {
    background: "#111",
    color: "#fff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  container: {
    display: "flex",
    padding: "20px",
    gap: "20px"
  },
  products: {
    flex: 3
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px"
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    textAlign: "center",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  price: {
    fontWeight: "bold",
    margin: "10px 0"
  },
  addBtn: {
    padding: "8px 12px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  cart: {
    flex: 1,
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    height: "fit-content"
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    borderBottom: "1px solid #eee",
    paddingBottom: "8px"
  },
  qtyControls: {
    display: "flex",
    gap: "5px"
  },
  checkoutBtn: {
    width: "100%",
    padding: "10px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default App;