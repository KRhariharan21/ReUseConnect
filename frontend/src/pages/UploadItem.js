import React, { useState } from "react";
import API from "../services/api";

function UploadItem() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const newItem = {
        title,
        description,
        image
      };

      await API.post("/items", newItem);

      alert("Item uploaded successfully");

      setTitle("");
      setDescription("");
      setImage("");

    } catch (error) {
      console.log(error);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Upload Reusable Item</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Item Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Item Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <br /><br />

        <button type="submit">Upload Item</button>

      </form>

    </div>
  );
}

export default UploadItem;
