import "./App.css";
import { useState } from "react";

function App() {
  const [page, setPage] = useState("landing");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // REGISTER
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");

  // LOGIN
  const [loginMobile, setLoginMobile] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // PRODUCT
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [note, setNote] = useState("");

  const navItems = [
    { name: "home", icon: "🏠", label: "Home" },
    { name: "orders", icon: "📦", label: "Orders" },
    { name: "profile", icon: "👤", label: "Profile" }
  ];

  const products = [
    { name: "Ganesh", price: 5000, img: "ganesha.jpg", material: "Marble", quality: "Premium Finish" },
    { name: "Krishna", price: 7000, img: "krishna1.jpg", material: "Granite", quality: "Handcrafted" },
    { name: "Shiva", price: 8000, img: "shiva.jpg", material: "Black Stone", quality: "High Durability" },
    { name: "Durga", price: 9000, img: "durga.jpg", material: "White Marble", quality: "Luxury Finish" }
  ];

  // ✅ REGISTER FIXED
  const handleRegister = async () => {
    if (!name || !mobile || !address || !password) {
      alert("Please fill all details!");
      return;
    }

    if (mobile.length !== 10) {
      alert("Enter valid mobile number");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile, address, password })
      });

      const result = await res.text();

      if (result.toLowerCase().includes("success")) {
        alert("Registration successful");
        setPage("login");
      } else {
        alert(result);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  // ✅ LOGIN FIXED
  const handleLogin = async () => {
    if (!loginMobile || !loginPassword) {
      alert("Fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: loginMobile, password: loginPassword })
      });

      const result = await res.json();

      if (result.status === "success") {
        alert("Login success");
        localStorage.setItem("userId", result.id);
        localStorage.setItem("userName", result.name);
        setPage("home");
      } else {
        alert("Login failed");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setPage("details");
    setPrice("");
    setSize("");
    setNote("");
  };

  const updatePrice = (selectedSize) => {
    if (!selectedProduct) return;

    setSize(selectedSize);

    let base = selectedProduct.price;

    if (selectedSize === "Small") setPrice(base);
    else if (selectedSize === "Medium") setPrice(base + 2000);
    else if (selectedSize === "Large") setPrice(base + 4000);
    else setPrice("");
  };

  return (
    <>
      {page === "landing" && (
        <div className="landing">
          <div className="overlay">
            <h1 className="title">🛕 DK Statue Store</h1>
            <p className="subtitle">Premium Handcrafted God Statues 🙏</p>
            <button className="start-btn" onClick={() => setPage("register")}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {page === "register" && (
        <div className="container">
          <div className="card">
            <h2>📋 Registration</h2>
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <textarea placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
            <button onClick={handleRegister}>Register</button>
            <p onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
              Already have account? Login
            </p>
          </div>
        </div>
      )}

      {page === "login" && (
        <div className="container">
          <div className="card">
            <h2>🔐 Login</h2>
            <input placeholder="Mobile Number" value={loginMobile} onChange={(e) => setLoginMobile(e.target.value)} />
            <input type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <p onClick={() => setPage("register")} style={{ cursor: "pointer" }}>
              New user? Register
            </p>
          </div>
        </div>
      )}

      {page === "home" && (
        <div className="home">
          <h2>🛍️ Welcome {localStorage.getItem("userName")}</h2>

          <div className="products">
            {products.map((item) => (
              <div className="product" key={item.name}>
                <img src={item.img} alt={item.name} />
                <h4>{item.name} Statue</h4>
                <p>₹{item.price}</p>
                <button onClick={() => openProduct(item)}>View</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "details" && selectedProduct && (
        <div className="container">
          <div className="card">
            <h2>{selectedProduct.name}</h2>
            <p>Material: {selectedProduct.material}</p>
            <p>Quality: {selectedProduct.quality}</p>

            <select onChange={(e) => updatePrice(e.target.value)}>
              <option value="">Select Size</option>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>

            <h3>₹ {price || "Select size"}</h3>

            <textarea
              placeholder="Extra note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <button onClick={() => setPage("home")}>Back</button>
          </div>
        </div>
      )}

      {page === "orders" && (
        <div className="container">
          <div className="card">
            <h2>Orders</h2>
            <p>Coming soon...</p>
          </div>
        </div>
      )}

      {page === "profile" && (
        <div className="container">
          <div className="card">
            <h2>👤 Profile</h2>
            <p>Name: {localStorage.getItem("userName")}</p>
            <p>User ID: {localStorage.getItem("userId")}</p>
            <button onClick={() => {
              localStorage.clear();
              setPage("login");
            }}>
              Logout
            </button>
          </div>
        </div>
      )}

      {page !== "landing" && page !== "register" && page !== "login" && (
        <div className="bottom-nav">
          {navItems.map((item) => (
            <button key={item.name} onClick={() => setPage(item.name)}>
              <div className="icon">{item.icon}</div>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export default App;