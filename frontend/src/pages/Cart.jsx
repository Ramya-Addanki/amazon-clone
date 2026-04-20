


// import { useLocation, useNavigate } from "react-router-dom";
// import { useState } from "react";

// export default function Cart() {

//   const location = useLocation();
//   const navigate = useNavigate();

//   const cart = location.state?.cart || {};

//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [payment, setPayment] = useState("COD");

//   // TOTAL PRICE
//   const total = Object.values(cart).reduce(
//     (acc, item) => acc + item.qty * item.price,
//     0
//   );

//   // PLACE ORDER FUNCTION
//   const placeOrder = () => {

//     if (Object.keys(cart).length === 0) {
//       alert("Cart is empty");
//       return;
//     }

//     if (!address || !phone) {
//       alert("Enter address and phone number");
//       return;
//     }

//     alert("Order Placed Successfully ✅");

//     console.log({
//       cart,
//       address,
//       phone,
//       payment,
//       total
//     });

//     navigate("/home"); // redirect
//   };

//   return (
//     <div className="container mt-4">

//       <h2>🛒 Checkout Page</h2>

//       {/* CART ITEMS */}
//       {Object.entries(cart).map(([key, item]) => (
//         <div key={key} className="card p-3 mb-3 d-flex flex-row">

//           <img
//             src={item.image}
//             width="90"
//             height="90"
//             style={{ objectFit: "cover", borderRadius: "10px" }}
//           />

//           <div className="ms-3 flex-grow-1">

//             <h5>{item.name}</h5>
//             <p>Size: {item.size}</p>
//             <p>Qty: {item.qty}</p>
//             <p>₹{item.price}</p>

//           </div>

//         </div>
//       ))}

//       <hr />

//       {/* ADDRESS */}
//       <h4>Delivery Details</h4>

//       <input
//         className="form-control mb-2"
//         placeholder="Address"
//         onChange={(e) => setAddress(e.target.value)}
//       />

//       <input
//         className="form-control mb-2"
//         placeholder="Phone Number"
//         onChange={(e) => setPhone(e.target.value)}
//       />

//       {/* PAYMENT */}
//       <select
//         className="form-control mb-3"
//         onChange={(e) => setPayment(e.target.value)}
//       >
//         <option value="COD">Cash on Delivery</option>
//         <option value="ONLINE">Online Payment</option>
//       </select>

//       {/* TOTAL */}
//       <h4>Total: ₹{total}</h4>

//       {/* PLACE ORDER BUTTON */}
//       <button
//         className="btn btn-success w-100"
//         onClick={placeOrder}
//       >
//         Place Order
//       </button>

//     </div>
//   );
// }


import { useEffect, useState } from "react";

export default function Cart() {

  const [cart, setCart] = useState({});
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("COD");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || {};
    setCart(data);
  }, []);

  const total = Object.values(cart)
    .reduce((a, b) => a + b.qty * b.price, 0);

  const placeOrder = () => {
    if (!address || !phone) {
      alert("Enter address & phone");
      return;
    }

    alert("Order Placed Successfully 🎉");

    localStorage.removeItem("cart");
    setCart({});
  };

  return (
    <div className="container mt-4">

      <h2>Checkout</h2>

      {/* ITEMS */}
      {Object.entries(cart).map(([key, item]) => (
        <div key={key} className="card p-3 mb-2 d-flex flex-row">

          <img src={item.image} width="80" />

          <div className="ms-3">
            <h5>{item.name}</h5>
            <p>Size: {item.size}</p>
            <p>Qty: {item.qty}</p>
            <p>₹{item.price}</p>
          </div>

        </div>
      ))}

      <hr />

      <input
        className="form-control mb-2"
        placeholder="Address"
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Phone"
        onChange={(e) => setPhone(e.target.value)}
      />

      <select
        className="form-control mb-3"
        onChange={(e) => setPayment(e.target.value)}
      >
        <option>COD</option>
        <option>ONLINE</option>
      </select>

      <h4>Total: ₹{total}</h4>

      <button className="btn btn-success w-100" onClick={placeOrder}>
        Place Order
      </button>

    </div>
  );
}