import React, { useEffect, useState } from "react";
import API from "../services/api";
import ItemCard from "../Components/ItemCard";

function Dashboard() {

  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {

      const res = await API.get("/items");

      setItems(res.data);

    } catch (error) {
      console.log("Error fetching items");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Available Items</h2>

      {items.length === 0 ? (
        <p>No items available</p>
      ) : (
        items.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))
      )}

    </div>
  );
}

export default Dashboard;
