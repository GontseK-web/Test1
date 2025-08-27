import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "32px",
      padding: "40px",
      background: "#f4f7fa",
      minHeight: "100vh"
    }}>
      {products.map(p => (
        <Link
          to={`/product/${p.id}`}
          key={p.id}
          style={{
            textDecoration: "none",
            color: "inherit"
          }}
        >
          <div style={{
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            padding: "28px 20px 20px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transition: "transform 0.15s, box-shadow 0.15s",
            cursor: "pointer"
          }}>
            <img
              src={p.image}
              alt={p.title}
              style={{
                height: "140px",
                objectFit: "contain",
                marginBottom: "18px",
                background: "#f6f6f6",
                borderRadius: "10px",
                padding: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
              }}
            />
            <h3 style={{
              fontSize: "1.1rem",
              fontWeight: "600",
              margin: "0 0 10px 0",
              textAlign: "center",
              color: "#222",
              minHeight: "48px"
            }}>{p.title}</h3>
            <p style={{
              fontSize: "1.2rem",
              color: "#1976d2",
              fontWeight: "bold",
              margin: 0
            }}>R{p.price}</p>
          </div>
           </Link>
      ))}
    </div>
  );
}