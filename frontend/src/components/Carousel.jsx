
// export default function Carousel() {
//   return (
//     <div id="carouselExample" className="carousel slide mb-4">

//       <div className="carousel-inner">

//         {/* ✅ FIRST ITEM MUST BE ACTIVE */}
//         <div className="carousel-item active">
//           <img
//             src="https://img.freepik.com/free-vector/gradient-horizontal-sale-banner-template-with-photo_23-2149014887.jpg?semt=ais_hybrid&w=740&q=80"
//             className="d-block w-100"
//             style={{ height: "400px", objectFit: "cover" }}
//             alt="Sale"
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkpii5qGZ_fVbx_wsnKEl-o1gnlhtr9R9AXw&s"
//             className="d-block w-100"
//             style={{ height: "400px", objectFit: "cover" }}
//             alt="Fashion"
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwMVoIyyD2QPxZzkEfDrvf3jS1bqP6q-1BfA&s"
//             className="d-block w-100"
//             style={{ height: "400px", objectFit: "cover" }}
//             alt="Offers"
//           />
//         </div>

//       </div>

//       {/* Controls */}
//       <button
//         className="carousel-control-prev"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="prev"
//       >
//         <span className="carousel-control-prev-icon"></span>
//       </button>

//       <button
//         className="carousel-control-next"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="next"
//       >
//         <span className="carousel-control-next-icon"></span>
//       </button>

//     </div>
//   );
// }

// export default function Carousel({ setCategory }) {
//   return (
//     <div
//       id="carouselExample"
//       className="carousel slide mb-4"
//       data-bs-ride="carousel"
//       data-bs-interval="1000"   // ✅ 1 second
//     >
//       <div className="carousel-inner">

//         <div className="carousel-item active">
//           <img
//             src="https://img.freepik.com/free-vector/gradient-horizontal-sale-banner-template-with-photo_23-2149014887.jpg"
//             className="d-block w-100"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Men")}
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkpii5qGZ_fVbx_wsnKEl-o1gnlhtr9R9AXw&s"
//             className="d-block w-100"
//             style={{ height: "400px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Women")}
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwMVoIyyD2QPxZzkEfDrvf3jS1bqP6q-1BfA&s"
//             className="d-block w-100"
//             style={{ height: "400px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Kids")}
//           />
//         </div>

//       </div>
//     </div>
//   );
// }
// export default function Carousel({ setCategory }) {
//   return (
//     <div
//       id="carouselExample"
//       className="carousel slide mb-4"
//       data-bs-ride="carousel"
//       data-bs-interval="1000"
//     >

//       <div className="carousel-inner">

//         <div className="carousel-item active">
//           <img
//             src="https://img.freepik.com/free-vector/gradient-horizontal-sale-banner-template-with-photo_23-2149014887.jpg"
//             className="d-block w-100"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Men")}
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkpii5qGZ_fVbx_wsnKEl-o1gnlhtr9R9AXw&s"
//             className="d-block w-100"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Women")}
//           />
//         </div>

//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwMVoIyyD2QPxZzkEfDrvf3jS1bqP6q-1BfA&s"
//             className="d-block w-100"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             onClick={() => setCategory("Kids")}
//           />
//         </div>

//       </div>

//       {/* ✅ ADD THIS */}
//       <button
//         className="carousel-control-prev"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="prev"
//       >
//         <span className="carousel-control-prev-icon"></span>
//       </button>

//       <button
//         className="carousel-control-next"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="next"
//       >
//         <span className="carousel-control-next-icon"></span>
//       </button>

//     </div>
//   );
// }





// import { useEffect } from "react";

// export default function Carousel({ setCategory }) {

//   // ✅ Force Bootstrap auto-slide (important fix for React)
//   useEffect(() => {
//     const carousel = document.querySelector("#carouselExample");

//     if (window.bootstrap && carousel) {
//       new window.bootstrap.Carousel(carousel, {
//         interval: 1000,   // 1 second
//         ride: "carousel"
//       });
//     }
//   }, []);

//   return (
//     <div
//       id="carouselExample"
//       className="carousel slide mb-4"
//     >

//       <div className="carousel-inner">

//         {/* 🟢 Slide 1 */}
//         <div className="carousel-item active">
//           <img
//             src="https://img.freepik.com/free-vector/gradient-horizontal-sale-banner-template-with-photo_23-2149014887.jpg"
//             className="d-block w-100 border border-2 border-dark"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             alt="Men"
//             onClick={() => setCategory("Men")}
//           />
//         </div>

//         {/* 🟡 Slide 2 */}
//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkpii5qGZ_fVbx_wsnKEl-o1gnlhtr9R9AXw&s"
//             className="d-block w-100 border border-2 border-dark"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             alt="Women"
//             onClick={() => setCategory("Women")}
//           />
//         </div>

//         {/* 🔵 Slide 3 */}
//         <div className="carousel-item">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwMVoIyyD2QPxZzkEfDrvf3jS1bqP6q-1BfA&s"
//             className="d-block w-100 border border-2 border-dark"
//             style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
//             alt="Kids"
//             onClick={() => setCategory("Kids")}
//           />
//         </div>

//       </div>

//       {/* ⬅️ Prev Button */}
//       <button
//         className="carousel-control-prev"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="prev"
//       >
//         <span className="carousel-control-prev-icon"></span>
//       </button>

//       {/* ➡️ Next Button */}
//       <button
//         className="carousel-control-next"
//         type="button"
//         data-bs-target="#carouselExample"
//         data-bs-slide="next"
//       >
//         <span className="carousel-control-next-icon"></span>
//       </button>

//     </div>
//   );
// }




export default function Carousel({ setCategory }) {
  return (
    <div
      id="carouselExample"
      className="carousel slide mb-4"
      data-bs-ride="carousel"
      data-bs-interval="2000"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://img.freepik.com/free-vector/gradient-horizontal-sale-banner-template-with-photo_23-2149014887.jpg"
            className="d-block w-100"
            style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
            alt="Men"
            onClick={() => setCategory("Men")}
          />
        </div>

        <div className="carousel-item">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkpii5qGZ_fVbx_wsnKEl-o1gnlhtr9R9AXw&s"
            className="d-block w-100"
            style={{ height: "600px", objectFit: "cover", cursor: "pointer" }}
            alt="Women"
            onClick={() => setCategory("Women")}
          />
        </div>

        <div className="carousel-item">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwMVoIyyD2QPxZzkEfDrvf3jS1bqP6q-1BfA&s"
            className="d-block w-100"
            style={{ height: "500px", objectFit: "cover", cursor: "pointer" }}
            alt="Kids"
            onClick={() => setCategory("Kids")}
          />
        </div>

      </div>

      {/* controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}