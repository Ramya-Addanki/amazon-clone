export default function AdsTicker({ setCategory }) {
  const ads = [
    { text: "🔥 Big Sale on Men – 50% OFF!", category: "Men" },
    { text: "👗 Women New Collection!", category: "Women" },
    { text: "🧒 Kids Wear Special Offers!", category: "Kids" },
  ];

  return (
    <div className="ticker-container">
      <div className="ticker-track">
        {[...ads, ...ads].map((ad, index) => (
          <span
            key={index}
            className="ticker-item"
            onClick={() => setCategory(ad.category)}
          >
            {ad.text}
          </span>
        ))}
      </div>
    </div>
  );
}