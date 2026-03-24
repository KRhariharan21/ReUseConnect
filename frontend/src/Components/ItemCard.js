import React from "react";

function ItemCard({ item }) {
  return (
    <div style={styles.card}>
      <img
        src={item.image || "https://via.placeholder.com/200"}
        alt={item.title}
        style={styles.image}
      />

      <h3>{item.title}</h3>

      <p>{item.description}</p>

      <p><b>Category:</b> {item.category}</p>

      <p><b>Donor:</b> {item.donorName}</p>

      <button style={styles.button}>Request Item</button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    width: "250px",
    margin: "15px",
    textAlign: "center",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "5px"
  },

  button: {
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    padding: "8px 15px",
    marginTop: "10px",
    cursor: "pointer",
    borderRadius: "5px"
  }
};

export default ItemCard;
