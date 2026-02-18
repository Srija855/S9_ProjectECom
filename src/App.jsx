import React, { useState } from "react";
import "./App.css";
import kurta from "./assets/kurta.jpg";
import wedding from "./assets/wedding.jpg";
import ethinic from "./assets/ethinic.jpg";
import elegant from "./assets/elegant.jpg";
import patidar from "./assets/patidar.jpg";
import cotton from "./assets/cotton.jpg";
import saree from "./assets/saree.jpg";
import plazo from "./assets/plazo.jpg";
import festive from "./assets/festive.jpg";
import party from "./assets/party.jpg";



function App() {
  const [page, setPage] = useState("welcome");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);

  const products = [
  { id: 1, name: "Men kurta", price: 499, category: "men", image: kurta },
  { id: 2, name: "Men wedding fit", price: 999, category: "men", image: wedding },
  { id: 3, name: "Men ethnic fit", price: 799, category: "men", image: ethinic },
  { id: 4, name: "Men elegant fit", price: 1199, category: "men", image: elegant },
  { id: 5, name: "Men patidar fashion", price: 2199, category: "men", image: patidar },
  { id: 6, name: "Men cotton festive", price: 1299, category: "men", image: cotton },
  { id: 7, name: "Women saree", price: 1399, category: "women", image: saree },
  { id: 8, name: "Women plazo fit", price: 1599, category: "women", image: plazo },
  { id: 9, name: "Women ethnic fit", price: 1799, category: "women", image: festive },
  { id: 10, name: "Women marriage fit", price: 16699, category: "women", image: wedding },
  { id: 11, name: "Women festive wear", price: 1899, category: "women", image: festive },
  { id: 12, name: "Women party wear", price: 1199, category: "women", image: party }
];


  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 🔹 WELCOME PAGE
  if (page === "welcome") {
    return (
      <div className="center">
        <h1>Welcome to StyleStore</h1>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("signup")}>Sign Up</button>
      </div>
    );
  }

  // 🔹 LOGIN PAGE
  if (page === "login" || page === "signup") {
    return (
      <div className="center">
        <h2>{page === "login" ? "Login" : "Sign Up"}</h2>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Phone no" />
        <button onClick={() => setPage("home")}>
          {page === "login" ? "Login" : "Register"}
        </button>
      </div>
    );
  }

  // 🔹 MAIN SHOP PAGE
  return (
    <div>
      {/* HEADER */}
      <header>
        <h2 className="logo">StyleStore</h2>
        <nav>
          <span onClick={() => {setPage("home"); setCategory("all")}}>Home</span>
          <span onClick={() => setCategory("men")}>Men</span>
          <span onClick={() => setCategory("women")}>Women</span>
          <span onClick={() => setPage("cart")}>Cart ({cart.length})</span>
          <span onClick={() => alert("Profile Page")}>Profile</span>
        </nav>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="products">
          {products
            .filter(p => category === "all" || p.category === category)
            .map(product => (
              <div className="card" key={product.id}>
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <div className="cart">
          <h2>Your Cart</h2>
          {cart.length === 0 && <p>Cart is Empty</p>}
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.name} - ₹{item.price}</span>
              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>

          {cart.length > 0 && (
            <button className="payment-btn" onClick={() => setPage("payment")}>
              Proceed to Payment
            </button>
          )}
        </div>
      )}

      {/* PAYMENT PAGE */}
      {page === "payment" && (
        <div className="payment">
          <h2>Payment Page</h2>
          <p>Total Amount: ₹{total}</p>
          <input type="text" placeholder="name" />
          <input type="text" placeholder="phone no" />
          <input type="text" placeholder="address" />
          <button onClick={() => {
            alert("Payment Successful!");
            setCart([]);
            setPage("home");
          }}>
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
