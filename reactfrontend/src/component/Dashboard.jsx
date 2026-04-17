import "./dashboard.css";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook

function Dashboard() {
  const [items, setItems] = useState([]);
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate(); // ✅ initialize navigation

  async function getData() {
    try {
      setLoader(true);
      const response = await fetch("http://localhost:4007/data");
      const jsondata = await response.json();
      setItems(jsondata.msg); // backend should return { msg: [...] }
    } catch (e) {
      console.error("Error fetching data:", e);
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    getData(); // fetch automatically when dashboard loads
  }, []);

  function cartData(item) {
    const email = localStorage.getItem("userEmail"); // make sure this was set at login
    fetch("http://localhost:4007/addToCart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, item }), // send email + item
    })
      .then(res => res.json())
      .then(data => alert(data.msg))
      .catch(err => console.error("Cart error:", err));
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      {/* ✅ Go to Cart button */}
      <div className="text-end mb-3">
        <button
          className="btn btn-success"
          onClick={() => navigate("/cart")}
        >
          Go to Cart
        </button>
      </div>

      {loader && <h3 style={{ color: "red" }}>Loading data...</h3>}

      <div className="items-grid">
        {items.length > 0 ? (
          items.map((ele) => (
            <div key={ele.id} className="item-card">
              <img src={ele.image} alt={ele.title} height={200} width={200} />
              <h3>{ele.id}: {ele.title}</h3>
              <p>{ele.description}</p>
              <button
                className="btn btn-primary"
                onClick={() => cartData(ele)}
              >
                Add to cart
              </button>
            </div>
          ))
        ) : (
          !loader && <p>No items available</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
