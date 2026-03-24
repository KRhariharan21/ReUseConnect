import React, { useState } from "react";
import API from "../services/api";

function Feedback() {

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const submitFeedback = async (e) => {
    e.preventDefault();

    try {
      await API.post("/feedback", { message });

      setSuccess("Feedback submitted successfully!");
      setMessage("");
    } catch (error) {
      console.log(error);
      setSuccess("Error submitting feedback");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Send Feedback</h2>

      <form onSubmit={submitFeedback}>

        <textarea
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="5"
          style={{ width: "100%", padding: "10px" }}
          required
        />

        <br /><br />

        <button type="submit">
          Submit Feedback
        </button>

      </form>

      {success && <p>{success}</p>}

    </div>
  );
}

export default Feedback;
