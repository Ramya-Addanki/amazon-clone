

// const router = require("express").Router();

// router.get("/", (req, res) => {
//   res.json([

//     // 👕 MEN
//     {
//       id: 1,
//       name: "T-Shirt",
//       category: "Men",
//       price: 1000,
//       sizes: ["M", "L", "XL"],
//       image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
//     },
//     {
//       id: 2,
//       name: "Men Shirt",
//       category: "Men",
//       price: 1500,
//       sizes: ["M", "L"],
//       image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
//     },
//     {
//       id: 3,
//       name: "Jeans",
//       category: "Men",
//       price: 1800,
//       sizes: ["32", "34", "36"],
//       image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
//     },

//     // 👗 WOMEN
//     {
//       id: 4,
//       name: "Saree",
//       category: "Women",
//       price: 2000,
//       sizes: ["S", "M", "L"],
//       image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRxKK4l66Hio7SJczglpLBs7R7qMabgrPxvaKMOMAKGoc9dISuzvBlNvzkhxUwMxX4b4g6wU8TkJo46T4_0Lf5uvdoW96sdkJ2cLcC6daxv"
//     },
//     {
//       id: 5,
//       name: "Kurti",
//       category: "Women",
//       price: 1200,
//       sizes: ["S", "M"],
//       image: "https://m.media-amazon.com/images/I/61-iGexlVjL._SY879_.jpg"
//     },
//     {
//       id: 6,
//       name: "Lehenga",
//       category: "Women",
//       price: 3500,
//       sizes: ["M", "L"],
//       image: "https://www.bullionknot.com/cdn/shop/files/VasundharaBK1282N.jpg?v=1772108055&width=1000"
//     },

//     // 🧒 KIDS
//     {
//       id: 7,
//       name: "Kids Dress",
//       category: "Kids",
//       price: 800,
//       sizes: ["XS", "S"],
//       image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRVkcb-8atooW5YS8YSgKzzK2w_Yev0YkcMTSQkNkll8oGgNfUiMNXcsmFs_0YuxczaZjKjojrVJ-AEIpnWGR6sX23n0kFZi34a8W-H8F5KsOQoHHdPEfPJow"
//     },
//     {
//       id: 8,
//       name: "Kids T-Shirt",
//       category: "Kids",
//       price: 600,
//       sizes: ["XS", "S"],
//       image: "https://m.media-amazon.com/images/I/71K4jN8DkXL.jpg"
//     },
//     {
//       id: 9,
//       name: "Baby Frock",
//       category: "Kids",
//       price: 900,
//       sizes: ["XS"],
//       image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/21142365a.webp"
//     }

//   ]);
// });

// module.exports = router;

const router = require("express").Router();

const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];

router.get("/", (req, res) => {
  res.json([

    // 👕 MEN
    {
      id: 1,
      name: "T-Shirt",
      category: "Men",
      price: 1000,
      sizes: allSizes,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
      id: 2,
      name: "Men Shirt",
      category: "Men",
      price: 1500,
      sizes: allSizes,
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
    },
    {
      id: 3,
      name: "Jeans",
      category: "Men",
      price: 1800,
      sizes: allSizes,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    },

    // 👗 WOMEN
    {
      id: 4,
      name: "Saree",
      category: "Women",
      price: 2000,
      sizes: allSizes,
      image: "https://m.media-amazon.com/images/I/61-iGexlVjL._SY879_.jpg"
    },
    {
      id: 5,
      name: "Kurti",
      category: "Women",
      price: 1200,
      sizes: allSizes,
      image: "https://m.media-amazon.com/images/I/61-iGexlVjL._SY879_.jpg"
    },
    {
      id: 6,
      name: "Lehenga",
      category: "Women",
      price: 3500,
      sizes: allSizes,
      image: "https://www.bullionknot.com/cdn/shop/files/VasundharaBK1282N.jpg"
    },

    // 🧒 KIDS
    {
      id: 7,
      name: "Kids Dress",
      category: "Kids",
      price: 800,
      sizes: allSizes,
      image: "https://m.media-amazon.com/images/I/71K4jN8DkXL.jpg"
    },
    {
      id: 8,
      name: "Kids T-Shirt",
      category: "Kids",
      price: 600,
      sizes: allSizes,
      image: "https://m.media-amazon.com/images/I/71K4jN8DkXL.jpg"
    },
    {
      id: 9,
      name: "Baby Frock",
      category: "Kids",
      price: 900,
      sizes: allSizes,
      image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/21142365a.webp"
    }

  ]);
});

module.exports = router;