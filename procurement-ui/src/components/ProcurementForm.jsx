import "./ProcurementForm.css";
import React, { useState } from "react";

function ProcurementForm() {
  const [formData, setFormData] = useState({
    requestTitle: "",
    vendorName: "",
    productName: "",
    estimatedCost: "",
    requestedBy: "",
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form to FastAPI
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/procurement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestTitle: formData.requestTitle,
          vendorName: formData.vendorName,
          productName: formData.productName,
          estimatedCost: Number(formData.estimatedCost),
          requestedBy: formData.requestedBy,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Procurement Request Submitted Successfully!");

        setFormData({
          requestTitle: "",
          vendorName: "",
          productName: "",
          estimatedCost: "",
          requestedBy: "",
        });
      } else {
        setMessage("❌ Submission Failed");
        console.log(data);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to connect to FastAPI Backend");
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      requestTitle: "",
      vendorName: "",
      productName: "",
      estimatedCost: "",
      requestedBy: "",
    });

    setMessage("");
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1 className="form-title">Procurement Request Form</h1>

        <p className="form-subtitle">
          Submit a new procurement request.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Request Title</label>
          <input
            type="text"
            name="requestTitle"
            placeholder="e.g. Purchase of Office Laptops"
            value={formData.requestTitle}
            onChange={handleChange}
            required
          />

          <label>Vendor Name</label>
          <input
            type="text"
            name="vendorName"
            placeholder="e.g. Dell Technologies"
            value={formData.vendorName}
            onChange={handleChange}
            required
          />

          <label>Product Name</label>
          <input
            type="text"
            name="productName"
            placeholder="e.g. Dell Latitude 5450"
            value={formData.productName}
            onChange={handleChange}
            required
          />

          <label>Estimated Cost (₹)</label>
          <input
            type="number"
            name="estimatedCost"
            placeholder="e.g. 120000"
            value={formData.estimatedCost}
            onChange={handleChange}
            required
          />

          <label>Requested By</label>
          <input
            type="text"
            name="requestedBy"
            placeholder="Enter your name"
            value={formData.requestedBy}
            onChange={handleChange}
            required
          />

          <div className="button-group">
            <button type="submit">
              Submit Request
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

        </form>
      </div>
    </div>
  );
}

export default ProcurementForm;