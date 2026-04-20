

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Carousel from "../components/Carousel";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState("");
  const [selectedSize, setSelectedSize] = useState({});

  // FETCH PRODUCTS
  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // ➕ ADD / INCREASE
  const addToCart = (product) => {
    const size = selectedSize[product.id];

    if (!size) {
      alert("Please select a size");
      return;
    }

    const key = product.id + "_" + size;

    setCart(prev => {
      const updated = { ...prev };

      if (updated[key]) {
        updated[key].qty += 1;
      } else {
        updated[key] = {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          size,
          qty: 1
        };
      }

      return updated;
    });
  };

  // ➖ DECREASE
  const decreaseQty = (product) => {
    const size = selectedSize[product.id];

    if (!size) return;

    const key = product.id + "_" + size;

    setCart(prev => {
      const updated = { ...prev };

      if (updated[key]) {
        updated[key].qty -= 1;

        if (updated[key].qty <= 0) {
          delete updated[key];
        }
      }

      return updated;
    });
  };

  // REMOVE ITEM
  const removeItem = (key) => {
    setCart(prev => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  // TOTAL COUNT
  const totalCount = Object.values(cart)
    .reduce((acc, item) => acc + item.qty, 0);

  // TOTAL PRICE
  const totalPrice = Object.values(cart)
    .reduce((acc, item) => acc + item.qty * item.price, 0);

  // FILTER PRODUCTS
  const filteredProducts = category
    ? products.filter(p => p.category === category)
    : products;

  return (
    <div>

      {/* NAVBAR */}
      <Navbar cartCount={totalCount} />

      {/* CAROUSEL */}
      <Carousel />

      <div className="container">

        {/* CATEGORY FILTER */}
        <div className="text-center mb-3">
          <button className="btn btn-outline-dark m-2" onClick={() => setCategory("")}>All</button>
          <button className="btn btn-outline-dark m-2" onClick={() => setCategory("Men")}>Men</button>
          <button className="btn btn-outline-dark m-2" onClick={() => setCategory("Women")}>Women</button>
          <button className="btn btn-outline-dark m-2" onClick={() => setCategory("Kids")}>Kids</button>
        </div>

        {/* PRODUCTS */}
        <div className="row ">
          {filteredProducts.map(p => (
            <div className="col-md-3 " key={p.id}  >
              <div className="card p-2 mb-4 border border-2 border-dark">

                {/* IMAGE */}
                <img
                  src={p.image}
                  className="card-img-top border border-2 border-dark"
                  style={{ height: "200px", objectFit: "cover" }}
                  alt={p.name} 
                />

                <div className="card-body text-center">

                  <h5>{p.name}</h5>
                  <p>₹{p.price}</p>

                  {/* SIZE BUTTONS */}
                  <div className="mb-2">
                    {p.sizes.map(size => (
                      <button
                        key={size}
                        className={`btn btn-sm m-1 ${
                          selectedSize[p.id] === size
                            ? "btn-dark"
                            : "btn-outline-dark"
                        } border border-2 border-dark`}
                        onClick={() =>
                          setSelectedSize(prev => ({
                            ...prev,
                            [p.id]: size
                          }))
                        }
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  {/* ➕ / ➖ BUTTONS */}
                  <div className="d-flex justify-content-center align-items-center gap-2 mt-2">

                    <button
                      className="btn btn-secondary border border-2 border-dark"
                      onClick={() => decreaseQty(p)}
                    >
                      -
                    </button>

                    <span>
                      {
                        Object.values(cart).find(
                          item =>
                            item.id === p.id &&
                            item.size === selectedSize[p.id]
                        )?.qty || 0
                      }
                    </span>

                    <button
                      className="btn btn-primary border border-2 border-dark"
                      onClick={() => addToCart(p)}
                    >
                      +
                    </button>

                  </div>

                  {/* 🟢 ADD TO CART BUTTON */}
                  <button
                    className="btn btn-success w-100 mt-2"
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CART SECTION */}
        <div className="card p-3 mt-4">

          <h4>Cart Summary</h4>

          {Object.entries(cart).map(([key, item]) => (
            <div
              key={key}
              className="d-flex align-items-center border-bottom p-2"
            >

              <img
                src={item.image}
                width="70"
                height="70"
                style={{ objectFit: "cover", borderRadius: "5px" }}
              />

              <div className="ms-3 flex-grow-1">
                <h6>{item.name}</h6>
                <p>Size: {item.size}</p>
                <p>₹{item.price}</p>
                <p>Qty: {item.qty}</p>
              </div>

              <div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeItem(key)}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}

          <hr />

          <h5>Total Items: {totalCount}</h5>
          <h5>Total Price: ₹{totalPrice}</h5>

        </div>

      </div>
    </div>
  );
}


