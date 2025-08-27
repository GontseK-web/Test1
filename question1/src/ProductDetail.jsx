import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "60vh",
      fontSize: "1.5rem",
      color: "#888"
    }}>
      Loading...
    </div>
  );

  return (
    <div style={{
      maxWidth: "600px",
      margin: "40px auto",
      background: "#fff",
      borderRadius: "16px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      padding: "32px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <div style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        marginBottom: "24px"
      }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: "250px",
            objectFit: "contain",
            borderRadius: "12px",
            background: "#f6f6f6",
            padding: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}
        />
      </div>
      <h2 style={{
        fontSize: "2rem",
        fontWeight: "600",
        marginBottom: "12px",
        textAlign: "center"
      }}>{product.title}</h2>
      <p style={{
        fontSize: "1.5rem",
        color: "#1976d2",
        fontWeight: "bold",
        marginBottom: "18px"
      }}>R{product.price}</p>
      <p style={{
        fontSize: "1.1rem",
        color: "#444",
        lineHeight: "1.6",
        textAlign: "center"
      }}>{product.description}</p>
    </div>
  );
}