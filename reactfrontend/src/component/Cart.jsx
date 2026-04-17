import React, { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart items when component loads
  useEffect(() => {
    const email = localStorage.getItem("userEmail"); // stored at login
    fetch(`http://localhost:4007/showCart?email=${email}`)
      .then(res => res.json())
      .then(data => setCartItems(data.msg))
      .catch(err => console.error("Error fetching cart:", err));
  }, []);

  // Function to remove item from cart
  function removeItem(id) {
    const email = localStorage.getItem("userEmail");
    fetch("http://localhost:4007/removeFromCart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, id }),
    })
      .then(res => res.json())
      .then(data => {
        alert(data.msg);
        // update UI instantly
        setCartItems(prev => prev.filter(c => c.item.id !== id));
      })
      .catch(err => console.error("Remove error:", err));
  }

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart yet.</p>
      ) : (
        <div className="row">
          {cartItems.map((c, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card h-100">
                <img
                  src={c.item.image}
                  className="card-img-top"
                  alt={c.item.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{c.item.title}</h5>
                  <p className="card-text">{c.item.description}</p>
                  <button
  className="btn btn-danger mt-2"
  onClick={() => {
    console.log("Deleting:", c.item.id); // debug log
    removeItem(c.item.id);
  }}
>
  Delete
</button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
